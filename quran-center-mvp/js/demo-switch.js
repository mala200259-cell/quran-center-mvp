(function () {
  if (window.mvpDemo) return;
  var FLAG = "mvp-demo";
  function flag(k) { try { return sessionStorage.getItem(FLAG + (k ? "-" + k : "")); } catch (e) { return null; } }
  function setFlag(k, v) { try { sessionStorage.setItem(FLAG + (k ? "-" + k : ""), v); } catch (e) {} }
  function dropFlag(k) { try { sessionStorage.removeItem(FLAG + (k ? "-" + k : "")); } catch (e) {} }
  if (!flag()) return;

  var root = new URL("../", document.currentScript.src).href;
  var OFFICE_LOGIN = root + "pages/office-login-preview.html";
  var OFFICE_HOME = root + "pages/office-dashboard-preview.html?role=office";
  var APP_LOGIN = root + "app/login.html";
  var ROLES = [
    { key: "teacher", label: "المعلم", id: "u2", name: "معلم", home: "app/index.html" },
    { key: "supervisor", label: "المشرف", id: "u7", name: "مشرف", home: "app/supervisor.html" },
    { key: "office", label: "المكتب" }
  ];
  function role(key) { return ROLES.filter(function (r) { return r.key === key; })[0] || ROLES[0]; }
  function read(k) { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } }
  function account(r) {
    var u = mvp.byId("users", r.id);
    if (u && u.status !== "موقوف") return u;
    return mvp.get("users").filter(function (x) { return x.role === r.name && x.status !== "موقوف"; })[0] || u;
  }
  function password(u) {
    var p = (read("mvp-app-passwords") || {})[u.id];
    return p && p !== "preview" ? p : u.nationalId;
  }
  function page() { return (location.pathname.split("/").pop() || "").toLowerCase(); }
  function inApp() { return location.href.indexOf(root + "app/") === 0; }
  function onLogin() { return page() === "login.html" || page() === "office-login-preview.html"; }

  function current() {
    if (!inApp()) return "office";
    if (onLogin()) return role(flag("role")).key === "supervisor" ? "supervisor" : "teacher";
    var s = read("mvp-app-session");
    return s ? s.role : "teacher";
  }

  function go(key) {
    var r = role(key);
    if (key === "office") {
      if (flag("office")) {
        if (!read("mvp-session")) localStorage.setItem("mvp-session", JSON.stringify({ role: "office", committeeKind: "", committeeGender: "", name: "سارة الفيتوري", username: "office" }));
        location.href = OFFICE_HOME;
      } else location.href = OFFICE_LOGIN;
      return;
    }
    setFlag("role", key);
    if (flag("app")) {
      var u = account(r);
      localStorage.setItem("mvp-app-session", JSON.stringify({ role: key, userId: u.id, name: u.name, user: u.phone }));
      location.href = root + r.home;
    } else {
      localStorage.removeItem("mvp-app-session");
      location.href = APP_LOGIN;
    }
  }

  function reset() {
    if (!window.confirm("هل تريد مسح ما تم إدخاله وإعادة العرض من البداية؟")) return;
    [localStorage, sessionStorage].forEach(function (store) {
      Object.keys(store).forEach(function (k) { if (k.indexOf("mvp-") === 0) store.removeItem(k); });
    });
    location.href = root + "demo.html";
  }

  var CSS = "#mvp-demo{box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px 12px;padding:8px 16px;background:#fff;border-bottom:1px solid #E2E7EB;color:#5C6770;font:13px/1.5 'IBM Plex Sans Arabic','Segoe UI',Tahoma,sans-serif;direction:rtl;flex-shrink:0;z-index:50}"
    + "#mvp-demo .g{display:flex;align-items:center;flex-wrap:wrap;gap:6px}"
    + "#mvp-demo button{font:inherit;font-weight:600;margin:0;width:auto;min-height:0;padding:6px 14px;border:1px solid #E2E7EB;border-radius:6px;background:#F4F6F8;color:#080F16;cursor:pointer;white-space:nowrap;box-shadow:none}"
    + "#mvp-demo button:hover{border-color:#106B88}"
    + "#mvp-demo button:focus-visible{outline:2px solid #106B88;outline-offset:2px}"
    + "#mvp-demo button[aria-pressed=true]{background:#106B88;border-color:#106B88;color:#fff}"
    + "#mvp-demo button.r{background:transparent;color:#5C6770;font-weight:500}"
    + "#mvp-demo.float{position:fixed;left:18px;bottom:18px;border:1px solid #E2E7EB;border-radius:10px;box-shadow:0 8px 24px rgba(8,15,22,.14)}"
    + "#mvp-demo.app{position:fixed;top:24px;right:24px;flex-direction:column;align-items:stretch;width:170px;padding:12px;border:1px solid #E2E7EB;border-radius:12px;box-shadow:0 8px 24px rgba(8,15,22,.12)}"
    + "#mvp-demo.app .g{flex-direction:column;align-items:stretch}"
    + "@media (max-width:820px){#mvp-demo.app,#mvp-demo.float{position:sticky;top:0;right:auto;left:auto;bottom:auto;width:auto;flex-direction:row;align-items:center;justify-content:center;border:0;border-bottom:1px solid #E2E7EB;border-radius:0;box-shadow:none;padding:6px 8px}#mvp-demo.app .g{flex-direction:row;align-items:center}#mvp-demo .t{display:none}#mvp-demo button{padding:5px 10px}}"
    + "@media print{#mvp-demo{display:none}}";

  function mount() {
    if (document.getElementById("mvp-demo")) return;
    var bar = document.createElement("nav");
    bar.id = "mvp-demo";
    bar.setAttribute("aria-label", "التنقل بين الأدوار");
    var now = current();
    bar.innerHTML = "<style>" + CSS + '</style><div class="g"><span class="t">وضع العرض</span>'
      + ROLES.map(function (r) { return '<button type="button" data-demo="' + r.key + '" aria-pressed="' + (r.key === now) + '">' + r.label + "</button>"; }).join("")
      + '</div><button type="button" class="r" data-demo="reset">إعادة العرض</button>';
    bar.addEventListener("click", function (e) {
      var b = e.target.closest("[data-demo]");
      if (!b) return;
      e.stopPropagation();
      var key = b.getAttribute("data-demo");
      if (key === "reset") reset();
      else if (!(key === now && onLogin())) go(key);
    });
    var slot = document.querySelector(".od-preview-bar");
    if (inApp()) { bar.className = "app"; document.body.insertBefore(bar, document.body.firstChild); }
    else if (slot) slot.parentNode.insertBefore(bar, slot);
    else { bar.className = "float"; document.body.insertBefore(bar, document.body.firstChild); }
  }

  function fill(id, v) { var el = document.getElementById(id); if (el) el.value = v; }
  if (onLogin()) {
    var side = inApp() ? "app" : "office";
    dropFlag(side);
    if (side === "app") {
      var u = account(role(current()));
      if (u) { fill("login-user", u.phone); fill("login-pass", password(u)); }
    } else {
      fill("login-username", "office"); fill("login-password", "preview");
    }
    var form = document.getElementById("login-form");
    if (form) form.addEventListener("submit", function () {
      if (read(side === "app" ? "mvp-app-session" : "mvp-session")) setFlag(side, "1");
    });
  }

  window.mvpDemo = { mount: mount };
  mount();
})();
