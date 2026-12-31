(function () {
  var CRITERIA = [
    { id: "cr1", branch: "طرابلس", evaluator: "مشرف", scope: "مركز", name: "انتظام سير المراكز", maxScore: 20, status: "نشط" },
    { id: "cr2", branch: "طرابلس", evaluator: "مشرف", scope: "مركز", name: "نظافة المركز وجاهزيته", maxScore: 10, status: "نشط" },
    { id: "cr3", branch: "طرابلس", evaluator: "مشرف", scope: "مركز", name: "التزام الكادر", maxScore: 20, status: "نشط" },
    { id: "cr4", branch: "طرابلس", evaluator: "مشرف", scope: "حلقة", name: "الالتزام بالجدول", maxScore: 10, status: "نشط" },
    { id: "cr5", branch: "طرابلس", evaluator: "مشرف", scope: "حلقة", name: "مستوى الحفظ", maxScore: 20, status: "نشط" },
    { id: "cr6", branch: "طرابلس", evaluator: "مشرف", scope: "حلقة", name: "انضباط الحلقة", maxScore: 10, status: "نشط" },
  ];
  function readJson(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key) || "null") || fallback; }
    catch (e) { return fallback; }
  }
  function pad(n) { return n < 10 ? "0" + n : String(n); }
  function todayKey() {
    var d = new Date();
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }
  function person(session) {
    var row = mvp.byId("users", session.userId) || { id: session.userId, name: session.name, branch: "طرابلس" };
    return Object.assign({}, row, { circleGender: row.gender === "أنثى" ? "إناث" : "ذكور" });
  }
  function fieldMeta(session) {
    var me = person(session);
    return { evaluator: "مشرف", visitKind: "إشرافية", visitLabel: "زيارة إشرافية", chip: me.gender === "أنثى" ? "مشرفة" : "مشرف", review: true };
  }
  function centersFor(session) {
    var ids = mvp.get("supervisor-assignments").filter(function (row) {
      return row.supervisorId === session.userId && row.status !== "موقوف";
    }).map(function (row) { return row.centerId; });
    return mvp.get("centers").filter(function (c) { return ids.indexOf(c.id) !== -1 && c.status !== "موقوف"; });
  }
  function circlesFor(session) {
    var me = person(session);
    var names = centersFor(session).map(function (center) { return center.name; });
    return mvp.get("circles").filter(function (row) {
      return row.status !== "موقوف" && row.gender === me.circleGender && names.indexOf(row.center) !== -1;
    });
  }
  function teacherAttendanceMode(teacherId) {
    var users = readJson("mvp-users", null);
    var row = users && users.length ? users.filter(function (item) { return item.id === teacherId; })[0] : null;
    return row && row.attendance === "تقليدي" ? "تقليدي" : "رقمي";
  }
  function activeMap(session) {
    var map = {};
    var today = todayKey();
    var rows = readJson("mvp-teacher-attendance", []);
    if (Array.isArray(rows)) {
      rows.forEach(function (row) {
        if (teacherAttendanceMode(row.teacherId) === "تقليدي") return;
        if (row.date === today && row.checkIn && !row.checkOut) map[row.circleId || row.circle] = row;
      });
    }
    var preview = sessionStorage.getItem("mvp-supervisor-active");
    if (preview) {
      var circle = circlesFor(session).filter(function (row) { return row.id === preview; })[0];
      if (circle) map[circle.id] = { circleId: circle.id, circle: circle.name, center: circle.center, checkIn: "08:12", preview: true };
    }
    return map;
  }
  function criteria(session, scope) {
    var me = person(session);
    var stored = readJson("mvp-criteria", null);
    var rows = stored && stored.length ? stored : CRITERIA;
    var evaluator = fieldMeta(session).evaluator;
    return rows.filter(function (row) {
      return row.evaluator === evaluator && row.scope === scope && row.status !== "موقوف" && (!row.branch || row.branch === me.branch);
    });
  }
  function mergedVisits() { return mvp.get("visits"); }
  function visitsFor(session) {
    var kind = fieldMeta(session).visitKind;
    return mergedVisits().filter(function (row) { return row.personId === session.userId && row.kind === kind; });
  }
  function evaluations() { return mvp.get("evaluations"); }
  function criterionOf(session, id) {
    var rows = criteria(session, "مركز").concat(criteria(session, "حلقة"));
    return rows.filter(function (row) { return row.id === id; })[0] || CRITERIA.filter(function (row) { return row.id === id; })[0];
  }
  function evalPercent(session, evaluation) {
    if (!evaluation) return null;
    var total = 0;
    var max = 0;
    evaluation.items.forEach(function (item) {
      var criterion = criterionOf(session, item.id);
      if (!criterion) return;
      total += Number(item.score) || 0;
      max += Number(criterion.maxScore) || 0;
    });
    return max ? Math.round((total / max) * 100) : null;
  }
  function latestEval(session, center, circle, scope) {
    var evaluator = fieldMeta(session).evaluator;
    var rows = evaluations().filter(function (row) {
      return row.center === center && row.scope === scope && row.evaluator === evaluator && (scope === "مركز" || row.circle === circle);
    }).reverse().sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; });
    return rows[0] || null;
  }
  function saveEvaluations(rows) { mvp.set("evaluations", evaluations().concat(rows)); }
  function saveVisit(visit, evaluations) {
    var visits = mergedVisits();
    visits.push(visit);
    localStorage.setItem("mvp-visits", JSON.stringify(visits));
    saveEvaluations(evaluations || []);
  }

  window.odSupervisor = {
    person: person,
    fieldMeta: fieldMeta,
    centersFor: centersFor,
    circlesFor: circlesFor,
    activeMap: activeMap,
    criteria: criteria,
    visitsFor: visitsFor,
    saveVisit: saveVisit,
    saveEvaluations: saveEvaluations,
    latestEval: latestEval,
    evalPercent: evalPercent,
    todayKey: todayKey
  };
})();
