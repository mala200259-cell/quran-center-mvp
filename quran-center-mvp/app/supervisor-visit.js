(function () {
  var session = window.odAppSession.requireField();
  if (!session) return;
  var data = window.odSupervisor;
  var me = data.person(session);
  var meta = data.fieldMeta(session);
  var lastStep = meta.review ? 4 : 3;
  var params = new URLSearchParams(location.search);
  var step = 1;
  var started = nowLabel();
  var circleScores = {};

  function pad(n) { return n < 10 ? "0" + n : String(n); }
  function nowLabel() {
    var d = new Date();
    return pad(d.getHours()) + ":" + pad(d.getMinutes());
  }
  function escapeHtml(value) {
    return String(value || "").replace(/[&<>"']/g, function (ch) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch];
    });
  }
  function setError(text) {
    var el = document.getElementById("visit-error");
    el.hidden = !text;
    el.textContent = text || "";
  }
  function selectedCenter() {
    var id = document.getElementById("v-center").value;
    return data.centersFor(session).filter(function (row) { return row.id === id; })[0];
  }
  function selectedCircle() {
    var id = document.getElementById("v-circle").value;
    return data.circlesFor(session).filter(function (row) { return row.id === id; })[0];
  }
  function fillCircles() {
    var center = selectedCenter();
    var select = document.getElementById("v-circle");
    var rows = data.circlesFor(session).filter(function (row) { return center && row.center === center.name; });
    select.innerHTML = rows.map(function (row) {
      return '<option value="' + escapeHtml(row.id) + '">' + escapeHtml(row.name) + "</option>";
    }).join("");
    if (params.get("circle") && rows.some(function (row) { return row.id === params.get("circle"); })) {
      select.value = params.get("circle");
    }
  }
  function renderScores() {
    var rows = data.criteria(session, "حلقة");
    var box = document.getElementById("circle-scores");
    if (!rows.length) {
      box.innerHTML = '<p class="empty-mini">لا توجد معايير نشطة لهذا التقييم.</p>';
      return;
    }
    box.innerHTML = rows.map(function (row) {
      if (circleScores[row.id] == null) circleScores[row.id] = "";
      return '<label class="score-row"><span>' + escapeHtml(row.name) + " · من " + escapeHtml(row.maxScore) + '</span><input data-score="' + escapeHtml(row.id) + '" type="number" min="0" max="' + escapeHtml(row.maxScore) + '" value="' + escapeHtml(circleScores[row.id]) + '"></label>';
    }).join("");
  }
  function collectScores() {
    var rows = data.criteria(session, "حلقة");
    var ok = true;
    rows.forEach(function (row) {
      var input = document.querySelector('[data-score="' + row.id + '"]');
      var value = input ? Number(input.value) : NaN;
      if (!input || input.value === "" || isNaN(value) || value < 0 || value > Number(row.maxScore)) ok = false;
      else circleScores[row.id] = value;
    });
    return ok && rows.length;
  }
  function showStep(next) {
    step = next;
    var visible = meta.review ? step : (step === 3 ? 4 : step);
    for (var i = 1; i <= 4; i += 1) document.getElementById("step-" + i).hidden = i !== visible;
    document.getElementById("step-label").textContent = "الخطوة " + step + " من " + lastStep;
    document.getElementById("visit-next").textContent = step === lastStep ? "إرسال إلى المكتب" : "التالي";
    var backBtn = document.getElementById("visit-back");
    if (step === 1) {
      backBtn.classList.add("back-icon");
      backBtn.setAttribute("aria-label", "رجوع");
      backBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5.5 15.5 12 9 18.5"/></svg>';
    } else {
      backBtn.classList.add("back-icon");
      backBtn.setAttribute("aria-label", "السابق");
      backBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5.5 15.5 12 9 18.5"/></svg>';
    }
    setError("");
    if (step === 2) renderScores();
    if (visible === 4) renderReview();
  }
  function renderReview() {
    var center = selectedCenter();
    var circle = selectedCircle();
    var html =
      "<div><span>المركز</span><strong>" + escapeHtml(center ? center.name : "") + "</strong></div>" +
      "<div><span>الحلقة</span><strong>" + escapeHtml(circle ? circle.name : "") + "</strong></div>" +
      "<div><span>الحاضرون</span><strong>" + escapeHtml(document.getElementById("v-count").value) + "</strong></div>";
    if (meta.review) {
      html +=
        "<div><span>الالتزام</span><strong>" + escapeHtml(document.getElementById("r-compliance").value) + "</strong></div>" +
        "<div><span>الانضباط</span><strong>" + escapeHtml(document.getElementById("r-disciplinary").value) + "</strong></div>" +
        "<div><span>المتابعة</span><strong>" + escapeHtml(document.getElementById("r-commitment").value) + "</strong></div>" +
        "<div><span>الإجراء</span><strong>" + escapeHtml(document.getElementById("r-action").value) + "</strong></div>";
    }
    document.getElementById("review-list").innerHTML = html;
  }
  function backTarget() {
    var center = selectedCenter();
    return center ? "supervisor.html#center=" + encodeURIComponent(center.id) : "supervisor.html#centers";
  }
  function submit() {
    var center = selectedCenter();
    var circle = selectedCircle();
    var stamp = Date.now();
    var visit = {
      id: "vs-app-" + stamp,
      code: "VIS-APP-" + String(stamp).slice(-6),
      personId: session.userId,
      kind: meta.visitKind,
      branch: me.branch,
      center: center.name,
      circle: circle.name,
      date: data.todayKey(),
      start: started,
      end: nowLabel(),
      inspected: String(document.getElementById("v-count").value || "0"),
      notes: document.getElementById("v-notes").value.trim(),
      status: "مسجّلة",
      receivedBy: "",
      receivedAt: "",
      receiptNotes: "",
      review: meta.review ? {
        compliance: document.getElementById("r-compliance").value,
        disciplinary: document.getElementById("r-disciplinary").value,
        commitment: document.getElementById("r-commitment").value.trim(),
        action: document.getElementById("r-action").value.trim(),
        notes: document.getElementById("v-notes").value.trim() || "المراجعة سُجّلت مع الزيارة."
      } : null
    };
    data.saveVisit(visit, [
      { id: "ev-app-h-" + stamp, branch: me.branch, center: center.name, circle: circle.name, scope: "حلقة", evaluator: meta.evaluator, date: data.todayKey(), items: data.criteria(session, "حلقة").map(function (row) { return { id: row.id, score: Number(circleScores[row.id]) }; }) }
    ]);
    location.replace(backTarget());
  }

  document.getElementById("hello-name").textContent = me.name;
  document.getElementById("role-chip").textContent = meta.chip;
  document.getElementById("clock").textContent = nowLabel();
  var centers = data.centersFor(session);
  document.getElementById("v-center").innerHTML = centers.map(function (row) {
    return '<option value="' + escapeHtml(row.id) + '">' + escapeHtml(row.name) + "</option>";
  }).join("");
  if (params.get("center") && centers.some(function (row) { return row.id === params.get("center"); })) {
    document.getElementById("v-center").value = params.get("center");
  }
  fillCircles();
  document.getElementById("v-center").addEventListener("change", fillCircles);
  document.getElementById("visit-back").addEventListener("click", function () {
    if (step === 1) location.href = backTarget();
    else showStep(step - 1);
  });
  document.getElementById("visit-next").addEventListener("click", function () {
    if (step === 1) {
      if (!selectedCenter() || !selectedCircle()) {
        setError("اختر مركزاً وحلقة ضمن تكليفك.");
        return;
      }
      showStep(2);
      return;
    }
    if (step === 2) {
      if (!collectScores()) {
        setError("أدخل درجة كل معيار ضمن الحد الأعلى.");
        return;
      }
      showStep(3);
      return;
    }
    if (meta.review && step === 3) {
      if (!document.getElementById("r-commitment").value.trim() || !document.getElementById("r-action").value.trim()) {
        setError("أكمل المتابعة والإجراء المطلوب.");
        return;
      }
      showStep(4);
      return;
    }
    submit();
  });
  showStep(1);
})();
