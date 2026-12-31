(function () {
  var session = window.odAppSession.requireTeacher();
  if (!session) return;
  var data = { person: function (s) { return mvp.byId("users", s.userId) || { id: s.userId, name: s.name }; } };
  var me = data.person(session);
  var circle = mvp.circleOf(me);
  var toastEl = document.getElementById("toast");

  function pad(n) { return n < 10 ? "0" + n : String(n); }
  function nowLabel() {
    var d = new Date();
    return pad(d.getHours()) + ":" + pad(d.getMinutes());
  }
  function readJson(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key) || "null") || fallback; }
    catch (e) { return fallback; }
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
  function setProfileError(text) {
    var el = document.getElementById("profile-error");
    el.hidden = !text;
    el.textContent = text || "";
  }
  function showProfileEdit(on) {
    document.getElementById("profile-list").hidden = on;
    document.getElementById("profile-form").hidden = !on;
    document.getElementById("profile-edit").hidden = on;
    setProfileError("");
    if (!on) return;
    document.getElementById("edit-phone").value = me.phone || "";
    document.getElementById("edit-email").value = me.email || "";
  }
  function persistContact(phone, email) {
    var users = readJson("mvp-users", null);
    if (users && users.length) {
      localStorage.setItem("mvp-users", JSON.stringify(users.map(function (row) {
        return row.id === session.userId ? Object.assign({}, row, { phone: phone, email: email }) : row;
      })));
    }
    me = data.person(session);
  }
  function render() {
    document.getElementById("hello-name").textContent = me.name;
    document.getElementById("role-chip").textContent = me.gender === "أنثى" ? "معلمة" : "معلم";
    document.getElementById("clock").textContent = nowLabel();
    var rows = [
      ["الاسم", me.name], ["رمز الحساب", me.code], ["الرقم الوطني", me.nationalId], ["الهاتف", me.phone],
      ["البريد", me.email], ["الفرع", me.branch], ["نمط الحضور", me.attendance],
      ["العمل", circle ? circle.name + " — " + circle.center : "لا توجد حلقة مرتبطة"],
      ["التصنيف", me.teacherClass], ["الحالة", me.status]
    ];
    document.getElementById("profile-list").innerHTML = rows.map(function (pair) {
      return "<div><span>" + pair[0] + "</span><strong>" + escapeHtml(pair[1] || "—") + "</strong></div>";
    }).join("");
  }

  var pages = { home: "index.html", requests: "requests.html", circle: "circle.html" };
  document.querySelectorAll(".tab").forEach(function (tab) {
    tab.addEventListener("click", function () { var p = pages[tab.getAttribute("data-tab")]; if (p) location.href = p; });
  });
  document.getElementById("profile-edit").addEventListener("click", function () {
    showProfileEdit(true);
  });
  document.getElementById("profile-cancel").addEventListener("click", function () {
    showProfileEdit(false);
  });
  document.getElementById("profile-form").addEventListener("submit", function (event) {
    event.preventDefault();
    var phone = document.getElementById("edit-phone").value.trim();
    var email = document.getElementById("edit-email").value.trim();
    if (!/^09\d{8}$/.test(phone)) {
      setProfileError("أدخل رقم هاتف من 10 أرقام يبدأ بـ 09.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setProfileError("أدخل بريداً صحيحاً.");
      return;
    }
    if (mvp.get("users").some(function (u) { return u.id !== session.userId && u.phone === phone; })) {
      setProfileError("رقم الهاتف مستخدم لحساب آخر.");
      return;
    }
    persistContact(phone, email);
    showProfileEdit(false);
    toast("تم حفظ الهاتف والبريد.");
    render();
  });
  document.getElementById("logout-btn").addEventListener("click", function () {
    window.odAppSession.clear();
    location.replace("login.html");
  });
  render();
})();
