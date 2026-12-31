(function () {
  var session = window.odAppSession.requireField();
  if (!session) return;
  var data = window.odSupervisor;
  var me = data.person(session);
  var meta = data.fieldMeta(session);
  var openCenterId = "";

  var toastEl = document.getElementById("toast");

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
  function toast(text) {
    toastEl.hidden = false;
    toastEl.textContent = text;
    clearTimeout(toast.timer);
    toast.timer = setTimeout(function () { toastEl.hidden = true; }, 2400);
  }
  function statusLabel(row) {
    return row.status === "مستلمة" ? "مستلمة" : "بانتظار الاستلام";
  }
  function circleActive(circle, active) {
    return !!(active[circle.id] || active[circle.name]);
  }
  function scoreLabel(value) {
    return value == null ? "—" : String(value);
  }
  function centerScore(center) {
    return data.evalPercent(session, data.latestEval(session, center.name, "", "مركز"));
  }
  function circleScore(circle) {
    return data.evalPercent(session, data.latestEval(session, circle.center, circle.name, "حلقة"));
  }
  function hashState() {
    var hash = (location.hash || "").replace("#", "");
    if (hash.indexOf("center=") === 0) return { tab: "centers", centerId: decodeURIComponent(hash.slice(7)) };
    if (hash === "centers" || hash === "visits") return { tab: hash, centerId: "" };
    return { tab: "home", centerId: "" };
  }
  function showTab(name) {
    document.getElementById("home-view").hidden = name !== "home";
    document.getElementById("centers-view").hidden = name !== "centers";
    document.getElementById("visits-view").hidden = name !== "visits";
    document.querySelectorAll(".tab").forEach(function (tab) {
      var on = tab.getAttribute("data-tab") === name;
      tab.classList.toggle("is-active", on);
      if (on) tab.setAttribute("aria-current", "page");
      else tab.removeAttribute("aria-current");
    });
    var view = document.getElementById(name === "home" ? "home-view" : name + "-view");
    if (view) view.scrollTo({ top: 0 });
  }
  function visitUrl(centerId, circleId) {
    var url = "supervisor-visit.html";
    var params = [];
    if (centerId) params.push("center=" + encodeURIComponent(centerId));
    if (circleId) params.push("circle=" + encodeURIComponent(circleId));
    return params.length ? url + "?" + params.join("&") : url;
  }
  function renderPreview() {
    var box = document.getElementById("preview-active-options");
    if (!box) return;
    var current = sessionStorage.getItem("mvp-supervisor-active") || "";
    var html = '<label><input type="radio" name="preview-active" value=""' + (!current ? " checked" : "") + "> حسب حضور المعلمين</label>";
    data.circlesFor(session).forEach(function (circle) {
      html += '<label><input type="radio" name="preview-active" value="' + escapeHtml(circle.id) + '"' + (current === circle.id ? " checked" : "") + "> " + escapeHtml(circle.name) + " نشطة للمعاينة</label>";
    });
    box.innerHTML = html;
  }
  function renderHome() {
    var centers = data.centersFor(session);
    var circles = data.circlesFor(session);
    var active = data.activeMap(session);
    var activeCircles = circles.filter(function (circle) { return circleActive(circle, active); });
    document.getElementById("active-count").textContent = String(activeCircles.length);
    document.getElementById("center-count").textContent = String(centers.length);
    var activeList = document.getElementById("active-list");
    if (!activeCircles.length) {
      activeList.innerHTML = '<p class="empty-mini">لا توجد حلقة نشطة الآن. تظهر الحلقة بعد حضور المعلم وتختفي بعد انصرافه.</p>';
    } else {
      activeList.innerHTML = activeCircles.map(function (circle) {
        var row = active[circle.id] || active[circle.name];
        var center = centers.filter(function (c) { return c.name === circle.center; })[0];
        return '<button type="button" class="circle-row is-active" data-center="' + escapeHtml(center ? center.id : "") + '"><strong>' + escapeHtml(circle.name) + '</strong><em>' + escapeHtml(circle.center) + " · حضور " + escapeHtml(row.checkIn || "") + (circle.teacher ? " · " + escapeHtml(circle.teacher) : "") + "</em></button>";
      }).join("");
    }
    renderCenterList(centers, circles, active);
  }
  function centerCard(center, circles, active) {
    var mine = circles.filter(function (circle) { return circle.center === center.name; });
    var live = mine.filter(function (circle) { return circleActive(circle, active); }).length;
    return '<button type="button" class="circle-row' + (live ? " is-active" : "") + '" data-center="' + escapeHtml(center.id) + '"><strong>' + escapeHtml(center.name) + '</strong><em>' + mine.length + " حلقات · نشطة الآن " + live + " · المركز ككل " + scoreLabel(centerScore(center)) + "</em></button>";
  }
  function renderCenterList(centers, circles, active) {
    var list = document.getElementById("center-list");
    if (!centers.length) {
      list.innerHTML = '<p class="empty-mini">لا يوجد مركز مكلّف.</p>';
      return;
    }
    list.innerHTML = centers.map(function (center) { return centerCard(center, circles, active); }).join("");
  }
  function renderCenters() {
    var centers = data.centersFor(session);
    var circles = data.circlesFor(session);
    var active = data.activeMap(session);
    var listWrap = document.getElementById("centers-list-wrap");
    var detail = document.getElementById("center-detail");
    var center = centers.filter(function (row) { return row.id === openCenterId; })[0];
    if (!center) {
      openCenterId = "";
      listWrap.hidden = false;
      detail.hidden = true;
      var list = document.getElementById("all-centers");
      if (!centers.length) {
        list.innerHTML = '<p class="empty-mini">لا يوجد مركز مكلّف.</p>';
        return;
      }
      list.innerHTML = centers.map(function (row) { return centerCard(row, circles, active); }).join("");
      return;
    }
    listWrap.hidden = true;
    detail.hidden = false;
    document.getElementById("center-name").textContent = center.name;
    document.getElementById("center-score").textContent = scoreLabel(centerScore(center));
    var mine = circles.filter(function (circle) { return circle.center === center.name; });
    document.getElementById("center-circle-count").textContent = String(mine.length);
    var box = document.getElementById("center-circles");
    if (!mine.length) {
      box.innerHTML = '<p class="empty-mini">لا توجد حلقات مطابقة لتكليفك في هذا المركز.</p>';
      return;
    }
    box.innerHTML = mine.map(function (circle) {
      var live = circleActive(circle, active);
      return '<button type="button" class="circle-row' + (live ? " is-active" : "") + '" data-visit-center="' + escapeHtml(center.id) + '" data-visit-circle="' + escapeHtml(circle.id) + '"><strong>' + escapeHtml(circle.name) + '</strong><em>' + escapeHtml(circle.gender) + (circle.teacher ? " · " + escapeHtml(circle.teacher) : " · بلا معلم") + " · تقييم الحلقة " + scoreLabel(circleScore(circle)) + (live ? " · نشطة الآن" : "") + "</em></button>";
    }).join("");
  }
  function renderVisits() {
    var rows = data.visitsFor(session).slice().sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
    var list = document.getElementById("visit-list");
    if (!rows.length) {
      list.innerHTML = '<p class="empty-mini">لا توجد زيارات مسجّلة.</p>';
      return;
    }
    list.innerHTML = rows.map(function (row) {
      return '<article class="visit-row"><strong>' + escapeHtml(row.circle || row.center) + '</strong><em>' + escapeHtml(row.center) + " · " + escapeHtml(row.date) + " · " + statusLabel(row) + "</em></article>";
    }).join("");
  }
  function openCenter(id) {
    openCenterId = id || "";
    location.hash = openCenterId ? "center=" + encodeURIComponent(openCenterId) : "centers";
    showTab("centers");
    renderCenters();
  }
  function render() {
    var state = hashState();
    openCenterId = state.centerId;
    document.getElementById("hello-name").textContent = me.name;
    document.getElementById("role-chip").textContent = meta.chip;
    document.getElementById("start-visit").textContent = "بدء " + meta.visitLabel;
    document.getElementById("clock").textContent = nowLabel();
    renderPreview();
    renderHome();
    renderCenters();
    renderVisits();
    showTab(state.tab);
  }

  document.querySelectorAll(".tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      var name = tab.getAttribute("data-tab");
      if (name === "account") {
        location.href = "supervisor-account.html";
        return;
      }
      openCenterId = "";
      location.hash = name === "home" ? "" : name;
      showTab(name);
      if (name === "centers") renderCenters();
    });
  });
  document.getElementById("start-visit").addEventListener("click", function () {
    location.href = "supervisor-visit.html";
  });
  document.getElementById("center-back").addEventListener("click", function () {
    openCenter("");
  });
  document.getElementById("center-eval-btn").addEventListener("click", function () {
    if (!openCenterId) return;
    location.href = "supervisor-eval.html?center=" + encodeURIComponent(openCenterId);
  });
  document.body.addEventListener("click", function (event) {
    var visitBtn = event.target.closest("[data-visit-circle]");
    if (visitBtn) {
      location.href = visitUrl(visitBtn.getAttribute("data-visit-center"), visitBtn.getAttribute("data-visit-circle"));
      return;
    }
    var centerBtn = event.target.closest("[data-center]");
    if (centerBtn) openCenter(centerBtn.getAttribute("data-center"));
  });
  document.body.addEventListener("change", function (event) {
    if (event.target.name !== "preview-active") return;
    if (event.target.value) sessionStorage.setItem("mvp-supervisor-active", event.target.value);
    else sessionStorage.removeItem("mvp-supervisor-active");
    renderHome();
    renderCenters();
    toast(event.target.value ? "ظهرت الحلقة كنشطة للمعاينة." : "عادت الحلقات النشطة إلى حضور المعلمين.");
  });
  window.addEventListener("hashchange", render);
  window.addEventListener("storage", render);
  render();
  setInterval(function () {
    document.getElementById("clock").textContent = nowLabel();
    renderHome();
    renderCenters();
  }, 30000);
})();
