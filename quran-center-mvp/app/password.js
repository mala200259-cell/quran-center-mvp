(function () {
  var form = document.getElementById("password-form");
  var toggle = document.getElementById("password-toggle");
  var card = document.getElementById("password-card");
  if (!form || !toggle || !card || !window.odAppSession) return;
  var session = window.odAppSession.read();
  if (!session) return;
  var toastEl = document.getElementById("toast");

  function toast(text) {
    if (!toastEl) return;
    toastEl.hidden = false;
    toastEl.textContent = text;
    clearTimeout(toast.timer);
    toast.timer = setTimeout(function () { toastEl.hidden = true; }, 2400);
  }
  function setError(text) {
    var el = document.getElementById("password-error");
    el.hidden = !text;
    el.textContent = text || "";
  }
  function showForm(on) {
    card.hidden = !on;
    toggle.hidden = on;
    setError("");
    if (!on) form.reset();
  }

  toggle.addEventListener("click", function () {
    showForm(true);
  });
  document.getElementById("password-cancel").addEventListener("click", function () {
    showForm(false);
  });
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var current = document.getElementById("pass-current").value;
    var next = document.getElementById("pass-new").value;
    var confirm = document.getElementById("pass-confirm").value;
    if (window.odAppSession.passwordFor(session.userId) !== current) {
      setError("كلمة السر الحالية غير صحيحة.");
      return;
    }
    if (next.length < 6) {
      setError("كلمة السر الجديدة لا تقل عن 6 أحرف.");
      return;
    }
    if (next === current) {
      setError("أدخل كلمة سر جديدة مختلفة عن الحالية.");
      return;
    }
    if (next !== confirm) {
      setError("تأكيد كلمة السر غير مطابق.");
      return;
    }
    window.odAppSession.savePassword(session.userId, next);
    showForm(false);
    toast("تم تغيير كلمة السر.");
  });
})();
