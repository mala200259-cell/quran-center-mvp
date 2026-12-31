(function () {
  var SEED = [];

  function pad(n) { return n < 10 ? "0" + n : String(n); }
  function nowLabel() {
    var d = new Date();
    return pad(d.getHours()) + ":" + pad(d.getMinutes());
  }
  function setError(text) {
    var el = document.getElementById("login-error");
    el.hidden = !text;
    el.textContent = text || "";
  }
  function accounts() {
    var map = {};
    SEED.forEach(function (row) { map[row.userId] = Object.assign({}, row); });
    window.odAppSession.fieldUsers().forEach(function (row) {
      var role = window.odAppSession.roleOf(row);
      if (!role) return;
      map[row.id] = {
        userId: row.id,
        code: row.code || "",
        role: role,
        name: row.name,
        phone: row.phone || (map[row.id] && map[row.id].phone) || "",
        nationalId: row.nationalId || (map[row.id] && map[row.id].nationalId) || "",
        status: row.status || "نشط"
      };
    });
    return Object.keys(map).map(function (id) { return map[id]; });
  }
  function renderHint() {
    var preview = document.getElementById("login-preview");
    if (!preview) return;
    var teacher = accounts().filter(function (row) { return row.userId === "u2"; })[0];
    preview.textContent = "للمعاينة: " + (teacher ? teacher.phone : "0910000101") + " · " + (teacher ? teacher.nationalId : "119800000102");
  }

  document.getElementById("clock").textContent = nowLabel();
  var current = window.odAppSession.read();
  if (current && (current.role === "teacher" || current.role === "supervisor" || current.role === "inspector")) {
    location.replace(window.odAppSession.homeFor(current.role));
    return;
  }
  renderHint();

  var toggle = document.getElementById("login-toggle");
  toggle.addEventListener("click", function () {
    var input = document.getElementById("login-pass");
    var show = input.type === "password";
    input.type = show ? "text" : "password";
    toggle.setAttribute("aria-pressed", show ? "true" : "false");
    toggle.setAttribute("aria-label", show ? "إخفاء كلمة المرور" : "إظهار كلمة المرور");
  });

  document.getElementById("login-form").addEventListener("input", function () { setError(""); });

  document.getElementById("login-form").addEventListener("submit", function (event) {
    event.preventDefault();
    var user = window.odAppSession.digits(document.getElementById("login-user").value);
    var pass = document.getElementById("login-pass").value;
    var account = accounts().filter(function (row) {
      return window.odAppSession.digits(row.phone) === user;
    })[0];
    if (!account || window.odAppSession.passwordFor(account.userId) !== pass) {
      setError("بيانات الدخول غير صحيحة.");
      return;
    }
    if (account.status === "موقوف") {
      setError("هذا الحساب موقوف. راجع المكتب.");
      return;
    }
    window.odAppSession.save({
      role: account.role,
      userId: account.userId,
      name: account.name,
      user: account.phone
    });
    location.replace(window.odAppSession.homeFor(account.role));
  });
})();
