(function () {
  if (window.__odPreviewSessionReady) return;
  window.__odPreviewSessionReady = true;

  var KEY = "mvp-sidebar-scroll";
  var loadToken = 0;

  function currentPage() {
    return (location.pathname.split("/").pop() || "").toLowerCase();
  }

  function restoreSyncedStore() {
    var hash = location.hash || "";
    var prefix = "#od-preview-sync=";
    if (hash.indexOf(prefix) !== 0) return;
    try {
      var payload = JSON.parse(decodeURIComponent(hash.slice(prefix.length)));
      Object.keys(payload).forEach(function (key) {
        if (key.indexOf("mvp-") === 0 && payload[key] != null) {
          localStorage.setItem(key, payload[key]);
        }
      });
    } catch (e) {}
    history.replaceState({ odPreview: true }, "", location.pathname + location.search);
  }

  restoreSyncedStore();

  function committeeRedirect() {
    try {
      var session = JSON.parse(localStorage.getItem("mvp-session") || "null");
      if (!session || session.role !== "committee") return false;
      var page = currentPage();
      if (page === "office-competitions-preview.html" || page === "office-login-preview.html") return false;
      odPreviewGo("office-competitions-preview.html?role=committee", true);
      return true;
    } catch (e) {
      return false;
    }
  }

  function sidebar() {
    return document.querySelector(".od-sidebar");
  }

  function readSaved() {
    try {
      var value = Number(sessionStorage.getItem(KEY) || "0");
      return Number.isFinite(value) && value > 0 ? value : 0;
    } catch (e) {
      return 0;
    }
  }

  function save() {
    var side = sidebar();
    if (!side) return;
    try {
      sessionStorage.setItem(KEY, String(side.scrollTop || 0));
    } catch (e) {}
  }

  function restore() {
    var side = sidebar();
    if (!side) return;
    var value = readSaved();
    var max = Math.max(0, side.scrollHeight - side.clientHeight);
    side.scrollTop = Math.min(value, max);
  }

  function bindSidebar() {
    var side = sidebar();
    if (!side || side.getAttribute("data-od-scroll") === "1") return;
    side.setAttribute("data-od-scroll", "1");
    side.addEventListener("scroll", save, { passive: true });
  }

  function isPreviewUrl(url) {
    try {
      var next = new URL(url, location.href);
      var file = (next.pathname.split("/").pop() || "").toLowerCase();
      if (!/^office-[\w-]+-preview\.html$/.test(file)) return false;
      if (location.protocol === "file:") return next.protocol === "file:";
      return next.origin === location.origin;
    } catch (e) {
      return false;
    }
  }

  function runScripts(root) {
    var scripts = Array.prototype.slice.call(root.querySelectorAll("script"));
    scripts.forEach(function (old) {
      var src = old.getAttribute("src") || "";
      if (src.indexOf("preview-session.js") !== -1 || src.indexOf("mvp-data.js") !== -1 || src.indexOf("demo-switch.js") !== -1) {
        old.parentNode.removeChild(old);
        return;
      }
      var script = document.createElement("script");
      if (src) {
        script.src = src;
        script.async = false;
      } else {
        script.textContent = old.textContent;
      }
      old.parentNode.replaceChild(script, old);
    });
  }

  function applyDocument(doc) {
    var oldStyles = Array.prototype.slice.call(document.head.querySelectorAll("style"));
    var newStyles = Array.prototype.slice.call(doc.head.querySelectorAll("style")).map(function (node) {
      return node.cloneNode(true);
    });
    document.title = doc.title || document.title;
    document.documentElement.lang = doc.documentElement.lang || "ar";
    document.documentElement.dir = doc.documentElement.dir || "rtl";
    newStyles.forEach(function (node) {
      document.head.appendChild(node);
    });
    document.body.replaceWith(document.importNode(doc.body, true));
    oldStyles.forEach(function (node) {
      if (node.parentNode) node.parentNode.removeChild(node);
    });
    runScripts(document.body);
    if (window.mvpDemo) window.mvpDemo.mount();
    bindSidebar();
    restore();
    requestAnimationFrame(function () {
      restore();
      requestAnimationFrame(restore);
    });
  }

  function go(url, replace) {
    if (replace) location.replace(url);
    else location.href = url;
  }

  function softLoad(url, replace) {
    var next = new URL(url, location.href);
    if (location.protocol === "file:" || !window.mvp) {
      go(next.href, replace);
      return;
    }
    var token = ++loadToken;
    save();
    fetch(next.href, { cache: "no-store" }).then(function (response) {
      if (!response.ok) throw new Error("preview load failed");
      return response.text();
    }).then(function (html) {
      if (token !== loadToken) return;
      var doc = new DOMParser().parseFromString(html, "text/html");
      document.title = doc.title || document.title;
      if (replace) history.replaceState({ odPreview: true }, "", next.href);
      else history.pushState({ odPreview: true }, "", next.href);
      applyDocument(doc);
      if (committeeRedirect()) return;
    }).catch(function () {
      go(next.href, replace);
    });
  }

  window.odPreviewGo = function (url, replace) {
    if (!url) return;
    if (!isPreviewUrl(url)) {
      go(url, replace);
      return;
    }
    softLoad(url, !!replace);
  };

  history.replaceState({ odPreview: true }, "", location.href);
  bindSidebar();
  restore();
  requestAnimationFrame(function () {
    restore();
    requestAnimationFrame(restore);
  });
  window.addEventListener("load", restore);

  document.addEventListener("pointerdown", function (event) {
    var target = event.target;
    if (target && target.closest && target.closest("[data-nav]")) save();
  }, true);

  document.addEventListener("click", function (event) {
    var target = event.target;
    if (!target || !target.closest) return;
    if (target.closest("[data-mvp-logout]")) {
      localStorage.removeItem("mvp-session");
      location.href = "office-login-preview.html";
      return;
    }
    if (target.closest("[data-nav]")) save();
    var branchesNav = target.closest("[data-nav='branches']");
    if (branchesNav) {
      event.preventDefault();
      event.stopImmediatePropagation();
      odPreviewGo("office-branches-preview.html?role=admin");
      return;
    }
    var staffNav = target.closest("[data-nav='staff']");
    if (staffNav) {
      event.preventDefault();
      event.stopImmediatePropagation();
      odPreviewGo("office-staff-preview.html?role=admin");
      return;
    }
    var link = target.closest("a[href]");
    if (!link) return;
    var href = link.getAttribute("href") || "";
    if (!isPreviewUrl(href)) return;
    event.preventDefault();
    odPreviewGo(href);
  }, true);

  window.addEventListener("popstate", function () {
    if (!isPreviewUrl(location.href)) return;
    softLoad(location.href, true);
  });

  window.addEventListener("pagehide", save);
  window.addEventListener("storage", function (e) {
    if (currentPage() === "office-dashboard-preview.html" && e.key && e.key.indexOf("mvp-") === 0) softLoad(location.href, true);
  });
  committeeRedirect();
})();
