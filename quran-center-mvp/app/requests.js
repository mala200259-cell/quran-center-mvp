(function () {
  var session = window.odAppSession.requireTeacher();
  if (!session) return;
  var me = mvp.byId("users", session.userId) || { id: session.userId, name: session.name };
  var circle = mvp.circleOf(me);
  document.getElementById("hello-name").textContent = me.name;
  document.querySelector(".role-chip").textContent = me.gender === "أنثى" ? "معلمة" : "معلم";
  var TEACHER = { teacherId: me.id, circle: circle ? circle.name : "—", center: circle ? circle.center : "—", branch: "طرابلس" };
  var KEYS = { leave: "mvp-requests" };
  var SEEDS = { leave: [] };

  var listView = document.getElementById("list-view");
  var formView = document.getElementById("form-view");
  var listEl = document.getElementById("request-list");
  var toastEl = document.getElementById("toast");
  var sheet = document.getElementById("sheet");
  var formError = document.getElementById("form-error");
  var typeNote = document.getElementById("type-note");
  var typeFields = document.getElementById("type-fields");
  var filter = "all";
  var currentType = "إجازة";

  function pad(n) { return n < 10 ? "0" + n : String(n); }
  function now() { return new Date(); }
  function nowLabel() {
    var d = now();
    return pad(d.getHours()) + ":" + pad(d.getMinutes());
  }
  function stamp() {
    var d = now();
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) + " " + nowLabel();
  }
  function readJson(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key) || "null") || fallback; }
    catch (e) { return fallback; }
  }
  function toast(text) {
    toastEl.hidden = false;
    toastEl.textContent = text;
    clearTimeout(toast.timer);
    toast.timer = setTimeout(function () { toastEl.hidden = true; }, 2400);
  }
  function escapeHtml(value) {
    return String(value || "").replace(/[&<>"']/g, function (ch) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch];
    });
  }
  function statusLabel(status) {
    if (status === "معلق") return "معلّق";
    return status || "معلّق";
  }
  function statusClass(status) {
    if (status === "معتمد") return "is-ok";
    if (status === "مرفوض") return "is-no";
    return "is-wait";
  }
  function mergeRows(seed, stored) {
    var rows = seed.map(function (row) { return Object.assign({}, row); });
    if (!stored || !stored.length) return rows;
    stored.forEach(function (row) {
      var index = -1;
      rows.forEach(function (item, i) { if (item.id === row.id) index = i; });
      if (index === -1) rows.push(row);
      else rows[index] = Object.assign({}, rows[index], row);
    });
    return rows;
  }
  function officeRows(kind) {
    return mergeRows(SEEDS[kind], readJson(KEYS[kind], null));
  }
  function applyLeaveDecisions(rows) {
    var decisions = readJson("mvp-decisions", {});
    rows.forEach(function (row) {
      if (decisions[row.id] && row.status === "معلق") row.status = decisions[row.id];
    });
    return rows;
  }
  function teacherRequests() {
    var items = [];
    applyLeaveDecisions(officeRows("leave")).forEach(function (row) {
      if (row.teacherId !== TEACHER.teacherId) return;
      if (row.type !== "إجازة") return;
      items.push({
        id: row.id,
        kind: row.type,
        title: row.type === "إجازة" ? "إجازة من " + row.start + " إلى " + row.end : "شكوى",
        summary: row.description,
        status: row.status,
        stage: "",
        notes: row.reviewNotes,
        createdAt: row.createdAt,
        details: [
          ["النوع", row.type],
          ["من", row.start || "—"],
          ["إلى", row.end || "—"],
          ["السبب", row.description],
          ["الحالة", statusLabel(row.status)],
          ["ملاحظة المكتب", row.reviewNotes || "لا توجد ملاحظة بعد"]
        ]
      });
    });
    items.sort(function (a, b) { return String(b.createdAt || "").localeCompare(String(a.createdAt || "")); });
    return items;
  }
  function renderList() {
    var rows = teacherRequests().filter(function (row) {
      return filter === "all" || row.status === filter;
    });
    if (!rows.length) {
      listEl.innerHTML = '<div class="empty-box">لا توجد طلبات في هذه الحالة.</div>';
      return;
    }
    listEl.innerHTML = rows.map(function (row) {
      return '<button type="button" class="request-card" data-id="' + escapeHtml(row.id) + '">'
        + '<div class="request-top"><span class="request-kind">' + escapeHtml(row.kind) + '</span>'
        + '<span class="status-chip ' + statusClass(row.status) + '">' + escapeHtml(statusLabel(row.status)) + "</span></div>"
        + "<strong>" + escapeHtml(row.title) + "</strong>"
        + "<em>" + escapeHtml(row.summary || "") + "</em>"
        + (row.stage ? "<em>" + escapeHtml(row.stage) + "</em>" : "")
        + "</button>";
    }).join("");
  }
  function openDetail(id) {
    var row = teacherRequests().filter(function (item) { return item.id === id; })[0];
    if (!row) return;
    document.getElementById("sheet-title").textContent = row.kind;
    document.getElementById("sheet-body").innerHTML = '<div class="detail-list">' + row.details.map(function (pair) {
      return "<div><span>" + escapeHtml(pair[0]) + "</span><strong>" + escapeHtml(pair[1]) + "</strong></div>";
    }).join("") + "</div>";
    sheet.hidden = false;
  }
  function field(label, control) {
    return '<label class="field"><span>' + label + "</span>" + control + "</label>";
  }
  function renderFields() {
    var notes = {
      "إجازة": "اكتب مدة الإجازة وسببها. المكتب يراجع التغطية قبل القرار.",
    };
    typeNote.textContent = notes[currentType];
    {
      typeFields.innerHTML = field("من تاريخ", '<input id="f-start" type="date" required>')
        + field("إلى تاريخ", '<input id="f-end" type="date" required>')
        + field("السبب", '<textarea id="f-reason" required maxlength="280" placeholder="سبب الإجازة"></textarea>');
    }
  }
  function setFormError(text) {
    formError.hidden = !text;
    formError.textContent = text || "";
  }
  function value(id) {
    var el = document.getElementById(id);
    return el ? el.value.trim() : "";
  }
  function appendOffice(kind, row) {
    var stored = readJson(KEYS[kind], null);
    var list = stored && stored.length ? stored.slice() : [];
    list.push(row);
    localStorage.setItem(KEYS[kind], JSON.stringify(list));
  }
  function submitRequest(event) {
    event.preventDefault();
    setFormError("");
    var reason = value("f-reason");
    if (!reason) {
      setFormError("اكتب السبب قبل الإرسال.");
      return;
    }
    var id = "app-" + Date.now();
    {
      var leaveStart = value("f-start");
      var leaveEnd = value("f-end");
      if (!leaveStart || !leaveEnd || leaveEnd < leaveStart) {
        setFormError("حدد مدة صحيحة للإجازة.");
        return;
      }
      appendOffice("leave", {
        id: id, code: "REQ-APP-" + id.slice(-4), type: "إجازة", teacherId: TEACHER.teacherId,
        center: TEACHER.center, circle: TEACHER.circle, branch: TEACHER.branch, start: leaveStart, end: leaveEnd,
        description: reason, status: "معلق", reviewedBy: "", reviewedAt: "", reviewNotes: "", createdAt: stamp()
      });
    }
    toast("أُرسل الطلب. حالته معلّق حتى يقرر المكتب.");
    filter = "all";
    document.querySelectorAll(".filter").forEach(function (item) {
      item.classList.toggle("is-active", item.getAttribute("data-filter") === "all");
    });
    showList();
  }
  function showList() {
    formView.hidden = true;
    listView.hidden = false;
    renderList();
    listView.scrollTo({ top: 0 });
  }
  function showForm() {
    listView.hidden = true;
    formView.hidden = false;
    currentType = "إجازة";
    document.querySelectorAll(".type-btn").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-type") === currentType);
    });
    renderFields();
    setFormError("");
    formView.scrollTo({ top: 0 });
  }

  document.getElementById("clock").textContent = nowLabel();
  document.getElementById("new-btn").addEventListener("click", showForm);
  document.getElementById("form-back").addEventListener("click", showList);
  document.getElementById("request-form").addEventListener("submit", submitRequest);
  document.getElementById("type-grid").addEventListener("click", function (event) {
    var btn = event.target.closest(".type-btn");
    if (!btn) return;
    currentType = btn.getAttribute("data-type");
    document.querySelectorAll(".type-btn").forEach(function (item) {
      item.classList.toggle("is-active", item === btn);
    });
    renderFields();
    setFormError("");
  });
  document.querySelectorAll(".filter").forEach(function (btn) {
    btn.addEventListener("click", function () {
      filter = btn.getAttribute("data-filter");
      document.querySelectorAll(".filter").forEach(function (item) {
        item.classList.toggle("is-active", item === btn);
      });
      renderList();
    });
  });
  listEl.addEventListener("click", function (event) {
    var card = event.target.closest("[data-id]");
    if (card) openDetail(card.getAttribute("data-id"));
  });
  document.getElementById("sheet-close").addEventListener("click", function () { sheet.hidden = true; });
  sheet.addEventListener("click", function (event) {
    if (event.target === sheet) sheet.hidden = true;
  });
  document.querySelectorAll(".tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      var name = tab.getAttribute("data-tab");
      if (name === "home") {
        location.href = "index.html";
        return;
      }
      if (name === "requests") {
        showList();
        return;
      }
      if (name === "circle") {
        location.href = "circle.html";
        return;
      }
      location.href = "account.html";
    });
  });

  window.addEventListener("storage", renderList);
  renderList();
  setInterval(function () {
    document.getElementById("clock").textContent = nowLabel();
  }, 30000);
})();
