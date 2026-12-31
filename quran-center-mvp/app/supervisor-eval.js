(function () {
  var session = window.odAppSession.requireField();
  if (!session) return;
  var data = window.odSupervisor;
  var me = data.person(session);
  var meta = data.fieldMeta(session);
  var params = new URLSearchParams(location.search);
  var center = data.centersFor(session).filter(function (row) { return row.id === params.get("center"); })[0];
  var scores = {};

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
    var el = document.getElementById("eval-error");
    el.hidden = !text;
    el.textContent = text || "";
  }
  function backUrl() {
    return center ? "supervisor.html#center=" + encodeURIComponent(center.id) : "supervisor.html#centers";
  }

  document.getElementById("hello-name").textContent = me.name;
  document.getElementById("role-chip").textContent = meta.chip;
  document.getElementById("clock").textContent = nowLabel();
  if (!center) {
    setError("هذا المركز ليس ضمن تكليفك.");
    document.getElementById("eval-save").disabled = true;
  } else {
    document.getElementById("eval-center").textContent = center.name;
    var rows = data.criteria(session, "مركز");
    document.getElementById("center-scores").innerHTML = rows.length ? rows.map(function (row) {
      return '<label class="score-row"><span>' + escapeHtml(row.name) + " · من " + escapeHtml(row.maxScore) + '</span><input data-score="' + escapeHtml(row.id) + '" type="number" min="0" max="' + escapeHtml(row.maxScore) + '"></label>';
    }).join("") : '<p class="empty-mini">لا توجد معايير نشطة لتقييم المركز.</p>';
  }

  document.getElementById("eval-back").addEventListener("click", function () {
    location.href = backUrl();
  });
  document.getElementById("eval-save").addEventListener("click", function () {
    if (!center) return;
    var rows = data.criteria(session, "مركز");
    var ok = rows.length > 0;
    rows.forEach(function (row) {
      var input = document.querySelector('[data-score="' + row.id + '"]');
      var value = input ? Number(input.value) : NaN;
      if (!input || input.value === "" || isNaN(value) || value < 0 || value > Number(row.maxScore)) ok = false;
      else scores[row.id] = value;
    });
    if (!ok) {
      setError("أدخل درجة كل معيار ضمن الحد الأعلى.");
      return;
    }
    data.saveEvaluations([{
      id: "ev-app-c-" + Date.now(),
      branch: me.branch,
      center: center.name,
      circle: "",
      scope: "مركز",
      evaluator: meta.evaluator,
      date: data.todayKey(),
      items: rows.map(function (row) { return { id: row.id, score: Number(scores[row.id]) }; })
    }]);
    location.replace(backUrl());
  });
})();
