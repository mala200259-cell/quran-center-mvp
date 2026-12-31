(function () {
  var session = window.odAppSession.requireTeacher();
  if (!session) return;
  var OFFICE_KEY = "mvp-teacher-attendance";
  var me = mvp.byId("users", session.userId) || { id: session.userId, name: session.name };
  var circle = mvp.circleOf(me);
  var centerRow = (circle && mvp.centerByName(circle.center)) || {};
  var slot = circle ? (mvp.slotOn(circle, mvp.today()) || (circle.schedule || [])[0]) : null;
  var CENTER = { name: centerRow.name || "", lat: Number(centerRow.lat) || 32.8872, lng: Number(centerRow.lng) || 13.1913, radius: Number(centerRow.radius) || 120 };
  var TEACHER = {
    teacherId: me.id,
    circleId: circle ? circle.id : "",
    circle: circle ? circle.name : "",
    center: circle ? circle.center : "",
    branch: "طرابلس",
    scheduleCode: circle ? "SCH-" + circle.id.toUpperCase() : ""
  };
  document.getElementById("hello-name").textContent = me.name;
  document.querySelector(".role-chip").textContent = me.gender === "أنثى" ? "معلمة" : "معلم";
  document.getElementById("day-chip").textContent = slot ? slot.day : mvp.dayName();
  if (circle && slot && !mvp.slotOn(circle, mvp.today())) document.getElementById("circle-kicker").textContent = "حلقتي";
  document.getElementById("circle-name").textContent = circle ? circle.name : "لا توجد حلقة";
  document.getElementById("circle-place").textContent = circle ? circle.center + " · " + circle.branch : "لم يربطك المكتب بحلقة بعد.";
  document.getElementById("circle-time").textContent = slot ? slot.start + " – " + slot.end : "—";
  document.getElementById("circle-shift").textContent = (circle && circle.shift) || "—";
  if (window.matchMedia("(max-width: 430px)").matches) document.querySelector(".action-card").appendChild(document.querySelector(".preview-loc"));

  var attendBtn = document.getElementById("attend-btn");
  var circleState = document.getElementById("circle-state");
  var actionLead = document.getElementById("action-lead");
  var actionError = document.getElementById("action-error");
  var locLine = document.getElementById("loc-line");
  var checkInTime = document.getElementById("check-in-time");
  var checkOutTime = document.getElementById("check-out-time");
  var toastEl = document.getElementById("toast");
  var sheet = document.getElementById("sheet");
  var alertBtn = document.getElementById("alert-btn");
  var reminderBtn = document.getElementById("reminder-btn");
  var reminderIndex = 0;
  var reminderSeed = [
    { id: "rm1", kind: "حديث شريف", shortText: "خيركم من تعلم القرآن وعلمه.", fullText: "عن عثمان بن عفان رضي الله عنه قال: قال رسول الله ﷺ: «خيركم من تعلم القرآن وعلمه». رواه البخاري.", branch: "عام", status: "نشط" },
    { id: "rm2", kind: "حديث شريف", shortText: "بلغوا عني ولو آية.", fullText: "عن عبد الله بن عمرو رضي الله عنهما أن النبي ﷺ قال: «بلغوا عني ولو آية». رواه البخاري.", branch: "عام", status: "نشط" },
    { id: "rm3", kind: "حديث شريف", shortText: "إنما الأعمال بالنيات.", fullText: "عن عمر بن الخطاب رضي الله عنه قال: سمعت رسول الله ﷺ يقول: «إنما الأعمال بالنيات، وإنما لكل امرئ ما نوى». متفق عليه.", branch: "عام", status: "نشط" },
    { id: "rm4", kind: "موعظة", shortText: "اجعل حلقتك مجلس قرآن، وابدأ يومك بنية التعليم.", fullText: "اجعل حلقتك مجلس قرآن، وابدأ يومك بنية التعليم والصبر على الطالب. الكلمة الطيبة تعين على الحفظ، والرفق يفتح القلب.", branch: "عام", status: "نشط" }
  ];
  var reminders = [];
  var currentAnnounce = null;

  function pad(n) { return n < 10 ? "0" + n : String(n); }
  function now() { return new Date(); }
  function nowLabel() {
    var d = now();
    return pad(d.getHours()) + ":" + pad(d.getMinutes());
  }
  function todayKey() {
    var d = now();
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }
  function readJson(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key) || "null") || fallback; }
    catch (e) { return fallback; }
  }
  function emptyState() {
    return { date: todayKey(), checkIn: "", checkOut: "", lat: "", lng: "", within: "" };
  }
  function readState() {
    var id = "app-" + TEACHER.teacherId + "-" + todayKey();
    var row = readJson(OFFICE_KEY, []).filter(function (r) { return r.id === id; })[0];
    return row ? Object.assign({}, row) : emptyState();
  }
  function saveState() {}
  function toast(text) {
    toastEl.hidden = false;
    toastEl.textContent = text;
    clearTimeout(toast.timer);
    toast.timer = setTimeout(function () { toastEl.hidden = true; }, 2400);
  }
  function loadOfficeTexts() {
    var storedReminders = readJson("mvp-app-reminders", null);
    var source = storedReminders && storedReminders.length ? storedReminders : reminderSeed;
    reminders = source.filter(function (row) {
      return row.status !== "موقوف" && (row.branch === "عام" || row.branch === TEACHER.branch);
    });
    if (reminderIndex >= reminders.length) reminderIndex = 0;
    var storedAnnounce = readJson("mvp-app-announcements", []);
    currentAnnounce = null;
    if (Array.isArray(storedAnnounce)) {
      storedAnnounce.forEach(function (row) {
        if (!currentAnnounce && row.status === "نشط" && (row.branch === "عام" || row.branch === TEACHER.branch)) currentAnnounce = row;
      });
    }
  }
  function renderBanner() {
    loadOfficeTexts();
    var hasAnnounce = !!currentAnnounce;
    alertBtn.hidden = !hasAnnounce;
    reminderBtn.hidden = hasAnnounce || !reminders.length;
    if (hasAnnounce) {
      document.getElementById("alert-title").textContent = currentAnnounce.title || "إعلان من المكتب";
      document.getElementById("alert-body").textContent = currentAnnounce.body || "";
    } else if (reminders.length) {
      var item = reminders[reminderIndex];
      document.getElementById("reminder-kind").textContent = item.kind;
      document.getElementById("reminder-text").textContent = item.shortText;
    }
  }
  function openSheet(kind) {
    var nextBtn = document.getElementById("sheet-next");
    if (kind === "announce" && currentAnnounce) {
      document.getElementById("sheet-title").textContent = currentAnnounce.title || "إعلان من المكتب";
      document.getElementById("sheet-body").textContent = currentAnnounce.body || "";
      nextBtn.hidden = true;
    } else if (reminders.length) {
      var item = reminders[reminderIndex];
      document.getElementById("sheet-title").textContent = item.kind;
      document.getElementById("sheet-body").textContent = item.fullText;
      nextBtn.hidden = reminders.length < 2;
    }
    sheet.hidden = false;
  }
  function previewMode() {
    var picked = document.querySelector('input[name="preview-loc"]:checked');
    return picked ? picked.value : "inside";
  }
  function toRad(value) { return value * Math.PI / 180; }
  function distanceMeters(lat1, lng1, lat2, lng2) {
    var earth = 6371000;
    var dLat = toRad(lat2 - lat1);
    var dLng = toRad(lng2 - lng1);
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * earth * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }
  function pointForMode(mode) {
    if (mode === "inside") return { lat: CENTER.lat, lng: CENTER.lng };
    if (mode === "outside") return { lat: CENTER.lat + CENTER.radius / 50000 + 0.005, lng: CENTER.lng };
    return null;
  }
  function writeOfficeRecord(state) {
    var rows = readJson(OFFICE_KEY, []);
    if (!Array.isArray(rows)) rows = [];
    var id = "app-" + TEACHER.teacherId + "-" + state.date;
    var record = {
      id: id,
      code: "ATT-APP-" + TEACHER.teacherId.toUpperCase() + "-" + state.date.slice(5),
      scheduleCode: TEACHER.scheduleCode,
      teacherId: TEACHER.teacherId,
      circleId: TEACHER.circleId,
      circle: TEACHER.circle,
      center: TEACHER.center,
      branch: TEACHER.branch,
      date: state.date,
      checkIn: state.checkIn,
      checkOut: state.checkOut,
      lat: state.lat,
      lng: state.lng,
      within: state.within,
      manual: "لا",
      status: "حاضر"
    };
    var index = -1;
    rows.forEach(function (row, i) { if (row.id === id) index = i; });
    if (index === -1) rows.push(record);
    else rows[index] = record;
    localStorage.setItem(OFFICE_KEY, JSON.stringify(rows));
  }
  function setError(text) {
    actionError.hidden = !text;
    actionError.textContent = text || "";
  }
  function attendanceMode() {
    var users = readJson("mvp-users", null);
    var row = users && users.length ? users.filter(function (item) { return item.id === TEACHER.teacherId; })[0] : null;
    return row && row.attendance === "تقليدي" ? "تقليدي" : "رقمي";
  }
  function circleCount() {
    var stored = readJson("mvp-circles", null);
    if (stored && stored.length) {
      var row = stored.filter(function (item) { return item.id === TEACHER.circleId; })[0];
      if (row && row.memorizers != null) return row.memorizers;
    }
    return 0;
  }
  function render() {
    var state = readState();
    var previewLoc = document.querySelector(".preview-loc");
    document.getElementById("clock").textContent = nowLabel();
    document.getElementById("student-count").textContent = String(circleCount());
    checkInTime.textContent = state.checkIn || "—";
    checkOutTime.textContent = state.checkOut || "—";
    setError("");

    if (!circle) {
      if (previewLoc) previewLoc.hidden = true;
      circleState.textContent = "—";
      actionLead.textContent = "تسجيل الحضور يتاح بعد ربطك بحلقة من المكتب.";
      locLine.textContent = "";
      attendBtn.hidden = true;
      return;
    }
    if (attendanceMode() === "تقليدي") {
      if (previewLoc) previewLoc.hidden = true;
      circleState.textContent = "حضور تقليدي";
      checkInTime.textContent = "—";
      checkOutTime.textContent = "—";
      actionLead.textContent = "حضور هذا المعلم تقليدي. النظام لا يسجّل الحضور ولا يحاسب عليه.";
      locLine.textContent = "التعامل مع الحضور يتم بالطريقة التقليدية خارج التطبيق.";
      attendBtn.hidden = true;
      attendBtn.disabled = true;
      return;
    }
    if (previewLoc) previewLoc.hidden = false;
    attendBtn.hidden = false;

    if (state.checkIn && !state.checkOut) {
      circleState.textContent = "نشطة الآن";
      actionLead.textContent = "تم تسجيل الحضور. عند المغادرة سجّل الانصراف.";
      locLine.textContent = "الموقع داخل نطاق " + CENTER.name + ".";
      attendBtn.disabled = false;
      attendBtn.textContent = "انصراف";
      attendBtn.classList.add("is-out");
    } else if (state.checkIn && state.checkOut) {
      circleState.textContent = "انتهت اليوم";
      actionLead.textContent = "تم تسجيل الحضور والانصراف لهذا اليوم.";
      locLine.textContent = "السجل وصل إلى كشف الحضور في المكتب.";
      attendBtn.disabled = true;
      attendBtn.textContent = "تم الانصراف";
      attendBtn.classList.remove("is-out");
    } else {
      circleState.textContent = "غير نشطة";
      actionLead.textContent = "عند وصولك للمركز سجّل الحضور. الحلقة تصير نشطة للمشرف.";
      locLine.textContent = "الحضور يُسجَّل فقط داخل نطاق " + CENTER.name + ".";
      attendBtn.disabled = false;
      attendBtn.textContent = "حضور";
      attendBtn.classList.remove("is-out");
    }
  }
  function finishCheckIn(lat, lng) {
    var meters = distanceMeters(lat, lng, CENTER.lat, CENTER.lng);
    if (meters > CENTER.radius) {
      setError("أنت خارج نطاق المركز. لا يمكن تسجيل الحضور.");
      locLine.textContent = "المسافة عن " + CENTER.name + " أكبر من النطاق المسموح.";
      return;
    }
    var state = readState();
    state.checkIn = nowLabel();
    state.checkOut = "";
    state.lat = lat.toFixed(8);
    state.lng = lng.toFixed(8);
    state.within = "نعم";
    saveState(state);
    writeOfficeRecord(state);
    toast("تم تسجيل الحضور. الحلقة نشطة الآن.");
    render();
  }
  function requestDeviceLocation(done) {
    if (!navigator.geolocation) {
      setError("الموقع غير متاح على هذا الجهاز.");
      return;
    }
    locLine.textContent = "جاري قراءة موقع الجهاز...";
    navigator.geolocation.getCurrentPosition(function (pos) {
      done(pos.coords.latitude, pos.coords.longitude);
    }, function () {
      setError("تعذر قراءة الموقع. اسمح للتطبيق باستخدام الموقع ثم أعد المحاولة.");
      locLine.textContent = "الحضور يحتاج موقع المركز.";
    }, { enableHighAccuracy: true, timeout: 8000, maximumAge: 0 });
  }
  function checkIn() {
    var mode = previewMode();
    var point = pointForMode(mode);
    if (point) {
      finishCheckIn(point.lat, point.lng);
      return;
    }
    requestDeviceLocation(finishCheckIn);
  }
  function checkOut() {
    var state = readState();
    if (!state.checkIn || state.checkOut) return;
    state.checkOut = nowLabel();
    saveState(state);
    writeOfficeRecord(state);
    toast("تم تسجيل الانصراف.");
    render();
  }

  attendBtn.addEventListener("click", function () {
    if (attendanceMode() === "تقليدي") return;
    var state = readState();
    if (!state.checkIn) checkIn();
    else if (!state.checkOut) checkOut();
  });

  document.querySelectorAll('input[name="preview-loc"]').forEach(function (input) {
    input.addEventListener("change", function () {
      setError("");
      if (!readState().checkIn) {
        locLine.textContent = previewMode() === "outside"
          ? "موقع المعاينة خارج نطاق " + CENTER.name + "."
          : "الحضور يُسجَّل فقط داخل نطاق " + CENTER.name + ".";
      }
    });
  });

  document.querySelectorAll(".tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      var name = tab.getAttribute("data-tab");
      if (name === "home") {
        document.querySelector(".main").scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      if (name === "requests") {
        location.href = "requests.html";
        return;
      }
      if (name === "circle") {
        location.href = "circle.html";
        return;
      }
      location.href = "account.html";
    });
  });

  alertBtn.addEventListener("click", function () {
    openSheet("announce");
  });
  reminderBtn.addEventListener("click", function () {
    openSheet("reminder");
  });
  document.getElementById("sheet-next").addEventListener("click", function () {
    if (!reminders.length) return;
    reminderIndex = (reminderIndex + 1) % reminders.length;
    renderBanner();
    openSheet("reminder");
  });
  document.getElementById("sheet-close").addEventListener("click", function () {
    sheet.hidden = true;
  });
  sheet.addEventListener("click", function (event) {
    if (event.target === sheet) sheet.hidden = true;
  });

  renderBanner();
  render();
  setInterval(function () {
    document.getElementById("clock").textContent = nowLabel();
  }, 30000);
})();
