(function () {
  var session = window.odAppSession.requireTeacher();
  if (!session) return;
  var $ = function (id) { return document.getElementById(id); };
  var me = mvp.byId("users", session.userId) || { id: session.userId, name: session.name };
  var circle = mvp.circleOf(me);
  function pad(n) { return n < 10 ? "0" + n : String(n); }
  function toast(text) {
    $("toast").hidden = false; $("toast").textContent = text;
    clearTimeout(toast.timer);
    toast.timer = setTimeout(function () { $("toast").hidden = true; }, 2400);
  }
  var d = new Date();
  $("clock").textContent = pad(d.getHours()) + ":" + pad(d.getMinutes());
  $("hello-name").textContent = me.name;
  document.querySelector(".role-chip").textContent = me.gender === "أنثى" ? "معلمة" : "معلم";
  function render() {
    $("circle-name").textContent = circle ? circle.name : "لا توجد حلقة";
    $("circle-center").textContent = circle ? circle.center : "";
    $("circle-center").hidden = !circle;
    $("circle-place").textContent = circle ? [circle.branch, circle.gender, circle.shift].filter(Boolean).join(" · ") : "لم يربطك المكتب بحلقة بعد.";
    $("student-count").textContent = circle ? String(circle.memorizers || 0) : "0";
    $("capacity-line").textContent = "السعة " + ((circle && circle.capacity) || "—");
    $("edit-btn").hidden = !circle;
    var list = (circle && circle.schedule) || [];
    $("schedule-list").innerHTML = list.length ? list.map(function (s) {
      return "<div><span>" + s.day + "</span><strong>" + s.start + " – " + s.end + "</strong></div>";
    }).join("") : '<p class="empty-mini">لا يوجد جدول بعد.</p>';
  }
  $("edit-btn").addEventListener("click", function () {
    $("edit-form").hidden = !$("edit-form").hidden;
    $("edit-count").value = circle.memorizers || 0;
    $("count-error").hidden = true;
  });
  $("edit-form").addEventListener("submit", function (event) {
    event.preventDefault();
    var raw = $("edit-count").value.trim(), n = Number(raw);
    if (!raw || !Number.isInteger(n) || n < 0) {
      $("count-error").textContent = "أدخل عدداً صحيحاً."; $("count-error").hidden = false; return;
    }
    circle.memorizers = n;
    mvp.set("circles", mvp.get("circles").map(function (c) { return c.id === circle.id ? circle : c; }));
    $("edit-form").hidden = true;
    render();
    toast("تم حفظ العدد. سيظهر في صفحة الحلقة بالمكتب.");
  });
  var pages = { home: "index.html", requests: "requests.html", account: "account.html" };
  document.querySelectorAll(".tab").forEach(function (tab) {
    tab.addEventListener("click", function () { var p = pages[tab.getAttribute("data-tab")]; if (p) location.href = p; });
  });
  render();
})();
