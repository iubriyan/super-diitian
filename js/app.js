/* ============================================================
   CSE Rocks — Time Greetings, V3 Class Schedule & Expandable Notices
   ============================================================ */

const CSE_ROCKS_NOTICE_ITEMS = [
  {
    id: "form-fillup",
    urgent: true,
    tickerText:
      "🚨 জরুরি নোটিশ (ফর্ম ফিলাপ): ফর্ম ফিলাপের লাস্ট ডেট ১০ ডিসেম্বর। ফর্ম ফিলাপের জন্য ৬ তলার ডকুমেন্টস থেকে ফরম সংগ্রহ করতে হবে।",
    title: "🚨 জরুরি নোটিশ — ফর্ম ফিলাপ",
    lines: [
      "<strong>লাস্ট ডেট:</strong> ১০ ডিসেম্বর",
      "<strong>ফর্ম সংগ্রহ:</strong> ৬ তলার ডকুমেন্টস থেকে ফর্ম সংগ্রহ করতে হবে।"
    ]
  },
  {
    id: "presentation",
    urgent: false,
    tickerText:
      "📌 Presentation — Date: 9.12.26 | Subjects: English & Physics",
    title: "📌 Presentation",
    lines: [
      "<strong>Date:</strong> 9.12.26",
      "<strong>Subjects:</strong> English &amp; Physics"
    ]
  },
  {
    id: "assignment",
    urgent: false,
    tickerText:
      "📌 Assignment — SPL (8.12.26: Chapter 1, 2, 3, 4 — Last 5 years all board question) • English (23.12.26: 2 & 3 No question of last 10 years) • Physics (15.12.2026: Suggestion Question)",
    title: "📌 Assignment",
    subItems: [
      "<strong>SPL:</strong> Date: 8.12.26 — Topic: Chapter 1, 2, 3, 4 — Last 5 years all board question",
      "<strong>English:</strong> Date: 23.12.26 — Topic: 2 &amp; 3 No question of last 10 years",
      "<strong>Physics:</strong> Date: 15.12.2026 — Topic: Suggestion Question"
    ]
  },
  {
    id: "eec-lab",
    urgent: false,
    tickerText:
      "📌 EEC Lab Report — Date: 8.12.26 | Topic: Determination of Characteristic Curve of a Diode",
    title: "📌 EEC Lab Report",
    lines: [
      "<strong>Date:</strong> 8.12.26",
      "<strong>Topic:</strong> Determination of Characteristic Curve of a Diode"
    ]
  }
];

const CSE_ROCKS_SCHEDULE = {
  A: {
    baseRoom: "704",
    days: {
      0: [ // Sunday
        { startM: 700, endM: 770, time: "11:40 AM - 12:50 PM", subject: "Structured Programming Language", room: "714", teacher: "Poly Bhoumik (PB)" },
        { startM: 770, endM: 840, time: "12:50 PM - 02:00 PM", subject: "Structured Programming Language Lab", room: "714", teacher: "Poly Bhoumik (PB)" },
        { startM: 870, endM: 940, time: "02:30 PM - 03:40 PM", subject: "Calculus", room: "704", teacher: "Md Zakir Hossain (MZH)" }
      ],
      1: [ // Monday
        { startM: 700, endM: 770, time: "11:40 AM - 12:50 PM", subject: "Calculus", room: "704", teacher: "Md Zakir Hossain (MZH)" },
        { startM: 770, endM: 840, time: "12:50 PM - 02:00 PM", subject: "Electrical and Electronic Circuit", room: "704", teacher: "Tanzum Sultana (TS)" },
        { startM: 870, endM: 940, time: "02:30 PM - 03:40 PM", subject: "English", room: "704", teacher: "Sabrina Quadir (SQ)" }
      ],
      2: [ // Tuesday
        { startM: 700, endM: 770, time: "11:40 AM - 12:50 PM", subject: "Physics", room: "704", teacher: "Mubtasim Fuad Opee (MFO)" },
        { startM: 770, endM: 840, time: "12:50 PM - 02:00 PM", subject: "Structured Programming Language", room: "704", teacher: "Poly Bhoumik (PB)" },
        { startM: 870, endM: 940, time: "02:30 PM - 03:40 PM", subject: "Electrical and Electronic Circuit Lab", room: "713", teacher: "Saidur Rahman (SR)" }
      ],
      3: [ // Wednesday
        { startM: 700, endM: 770, time: "11:40 AM - 12:50 PM", subject: "English", room: "704", teacher: "Sabrina Quadir (SQ)" },
        { startM: 770, endM: 840, time: "12:50 PM - 02:00 PM", subject: "Electrical and Electronic Circuit", room: "704", teacher: "Tanzum Sultana (TS)" },
        { startM: 870, endM: 940, time: "02:30 PM - 03:40 PM", subject: "Physics", room: "704", teacher: "Mubtasim Fuad Opee (MFO)" }
      ]
    }
  },
  B: {
    baseRoom: "706",
    days: {
      0: [ // Sunday
        { startM: 700, endM: 770, time: "11:40 AM - 12:50 PM", subject: "Physics", room: "706", teacher: "Md. Parvezur Rahman Mahin (PRM)" },
        { startM: 770, endM: 840, time: "12:50 PM - 02:00 PM", subject: "Calculus", room: "706", teacher: "Md. Imran Hossain (MIH)" },
        { startM: 870, endM: 940, time: "02:30 PM - 03:40 PM", subject: "Electrical and Electronic Circuit", room: "706", teacher: "Saidur Rahman (SR)" }
      ],
      1: [ // Monday
        { startM: 700, endM: 770, time: "11:40 AM - 12:50 PM", subject: "English", room: "706", teacher: "Farjana Parvin (FP)" },
        { startM: 770, endM: 840, time: "12:50 PM - 02:00 PM", subject: "Calculus", room: "706", teacher: "Md. Imran Hossain (MIH)" },
        { startM: 870, endM: 940, time: "02:30 PM - 03:40 PM", subject: "Electrical and Electronic Circuit Lab", room: "713", teacher: "Saidur Rahman (SR)" }
      ],
      2: [ // Tuesday
        { startM: 700, endM: 770, time: "11:40 AM - 12:50 PM", subject: "Structured Programming Language", room: "706", teacher: "Md. Mushfiqur Rahaman (MMR)" },
        { startM: 770, endM: 840, time: "12:50 PM - 02:00 PM", subject: "Electrical and Electronic Circuit", room: "706", teacher: "Saidur Rahman (SR)" },
        { startM: 870, endM: 940, time: "02:30 PM - 03:40 PM", subject: "Physics", room: "706", teacher: "Md. Parvezur Rahman Mahin (PRM)" }
      ],
      3: [ // Wednesday
        { startM: 700, endM: 770, time: "11:40 AM - 12:50 PM", subject: "English", room: "706", teacher: "Farjana Parvin (FP)" },
        { startM: 770, endM: 840, time: "12:50 PM - 02:00 PM", subject: "Structured Programming Language", room: "706", teacher: "Md. Mushfiqur Rahaman (MMR)" },
        { startM: 870, endM: 940, time: "02:30 PM - 03:40 PM", subject: "Structured Programming Language Lab", room: "714", teacher: "Md. Mushfiqur Rahaman (MMR)" }
      ]
    }
  }
};

let activeHomeSection = localStorage.getItem("cse_rocks_section") || "A";
let isTodayListExpanded = false;
let isNoticeBoardExpanded = false;

function updateHeaderGreeting() {
  const el = document.getElementById("sdTimeGreeting");
  if (!el) return;
  const h = new Date().getHours();
  if (h >= 5 && h < 12) {
    el.textContent = "Good Morning ☀️";
  } else if (h >= 12 && h < 17) {
    el.textContent = "Good Afternoon 👋";
  } else if (h >= 17 && h < 21) {
    el.textContent = "Good Evening 🌆";
  } else {
    el.textContent = "Good Night 🌙";
  }
}

function renderNoticeTicker() {
  const track = document.getElementById("tsNoticeTrack");
  if (!track) return;
  track.textContent = CSE_ROCKS_NOTICE_ITEMS.map((item) => item.tickerText).join("     •     ");
}

function renderExpandedNotices() {
  const expandedEl = document.getElementById("tsNoticeExpanded");
  const hintEl = document.getElementById("tsNoticeHint");
  const barEl = document.getElementById("todayNoticeBar");
  if (!expandedEl) return;

  expandedEl.classList.toggle("is-open", isNoticeBoardExpanded);
  if (barEl) barEl.setAttribute("aria-expanded", String(isNoticeBoardExpanded));
  if (hintEl) hintEl.textContent = isNoticeBoardExpanded ? "Close ▴" : "Tap to view all ▾";

  if (!isNoticeBoardExpanded) {
    expandedEl.innerHTML = "";
    return;
  }

  expandedEl.innerHTML = CSE_ROCKS_NOTICE_ITEMS.map((item) => {
    const urgentClass = item.urgent ? "notice-detail-card--urgent" : "";
    const linesHtml = Array.isArray(item.lines)
      ? `<p class="notice-detail-card__body">${item.lines.join("<br>")}</p>`
      : "";
    const subItemsHtml = Array.isArray(item.subItems)
      ? `<ul class="notice-detail-sublist">${item.subItems.map((li) => `<li>${li}</li>`).join("")}</ul>`
      : "";

    return `
      <div class="notice-detail-card ${urgentClass}">
        <h3 class="notice-detail-card__title">${item.title}</h3>
        ${linesHtml}
        ${subItemsHtml}
      </div>
    `;
  }).join("");
}

window.toggleNoticeBoardExpand = function toggleNoticeBoardExpand() {
  isNoticeBoardExpanded = !isNoticeBoardExpanded;
  renderExpandedNotices();
};

function renderExpandedClasses(classes, totalMins) {
  const listEl = document.getElementById("tsDayClassesList");
  if (!listEl) return;

  listEl.classList.toggle("is-open", isTodayListExpanded);
  if (!isTodayListExpanded) {
    listEl.innerHTML = "";
    return;
  }

  if (!classes || !classes.length) {
    listEl.innerHTML = `<div class="today-strip__row"><span>No scheduled classes today</span><span>Sun–Wed Active</span></div>`;
    return;
  }

  listEl.innerHTML = classes
    .map((c) => {
      const isNow = totalMins >= c.startM && totalMins < c.endM;
      return `
        <div class="today-strip__row ${isNow ? "is-current" : ""}">
          <span><strong>${c.subject}</strong> • Rm ${c.room}</span>
          <span>${c.time}</span>
        </div>
      `;
    })
    .join("");
}

function updateTodayStrip() {
  const dotEl = document.getElementById("tsLiveDot");
  const statusEl = document.getElementById("tsStatusLine");
  const subjEl = document.getElementById("tsSubjectTitle");
  const teacherEl = document.getElementById("tsTeacherLine");
  const numEl = document.getElementById("tsTimerNum");
  const unitEl = document.getElementById("tsTimerUnit");
  const fillEl = document.getElementById("tsProgressFill");
  const secBtn = document.getElementById("tsSectionToggle");

  if (!statusEl || !subjEl) return;

  if (secBtn) {
    secBtn.textContent = `Sec ${activeHomeSection}`;
  }

  const now = new Date();
  const dayIdx = now.getDay();
  const totalMins = now.getHours() * 60 + now.getMinutes();
  const secPack = CSE_ROCKS_SCHEDULE[activeHomeSection] || CSE_ROCKS_SCHEDULE.A;
  const todayClasses = secPack.days[dayIdx] || [];

  renderExpandedClasses(todayClasses, totalMins);

  if (!todayClasses.length) {
    if (dotEl) dotEl.className = "today-strip__dot is-off";
    statusEl.textContent = `Off Day • Room ${secPack.baseRoom}`;
    subjEl.textContent = "No Classes Scheduled Today";
    if (teacherEl) teacherEl.textContent = "Next schedule starts Sunday at 11:40 AM";
    if (numEl) numEl.textContent = "0";
    if (unitEl) unitEl.textContent = "classes";
    if (fillEl) fillEl.style.width = "0%";
    return;
  }

  let liveCls = null;
  let nextCls = null;

  for (const c of todayClasses) {
    if (totalMins >= c.startM && totalMins < c.endM) {
      liveCls = c;
      break;
    }
    if (!nextCls && totalMins < c.startM) {
      nextCls = c;
    }
  }

  if (liveCls) {
    const elapsed = totalMins - liveCls.startM;
    const duration = liveCls.endM - liveCls.startM;
    const left = liveCls.endM - totalMins;
    const pct = Math.min(100, Math.max(8, Math.round((elapsed / duration) * 100)));

    if (dotEl) dotEl.className = "today-strip__dot";
    statusEl.textContent = `Live Now • Room ${liveCls.room}`;
    subjEl.textContent = liveCls.subject;
    if (teacherEl) teacherEl.textContent = `${liveCls.teacher} • ${liveCls.time}`;

    if (left >= 60) {
      const hrs = Math.floor(left / 60);
      const mins = left % 60;
      if (numEl) numEl.textContent = `${hrs}h ${mins}m`;
      if (unitEl) unitEl.textContent = "left";
    } else {
      if (numEl) numEl.textContent = `${left}`;
      if (unitEl) unitEl.textContent = "mins left";
    }

    if (fillEl) fillEl.style.width = `${pct}%`;
    return;
  }

  if (nextCls) {
    const wait = nextCls.startM - totalMins;
    if (dotEl) dotEl.className = "today-strip__dot is-upcoming";
    statusEl.textContent = `Upcoming • Room ${nextCls.room}`;
    subjEl.textContent = nextCls.subject;
    if (teacherEl) teacherEl.textContent = `${nextCls.teacher} • ${nextCls.time}`;

    if (wait >= 60) {
      const hrs = Math.floor(wait / 60);
      const mins = wait % 60;
      if (numEl) numEl.textContent = `${hrs}h ${mins}m`;
      if (unitEl) unitEl.textContent = "to start";
    } else {
      if (numEl) numEl.textContent = `${wait}`;
      if (unitEl) unitEl.textContent = "mins to start";
    }

    if (fillEl) fillEl.style.width = "16%";
    return;
  }

  if (dotEl) dotEl.className = "today-strip__dot is-off";
  statusEl.textContent = `Schedule Completed • Room ${secPack.baseRoom}`;
  subjEl.textContent = "All Classes Completed Today";
  if (teacherEl) teacherEl.textContent = "Next class day starts at 11:40 AM";
  if (numEl) numEl.textContent = "Done";
  if (unitEl) unitEl.textContent = "for today";
  if (fillEl) fillEl.style.width = "100%";
}

window.toggleTodayScheduleList = function toggleTodayScheduleList() {
  isTodayListExpanded = !isTodayListExpanded;
  updateTodayStrip();
};

window.toggleHomeRoutineSection = function toggleHomeRoutineSection() {
  activeHomeSection = activeHomeSection === "A" ? "B" : "A";
  localStorage.setItem("cse_rocks_section", activeHomeSection);
  updateTodayStrip();
};

function initCseRocksHome() {
  updateHeaderGreeting();
  renderNoticeTicker();
  renderExpandedNotices();
  updateTodayStrip();

  setInterval(() => {
    updateHeaderGreeting();
    updateTodayStrip();
  }, 30000);
}

document.addEventListener("DOMContentLoaded", () => {
  initCseRocksHome();
});