(function () {
  if (window.mvp) return;
  var PREFIX = "mvp-";
  var SEED = {
 "users": [
  {
   "id": "u1",
   "code": "USR-TIP-01",
   "name": "سارة الفيتوري",
   "nationalId": "119800000101",
   "phone": "0910000100",
   "email": "s.fitouri@example.local",
   "role": "مدير المكتب",
   "roleKey": "Branch_Manager",
   "gender": "أنثى",
   "branch": "طرابلس",
   "attendance": "",
   "status": "نشط",
   "work": ""
  },
  {
   "id": "u2",
   "code": "USR-TIP-02",
   "name": "محمد الفيتوري",
   "nationalId": "119800000102",
   "phone": "0910000101",
   "email": "m.fitouri@example.local",
   "role": "معلم",
   "roleKey": "Teacher",
   "gender": "ذكر",
   "branch": "طرابلس",
   "attendance": "رقمي",
   "teacherClass": "مصنف",
   "status": "نشط",
   "work": "حلقة الفجر — مركز النور",
   "circleId": "h1"
  },
  {
   "id": "u3",
   "code": "USR-TIP-03",
   "name": "فاطمة علي",
   "nationalId": "119800000103",
   "phone": "0910000102",
   "email": "f.ali@example.local",
   "role": "معلم",
   "roleKey": "Teacher",
   "gender": "أنثى",
   "branch": "طرابلس",
   "attendance": "رقمي",
   "teacherClass": "مكافأة",
   "status": "نشط",
   "work": "حلقة النور — مركز اليقين",
   "circleId": "h5"
  },
  {
   "id": "u4",
   "code": "USR-TIP-04",
   "name": "يوسف حسن",
   "nationalId": "119800000104",
   "phone": "0910000103",
   "email": "y.hassan@example.local",
   "role": "معلم",
   "roleKey": "Teacher",
   "gender": "ذكر",
   "branch": "طرابلس",
   "attendance": "رقمي",
   "teacherClass": "مصنف",
   "status": "نشط",
   "work": "حلقة الفتح — مركز الفتح",
   "circleId": "h8"
  },
  {
   "id": "u5",
   "code": "USR-TIP-05",
   "name": "هدى المبروك",
   "nationalId": "119800000105",
   "phone": "0910000104",
   "email": "h.mabrouk@example.local",
   "role": "معلم",
   "roleKey": "Teacher",
   "gender": "أنثى",
   "branch": "طرابلس",
   "attendance": "رقمي",
   "teacherClass": "مكافأة",
   "status": "نشط",
   "work": "حلقة اليقين — مركز اليقين",
   "circleId": "h6"
  },
  {
   "id": "u6",
   "code": "USR-TIP-06",
   "name": "سالم الورفلي",
   "nationalId": "119800000106",
   "phone": "0910000105",
   "email": "s.warfalli@example.local",
   "role": "معلم",
   "roleKey": "Teacher",
   "gender": "ذكر",
   "branch": "طرابلس",
   "attendance": "رقمي",
   "teacherClass": "مصنف",
   "status": "نشط",
   "work": "حلقة العصر — مركز النور",
   "circleId": "h2"
  },
  {
   "id": "u7",
   "code": "USR-TIP-07",
   "name": "أحمد سالم",
   "nationalId": "119800000107",
   "phone": "0910000111",
   "email": "a.salem@example.local",
   "role": "مشرف",
   "roleKey": "Supervisor_Male",
   "gender": "ذكر",
   "branch": "طرابلس",
   "attendance": "",
   "status": "نشط",
   "work": "مركز النور — إشراف الذكور"
  },
  {
   "id": "u8",
   "code": "USR-TIP-08",
   "name": "مريم علي",
   "nationalId": "119800000108",
   "phone": "0910000112",
   "email": "m.ali@example.local",
   "role": "مشرف",
   "roleKey": "Supervisor_Female",
   "gender": "أنثى",
   "branch": "طرابلس",
   "attendance": "",
   "status": "نشط",
   "work": "مركز اليقين — إشراف الإناث"
  },
  {
   "id": "u11",
   "code": "USR-TIP-11",
   "name": "عمر الساعدي",
   "nationalId": "119800000111",
   "phone": "0910000131",
   "email": "o.saadi@example.local",
   "role": "معلم",
   "roleKey": "Teacher",
   "gender": "ذكر",
   "branch": "طرابلس",
   "attendance": "رقمي",
   "teacherClass": "مصنف",
   "status": "موقوف",
   "work": "لا توجد حلقة مرتبطة"
  }
 ],
 "centers": [
  {
   "id": "c1",
   "code": "CTR-TIP-01",
   "name": "مركز النور",
   "branch": "طرابلس",
   "region": "الأندلس",
   "address": "حي الأندلس، طرابلس",
   "lat": "32.88720000",
   "lng": "13.19130000",
   "radius": "120",
   "status": "نشط",
   "circles": 4,
   "teachers": 2,
   "memorizers": 46,
   "khatmeen": 0,
   "supervisors": [
    "أحمد سالم — إشراف الذكور"
   ],
   "inspectors": [],
   "circleRows": [
    {
     "name": "حلقة الفجر",
     "gender": "ذكور",
     "shift": "صباحي",
     "capacity": "18",
     "teacher": "محمد الفيتوري",
     "status": "نشط"
    },
    {
     "name": "حلقة العصر",
     "gender": "ذكور",
     "shift": "مسائي",
     "capacity": "16",
     "teacher": "سالم الورفلي",
     "status": "نشط"
    },
    {
     "name": "حلقة النور",
     "gender": "إناث",
     "shift": "مسائي",
     "capacity": "15",
     "teacher": "—",
     "status": "نشط"
    },
    {
     "name": "حلقة المغرب",
     "gender": "ذكور",
     "shift": "مسائي",
     "capacity": "14",
     "teacher": "—",
     "status": "نشط"
    }
   ]
  },
  {
   "id": "c2",
   "code": "CTR-TIP-02",
   "name": "مركز اليقين",
   "branch": "طرابلس",
   "region": "سوق الجمعة",
   "address": "سوق الجمعة، طرابلس",
   "lat": "32.87610000",
   "lng": "13.22480000",
   "radius": "100",
   "status": "نشط",
   "circles": 3,
   "teachers": 2,
   "memorizers": 31,
   "khatmeen": 0,
   "supervisors": [
    "مريم علي — إشراف الإناث"
   ],
   "inspectors": [],
   "circleRows": [
    {
     "name": "حلقة النور",
     "gender": "إناث",
     "shift": "صباحي",
     "capacity": "16",
     "teacher": "فاطمة علي",
     "status": "نشط"
    },
    {
     "name": "حلقة اليقين",
     "gender": "إناث",
     "shift": "مسائي",
     "capacity": "14",
     "teacher": "هدى المبروك",
     "status": "نشط"
    },
    {
     "name": "حلقة الضحى",
     "gender": "إناث",
     "shift": "صباحي",
     "capacity": "12",
     "teacher": "—",
     "status": "نشط"
    }
   ]
  },
  {
   "id": "c3",
   "code": "CTR-TIP-03",
   "name": "مركز الفتح",
   "branch": "طرابلس",
   "region": "تاجوراء",
   "address": "تاجوراء، طرابلس",
   "lat": "32.88150000",
   "lng": "13.35020000",
   "radius": "150",
   "status": "نشط",
   "circles": 3,
   "teachers": 1,
   "memorizers": 22,
   "khatmeen": 0,
   "supervisors": [],
   "inspectors": [],
   "circleRows": [
    {
     "name": "حلقة الفتح",
     "gender": "ذكور",
     "shift": "مسائي",
     "capacity": "20",
     "teacher": "يوسف حسن",
     "status": "نشط"
    },
    {
     "name": "حلقة العصر",
     "gender": "ذكور",
     "shift": "مسائي",
     "capacity": "16",
     "teacher": "—",
     "status": "نشط"
    },
    {
     "name": "حلقة الفجر",
     "gender": "ذكور",
     "shift": "صباحي",
     "capacity": "12",
     "teacher": "—",
     "status": "موقوف"
    }
   ]
  },
  {
   "id": "c7",
   "code": "CTR-TIP-04",
   "name": "مركز تاجوراء",
   "branch": "طرابلس",
   "region": "تاجوراء",
   "address": "تاجوراء، طرابلس",
   "lat": "32.88300000",
   "lng": "13.34800000",
   "radius": "120",
   "status": "نشط",
   "circles": 0,
   "teachers": 0,
   "memorizers": 0,
   "khatmeen": 0,
   "supervisors": [],
   "inspectors": [],
   "circleRows": []
  }
 ],
 "circles": [
  {
   "id": "h1",
   "code": "CIR-01",
   "name": "حلقة الفجر",
   "center": "مركز النور",
   "branch": "طرابلس",
   "gender": "ذكور",
   "shift": "صباحي",
   "capacity": "18",
   "teacher": "محمد الفيتوري",
   "status": "نشط",
   "memorizers": 16,
   "khatmeen": 0,
   "schedule": [
    {
     "day": "السبت",
     "start": "08:00",
     "end": "11:00"
    },
    {
     "day": "الأحد",
     "start": "08:00",
     "end": "11:00"
    },
    {
     "day": "الإثنين",
     "start": "08:00",
     "end": "11:00"
    },
    {
     "day": "الثلاثاء",
     "start": "08:00",
     "end": "11:00"
    },
    {
     "day": "الأربعاء",
     "start": "08:00",
     "end": "11:00"
    }
   ]
  },
  {
   "id": "h2",
   "code": "CIR-02",
   "name": "حلقة العصر",
   "center": "مركز النور",
   "branch": "طرابلس",
   "gender": "ذكور",
   "shift": "مسائي",
   "capacity": "16",
   "teacher": "سالم الورفلي",
   "status": "نشط",
   "memorizers": 14,
   "khatmeen": 0,
   "schedule": [
    {
     "day": "السبت",
     "start": "16:00",
     "end": "19:00"
    },
    {
     "day": "الأحد",
     "start": "16:00",
     "end": "19:00"
    },
    {
     "day": "الإثنين",
     "start": "16:00",
     "end": "19:00"
    },
    {
     "day": "الثلاثاء",
     "start": "16:00",
     "end": "19:00"
    },
    {
     "day": "الخميس",
     "start": "16:00",
     "end": "19:00"
    }
   ]
  },
  {
   "id": "h3",
   "code": "CIR-03",
   "name": "حلقة النور",
   "center": "مركز النور",
   "branch": "طرابلس",
   "gender": "إناث",
   "shift": "مسائي",
   "capacity": "15",
   "teacher": "",
   "status": "نشط",
   "memorizers": 9,
   "khatmeen": 0,
   "schedule": []
  },
  {
   "id": "h4",
   "code": "CIR-04",
   "name": "حلقة المغرب",
   "center": "مركز النور",
   "branch": "طرابلس",
   "gender": "ذكور",
   "shift": "مسائي",
   "capacity": "14",
   "teacher": "",
   "status": "نشط",
   "memorizers": 7,
   "khatmeen": 0,
   "schedule": []
  },
  {
   "id": "h5",
   "code": "CIR-05",
   "name": "حلقة النور",
   "center": "مركز اليقين",
   "branch": "طرابلس",
   "gender": "إناث",
   "shift": "صباحي",
   "capacity": "16",
   "teacher": "فاطمة علي",
   "status": "نشط",
   "memorizers": 13,
   "khatmeen": 0,
   "schedule": [
    {
     "day": "السبت",
     "start": "09:00",
     "end": "11:00"
    },
    {
     "day": "الإثنين",
     "start": "09:00",
     "end": "11:00"
    },
    {
     "day": "الأربعاء",
     "start": "09:00",
     "end": "11:00"
    }
   ]
  },
  {
   "id": "h6",
   "code": "CIR-06",
   "name": "حلقة اليقين",
   "center": "مركز اليقين",
   "branch": "طرابلس",
   "gender": "إناث",
   "shift": "مسائي",
   "capacity": "14",
   "teacher": "هدى المبروك",
   "status": "نشط",
   "memorizers": 11,
   "khatmeen": 0,
   "schedule": [
    {
     "day": "الأحد",
     "start": "16:00",
     "end": "18:00"
    },
    {
     "day": "الإثنين",
     "start": "16:00",
     "end": "18:00"
    },
    {
     "day": "الثلاثاء",
     "start": "16:00",
     "end": "18:00"
    },
    {
     "day": "الخميس",
     "start": "16:00",
     "end": "18:00"
    }
   ]
  },
  {
   "id": "h7",
   "code": "CIR-07",
   "name": "حلقة الضحى",
   "center": "مركز اليقين",
   "branch": "طرابلس",
   "gender": "إناث",
   "shift": "صباحي",
   "capacity": "12",
   "teacher": "",
   "status": "نشط",
   "memorizers": 7,
   "khatmeen": 0,
   "schedule": []
  },
  {
   "id": "h8",
   "code": "CIR-08",
   "name": "حلقة الفتح",
   "center": "مركز الفتح",
   "branch": "طرابلس",
   "gender": "ذكور",
   "shift": "مسائي",
   "capacity": "20",
   "teacher": "يوسف حسن",
   "status": "نشط",
   "memorizers": 15,
   "khatmeen": 0,
   "schedule": [
    {
     "day": "الأحد",
     "start": "16:00",
     "end": "19:00"
    },
    {
     "day": "الإثنين",
     "start": "16:00",
     "end": "19:00"
    },
    {
     "day": "الثلاثاء",
     "start": "16:00",
     "end": "19:00"
    },
    {
     "day": "الأربعاء",
     "start": "16:00",
     "end": "19:00"
    },
    {
     "day": "الخميس",
     "start": "16:00",
     "end": "19:00"
    }
   ]
  },
  {
   "id": "h9",
   "code": "CIR-09",
   "name": "حلقة العصر",
   "center": "مركز الفتح",
   "branch": "طرابلس",
   "gender": "ذكور",
   "shift": "مسائي",
   "capacity": "16",
   "teacher": "",
   "status": "نشط",
   "memorizers": 5,
   "khatmeen": 0,
   "schedule": []
  },
  {
   "id": "h10",
   "code": "CIR-10",
   "name": "حلقة الفجر",
   "center": "مركز الفتح",
   "branch": "طرابلس",
   "gender": "ذكور",
   "shift": "صباحي",
   "capacity": "12",
   "teacher": "",
   "status": "موقوف",
   "memorizers": 2,
   "khatmeen": 0,
   "schedule": []
  }
 ],
 "supervisor-assignments": [
  {
   "code": "CSA-TIP-01",
   "centerId": "c1",
   "supervisorId": "u7",
   "gender": "Male",
   "assignedDate": "2024-01-10",
   "primary": "نعم",
   "status": "نشط",
   "notes": "إشراف الذكور في مركز النور."
  },
  {
   "code": "CSA-TIP-02",
   "centerId": "c2",
   "supervisorId": "u8",
   "gender": "Female",
   "assignedDate": "2024-02-04",
   "primary": "نعم",
   "status": "نشط",
   "notes": "إشراف الإناث في مركز اليقين."
  },
  {
   "code": "CSA-TIP-03",
   "centerId": "c3",
   "supervisorId": "u7",
   "gender": "Male",
   "assignedDate": "2025-03-01",
   "primary": "لا",
   "status": "نشط",
   "notes": "إشراف الذكور في مركز الفتح."
  }
 ],
 "requests": [
  {
   "id": "r1",
   "code": "REQ-TIP-01",
   "type": "إجازة",
   "teacherId": "u2",
   "center": "مركز النور",
   "circle": "حلقة الفجر",
   "branch": "طرابلس",
   "start": 3,
   "end": 6,
   "description": "ظرف عائلي. يحتاج تغطية الحلقة خلال مدة الغياب.",
   "status": "معلق",
   "reviewedBy": "",
   "reviewedAt": "",
   "reviewNotes": "",
   "createdAt": 0
  },
  {
   "id": "r4",
   "code": "REQ-TIP-02",
   "type": "إجازة",
   "teacherId": "u5",
   "center": "مركز اليقين",
   "circle": "حلقة اليقين",
   "branch": "طرابلس",
   "start": 5,
   "end": 7,
   "description": "سفر لثلاثة أيام.",
   "status": "معلق",
   "reviewedBy": "",
   "reviewedAt": "",
   "reviewNotes": "",
   "createdAt": -2
  },
  {
   "id": "r8",
   "code": "REQ-TIP-03",
   "type": "إجازة",
   "teacherId": "u6",
   "center": "مركز النور",
   "circle": "حلقة العصر",
   "branch": "طرابلس",
   "start": -12,
   "end": -11,
   "description": "ظرف صحي.",
   "status": "مرفوض",
   "reviewedBy": "سارة الفيتوري",
   "reviewedAt": -14,
   "reviewNotes": "لا يوجد بديل لتغطية الحلقة في هذين اليومين.",
   "createdAt": -15
  },
  {
   "id": "r10",
   "code": "REQ-TIP-04",
   "type": "إجازة",
   "teacherId": "u4",
   "center": "مركز الفتح",
   "circle": "حلقة الفتح",
   "branch": "طرابلس",
   "start": -9,
   "end": -7,
   "description": "ظرف عائلي.",
   "status": "معتمد",
   "reviewedBy": "سارة الفيتوري",
   "reviewedAt": -12,
   "reviewNotes": "تم ترتيب تغطية الحلقة.",
   "createdAt": -13
  }
 ],
 "visits": [
  {
   "id": "vs1",
   "code": "VIS-TIP-03",
   "personId": "u7",
   "kind": "إشرافية",
   "branch": "طرابلس",
   "center": "مركز النور",
   "circle": "حلقة الفجر",
   "date": -1,
   "start": "09:10",
   "end": "10:05",
   "inspected": "16",
   "notes": "الحلقة بدأت في موعدها.",
   "status": "مسجّلة",
   "receivedBy": "",
   "receivedAt": "",
   "receiptNotes": "",
   "review": {
    "compliance": "ملتزم",
    "disciplinary": "منضبط",
    "commitment": "الحضور منتظم هذا الصباح.",
    "action": "لا يوجد إجراء مطلوب.",
    "notes": "المراجعة سُجّلت مع الزيارة."
   }
  },
  {
   "id": "vs3",
   "code": "VIS-TIP-02",
   "personId": "u8",
   "kind": "إشرافية",
   "branch": "طرابلس",
   "center": "مركز اليقين",
   "circle": "حلقة النور",
   "date": -8,
   "start": "08:15",
   "end": "09:00",
   "inspected": "13",
   "notes": "تأخر بدء الحلقة.",
   "status": "مستلمة",
   "receivedBy": "سارة الفيتوري",
   "receivedAt": "2026-12-16 11:40",
   "receiptNotes": "أُحيلت الملاحظة للمتابعة.",
   "review": {
    "compliance": "يحتاج متابعة",
    "disciplinary": "منضبط",
    "commitment": "تأخر بدء الحلقة مرتين.",
    "action": "متابعة الجدول مع المكتب.",
    "notes": "الملاحظة أُرسلت إلى مكتب الفرع."
   }
  },
  {
   "id": "vs5",
   "code": "VIS-TIP-01",
   "personId": "u7",
   "kind": "إشرافية",
   "branch": "طرابلس",
   "center": "مركز النور",
   "circle": "حلقة الفجر",
   "date": -6,
   "start": "08:05",
   "end": "09:00",
   "inspected": "15",
   "notes": "الزيارة مكتملة.",
   "status": "مستلمة",
   "receivedBy": "سارة الفيتوري",
   "receivedAt": "2026-12-18 12:10",
   "receiptNotes": "",
   "review": {
    "compliance": "ملتزم",
    "disciplinary": "منضبط",
    "commitment": "الحضور منتظم خلال الأسبوع.",
    "action": "لا يوجد إجراء مطلوب.",
    "notes": "المراجعة تمت بعد الزيارة الإشرافية."
   }
  },
  {
   "id": "vs11",
   "code": "VIS-TIP-04",
   "personId": "u8",
   "kind": "إشرافية",
   "branch": "طرابلس",
   "center": "مركز اليقين",
   "circle": "حلقة اليقين",
   "date": -4,
   "start": "16:10",
   "end": "17:00",
   "inspected": "9",
   "notes": "الحلقة تحتاج متابعة.",
   "status": "مسجّلة",
   "receivedBy": "",
   "receivedAt": "",
   "receiptNotes": "",
   "review": {
    "compliance": "يحتاج متابعة",
    "disciplinary": "منضبط",
    "commitment": "الحضور غير مكتمل.",
    "action": "متابعة المعلم مع المكتب.",
    "notes": "المراجعة سُجّلت مع الزيارة."
   }
  }
 ],
 "evaluations": [
  {
   "id": "ev-c1-s",
   "branch": "طرابلس",
   "center": "مركز النور",
   "circle": "",
   "scope": "مركز",
   "evaluator": "مشرف",
   "date": -6,
   "items": [
    {
     "id": "cr1",
     "score": 18
    },
    {
     "id": "cr2",
     "score": 9
    },
    {
     "id": "cr3",
     "score": 17
    }
   ]
  },
  {
   "id": "ev-h1-s",
   "branch": "طرابلس",
   "center": "مركز النور",
   "circle": "حلقة الفجر",
   "scope": "حلقة",
   "evaluator": "مشرف",
   "date": -6,
   "items": [
    {
     "id": "cr4",
     "score": 9
    },
    {
     "id": "cr5",
     "score": 18
    },
    {
     "id": "cr6",
     "score": 10
    }
   ]
  },
  {
   "id": "ev-h2-s",
   "branch": "طرابلس",
   "center": "مركز النور",
   "circle": "حلقة العصر",
   "scope": "حلقة",
   "evaluator": "مشرف",
   "date": -7,
   "items": [
    {
     "id": "cr4",
     "score": 8
    },
    {
     "id": "cr5",
     "score": 15
    },
    {
     "id": "cr6",
     "score": 8
    }
   ]
  },
  {
   "id": "ev-h3-s",
   "branch": "طرابلس",
   "center": "مركز النور",
   "circle": "حلقة النور",
   "scope": "حلقة",
   "evaluator": "مشرف",
   "date": -5,
   "items": [
    {
     "id": "cr4",
     "score": 6
    },
    {
     "id": "cr5",
     "score": 12
    },
    {
     "id": "cr6",
     "score": 7
    }
   ]
  },
  {
   "id": "ev-c2-s",
   "branch": "طرابلس",
   "center": "مركز اليقين",
   "circle": "",
   "scope": "مركز",
   "evaluator": "مشرف",
   "date": -8,
   "items": [
    {
     "id": "cr1",
     "score": 16
    },
    {
     "id": "cr2",
     "score": 8
    },
    {
     "id": "cr3",
     "score": 16
    }
   ]
  },
  {
   "id": "ev-h5-s",
   "branch": "طرابلس",
   "center": "مركز اليقين",
   "circle": "حلقة النور",
   "scope": "حلقة",
   "evaluator": "مشرف",
   "date": -8,
   "items": [
    {
     "id": "cr4",
     "score": 9
    },
    {
     "id": "cr5",
     "score": 17
    },
    {
     "id": "cr6",
     "score": 9
    }
   ]
  },
  {
   "id": "ev-h6-s",
   "branch": "طرابلس",
   "center": "مركز اليقين",
   "circle": "حلقة اليقين",
   "scope": "حلقة",
   "evaluator": "مشرف",
   "date": -10,
   "items": [
    {
     "id": "cr4",
     "score": 7
    },
    {
     "id": "cr5",
     "score": 15
    },
    {
     "id": "cr6",
     "score": 7
    }
   ]
  },
  {
   "id": "ev-c3-s",
   "branch": "طرابلس",
   "center": "مركز الفتح",
   "circle": "",
   "scope": "مركز",
   "evaluator": "مشرف",
   "date": -11,
   "items": [
    {
     "id": "cr1",
     "score": 14
    },
    {
     "id": "cr2",
     "score": 7
    },
    {
     "id": "cr3",
     "score": 14
    }
   ]
  },
  {
   "id": "ev-h8-s",
   "branch": "طرابلس",
   "center": "مركز الفتح",
   "circle": "حلقة الفتح",
   "scope": "حلقة",
   "evaluator": "مشرف",
   "date": -11,
   "items": [
    {
     "id": "cr4",
     "score": 8
    },
    {
     "id": "cr5",
     "score": 16
    },
    {
     "id": "cr6",
     "score": 8
    }
   ]
  },
  {
   "id": "ev-h9-s",
   "branch": "طرابلس",
   "center": "مركز الفتح",
   "circle": "حلقة العصر",
   "scope": "حلقة",
   "evaluator": "مشرف",
   "date": -13,
   "items": [
    {
     "id": "cr4",
     "score": 6
    },
    {
     "id": "cr5",
     "score": 11
    },
    {
     "id": "cr6",
     "score": 6
    }
   ]
  }
 ]
};
  var DAYS = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
  var WEEK = ["السبت", "الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة"];

  function pad(n) { return n < 10 ? "0" + n : String(n); }
  function dateKey(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function today() { return dateKey(new Date()); }
  function shift(days, from) {
    var d = from ? new Date(from + "T12:00:00") : new Date();
    d.setDate(d.getDate() + days);
    return dateKey(d);
  }
  function stamp() {
    var d = new Date();
    return dateKey(d) + " " + pad(d.getHours()) + ":" + pad(d.getMinutes());
  }
  function dayName(key) { return DAYS[new Date((key || today()) + "T12:00:00").getDay()]; }
  function get(name, fallback) {
    try { return JSON.parse(localStorage.getItem(PREFIX + name) || "null") || fallback || []; }
    catch (e) { return fallback || []; }
  }
  function set(name, value) { localStorage.setItem(PREFIX + name, JSON.stringify(value)); }
  function byId(name, id) { return get(name).filter(function (row) { return row.id === id; })[0] || null; }
  function clone(value) { return JSON.parse(JSON.stringify(value)); }

  function circleOf(user) {
    if (!user) return null;
    return get("circles").filter(function (row) { return row.teacher === user.name && row.status !== "موقوف"; })[0] || null;
  }
  function centerByName(name) {
    return get("centers").filter(function (row) { return row.name === name; })[0] || null;
  }
  function slotOn(circle, key) {
    var day = dayName(key);
    return ((circle && circle.schedule) || []).filter(function (item) { return item.day === day; })[0] || null;
  }
  function addMinutes(time, mins) {
    var parts = time.split(":");
    var total = Math.max(0, Math.min(1439, Number(parts[0]) * 60 + Number(parts[1]) + mins));
    return pad(Math.floor(total / 60)) + ":" + pad(total % 60);
  }
  function teachers() { return get("users").filter(function (row) { return row.role === "معلم"; }); }

  function seed() {
    if (localStorage.getItem(PREFIX + "seeded")) return;
    Object.keys(SEED).forEach(function (name) { set(name, clone(SEED[name])); });
    // Keep the main demo circle scheduled on the day the demo starts.
    set("circles", get("circles").map(function (c) {
      c.since = shift(-35);
      if (c.id === "h1" && !slotOn(c, today())) {
        c.schedule[0].day = dayName();
        c.schedule.sort(function (a, b) { return WEEK.indexOf(a.day) - WEEK.indexOf(b.day); });
      }
      return c;
    }));
    set("requests", get("requests").map(function (row) {
      row.start = shift(row.start);
      row.end = shift(row.end);
      row.createdAt = row.createdAt === 0 ? stamp() : shift(row.createdAt) + " 09:10";
      if (row.reviewedAt) row.reviewedAt = shift(row.reviewedAt) + " 10:05";
      return row;
    }));
    set("visits", get("visits").map(function (row) {
      row.date = shift(row.date);
      if (row.receivedAt) row.receivedAt = row.date + " 12:10";
      return row;
    }));
    set("evaluations", get("evaluations").map(function (row) { row.date = shift(row.date); return row; }));

    var records = [];
    var leaves = get("requests").filter(function (row) { return row.status === "معتمد"; });
    teachers().forEach(function (user, t) {
      var circle = circleOf(user);
      if (!circle) return;
      var center = centerByName(circle.center);
      for (var i = 35; i >= 1; i -= 1) {
        var key = shift(-i);
        var slot = slotOn(circle, key);
        if (!slot) continue;
        if (leaves.some(function (row) { return row.teacherId === user.id && key >= row.start && key <= row.end; })) continue;
        var n = (i * 7 + t * 5) % 23;
        if (n === 4 && t !== 1 && t !== 4) continue;
        records.push({
          id: "seed-" + user.id + "-" + key, code: "ATT-" + user.id.toUpperCase() + "-" + key.slice(5),
          scheduleCode: "SCH-" + circle.id.toUpperCase(), teacherId: user.id, circleId: circle.id,
          circle: circle.name, center: circle.center, branch: circle.branch, date: key,
          checkIn: addMinutes(slot.start, n % 4),
          checkOut: n === 9 && t % 2 === 0 ? "" : addMinutes(slot.end, n === 6 && t !== 2 ? -30 : 4),
          lat: center.lat, lng: center.lng, within: "نعم", manual: "لا", status: "حاضر"
        });
      }
    });
    set("teacher-attendance", records);
    localStorage.setItem(PREFIX + "seeded", today());
  }

  function renameIn(field, oldName, newName, centerName) {
    if (oldName === newName) return;
    ["circles", "requests", "visits", "evaluations", "teacher-attendance"].forEach(function (name) {
      if (field === "circle" && name === "circles") return;
      set(name, get(name).map(function (row) {
        if (row[field] === oldName && (!centerName || row.center === centerName)) row[field] = newName;
        return row;
      }));
    });
  }

  seed();
  window.mvp = {
    week: WEEK, get: get, set: set, byId: byId, today: today, shift: shift, stamp: stamp,
    dayName: dayName, circleOf: circleOf, centerByName: centerByName, slotOn: slotOn,
    teachers: teachers, renameIn: renameIn
  };
})();
