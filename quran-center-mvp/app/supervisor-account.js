(function () {
  var session = window.odAppSession.requireField();
  if (!session) return;
  var data = window.odSupervisor;
  var me = data.person(session);
  var meta = data.fieldMeta(session);
  var READ_KEY = "mvp-app-supervisor-notices";
  var sheet = document.getElementById("sheet");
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
    var centerCount = data.centersFor(session).length;
    document.getElementById("hello-name").textContent = me.name;
    document.getElementById("role-chip").textContent = meta.chip;
    document.getElementById("clock").textContent = nowLabel();
    document.getElementById("profile-list").innerHTML =
      "<div><span>الاسم</span><strong>" + escapeHtml(me.name) + "</strong></div>" +
      "<div><span>الرمز</span><strong>" + escapeHtml(me.code) + "</strong></div>" +
      "<div><span>الرقم الوطني</span><strong>" + escapeHtml(me.nationalId) + "</strong></div>" +
      "<div><span>الهاتف</span><strong>" + escapeHtml(me.phone) + "</strong></div>" +
      "<div><span>البريد</span><strong>" + escapeHtml(me.email) + "</strong></div>" +
      "<div><span>الفرع</span><strong>" + escapeHtml(me.branch) + "</strong></div>" +
      "<div><span>الحالة</span><strong>" + escapeHtml(me.status) + "</strong></div>" +
      "<div><span>عدد المراكز</span><strong>" + escapeHtml(String(centerCount)) + "</strong></div>" +
      "<div><span>نطاق الحلقات</span><strong>" + escapeHtml(me.circleGender) + "</strong></div>";
  }

  document.querySelectorAll(".tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      var name = tab.getAttribute("data-tab");
      if (name === "account") return;
      location.href = name === "home" ? "supervisor.html" : "supervisor.html#" + name;
    });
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
