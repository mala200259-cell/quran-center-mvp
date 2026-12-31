(function () {
  var KEY = "mvp-app-session";
  function read() {
    try { return JSON.parse(localStorage.getItem(KEY) || "null"); }
    catch (e) { return null; }
  }
  function isField(role) {
    return role === "supervisor" || role === "inspector";
  }
  function homeFor(role) {
    return isField(role) ? "supervisor.html" : "index.html";
  }
  var PASS_KEY = "mvp-app-passwords";
  var SEED_IDS = {
    u2: "119800000102",
    u3: "119800000103",
    u4: "119800000104",
    u5: "119800000105",
    u6: "119800000106",
    u7: "119800000107",
    u8: "119800000108",
    u9: "119800000109",
    u10: "119800000110",
    u11: "119800000111",
    u13: "119800000202",
    u17: "119800000302",
    u21: "119800000402"
  };
  function readJson(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key) || "null") || fallback; }
    catch (e) { return fallback; }
  }
  function readPasswords() {
    return readJson(PASS_KEY, {});
  }
  function digits(value) {
    return String(value || "").replace(/\D/g, "");
  }
  function roleOf(row) {
    if (!row) return "";
    if (row.roleKey === "Teacher" || row.role === "معلم") return "teacher";
    if ((row.roleKey || "").indexOf("Supervisor") === 0 || row.role === "مشرف") return "supervisor";
    return "";
  }
  function overlayPhone(row) {
    if (!row) return row;
    if (row.id === "u2") {
      var teacherProfile = readJson("mvp-app-teacher-profile", null);
      if (teacherProfile && teacherProfile.phone) row.phone = teacherProfile.phone;
    }
    var fieldProfile = readJson("mvp-app-field-profile-" + row.id, null);
    if (fieldProfile && fieldProfile.phone) row.phone = fieldProfile.phone;
    return row;
  }
  function fieldUsers() {
    var map = {};
    var users = readJson("mvp-users", []);
    var created = readJson("mvp-created-users", []);
    (Array.isArray(users) ? users : []).concat(Array.isArray(created) ? created : []).forEach(function (row) {
      if (!roleOf(row)) return;
      map[row.id] = overlayPhone(Object.assign({}, map[row.id] || {}, row));
    });
    return Object.keys(map).map(function (id) { return map[id]; });
  }
  function userById(userId) {
    return fieldUsers().filter(function (row) { return row.id === userId; })[0] || null;
  }
  function nationalIdFor(userId) {
    var row = userById(userId);
    return (row && row.nationalId) || SEED_IDS[userId] || "";
  }
  window.odAppSession = {
    key: KEY,
    read: read,
    save: function (session) { localStorage.setItem(KEY, JSON.stringify(session)); },
    clear: function () { localStorage.removeItem(KEY); },
    homeFor: homeFor,
    digits: digits,
    fieldUsers: fieldUsers,
    roleOf: roleOf,
    nationalIdFor: nationalIdFor,
    passwordFor: function (userId) {
      var map = readPasswords();
      if (map[userId] && map[userId] !== "preview") return map[userId];
      return nationalIdFor(userId);
    },
    savePassword: function (userId, password) {
      var map = readPasswords();
      map[userId] = password;
      localStorage.setItem(PASS_KEY, JSON.stringify(map));
    },
    resetPassword: function (userId) {
      var map = readPasswords();
      delete map[userId];
      localStorage.setItem(PASS_KEY, JSON.stringify(map));
    },
    requireTeacher: function () {
      var session = read();
      if (!session) {
        location.replace("login.html");
        return null;
      }
      if (isField(session.role)) {
        location.replace("supervisor.html");
        return null;
      }
      if (session.role !== "teacher") {
        location.replace("login.html");
        return null;
      }
      return session;
    },
    requireSupervisor: function () {
      return this.requireField();
    },
    requireField: function () {
      var session = read();
      if (!session) {
        location.replace("login.html");
        return null;
      }
      if (session.role === "teacher") {
        location.replace("index.html");
        return null;
      }
      if (!isField(session.role)) {
        location.replace("login.html");
        return null;
      }
      return session;
    }
  };
})();
