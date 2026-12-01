/* ============================================================
   Standalone Cover Page Maker Engine (Full Directory + Strict Match)
   ============================================================ */

const CANVAS_W = 1414;
const CANVAS_H = 2000;
const STORAGE_PREFIX = 'super_diitian_';

const TEMPLATES = [
  {
    id: 't1', file: '../templates/t1.jpg', label: 'Template 1', fixed: false,
    zones: {
      deptBatch: { xPct: 10, wPct: 80, yPct: 15, hPct: 19, align: 'center' },
      course:    { xPct: 10, wPct: 80, yPct: 38, hPct: 16, align: 'center' },
      teacher:   { xPct: 17, wPct: 40, yPct: 65.5, hPct: 16, align: 'left' },
      student:   { xPct: 65, wPct: 32, yPct: 65.5, hPct: 16, align: 'left' },
    }
  },
  {
    id: 't2', file: '../templates/t2.jpg', label: 'Template 2', fixed: false,
    zones: {
      deptBatch: { xPct: 10, wPct: 80, yPct: 15, hPct: 13, align: 'center' },
      course:    { xPct: 12, wPct: 75, yPct: 30, hPct: 14, align: 'center' },
      teacher:   { xPct: 9,  wPct: 29, yPct: 50.5, hPct: 20, align: 'left' },
      student:   { xPct: 41, wPct: 38, yPct: 50.5, hPct: 20, align: 'left' },
    }
  },
  {
    id: 't3', file: '../templates/t3.jpg', label: 'Template 3', fixed: false,
    zones: {
      deptBatch: { xPct: 10, wPct: 80, yPct: 13, hPct: 17, align: 'center' },
      course:    { xPct: 10, wPct: 80, yPct: 35, hPct: 14, align: 'center' },
      teacher:   { xPct: 17, wPct: 40, yPct: 55.2, hPct: 18, align: 'left' },
      student:   { xPct: 65, wPct: 32, yPct: 55.2, hPct: 18, align: 'left' },
    }
  },
  {
    id: 't4', file: '../templates/t4.jpg', label: 'Template 4', fixed: false,
    zones: {
      deptBatch: { xPct: 10, wPct: 80, yPct: 18, hPct: 15, align: 'center' },
      course:    { xPct: 10, wPct: 80, yPct: 37, hPct: 14, align: 'center' },
      teacher:   { xPct: 17, wPct: 40, yPct: 58.2, hPct: 17, align: 'left' },
      student:   { xPct: 65, wPct: 32, yPct: 58.2, hPct: 17, align: 'left' },
    }
  },
  {
    id: 't5', file: '../templates/t5.jpg', label: 'Template 5', fixed: false,
    zones: {
      deptBatch: { xPct: 10, wPct: 80, yPct: 17.6, hPct: 14, align: 'center' },
      course:    { xPct: 10, wPct: 80, yPct: 34, hPct: 14, align: 'center' },
      teacher:   { xPct: 17, wPct: 40, yPct: 58.2, hPct: 14, align: 'left' },
      student:   { xPct: 65, wPct: 32, yPct: 58.2, hPct: 14, align: 'left' },
    }
  },
  {
    id: 't6', file: '../templates/t6.jpg', label: 'Template 6', fixed: false,
    zones: {
      deptBatch: { xPct: 10, wPct: 80, yPct: 15.6, hPct: 11, align: 'center' },
      course:    { xPct: 10, wPct: 80, yPct: 31, hPct: 14, align: 'center' },
      teacher:   { xPct: 17, wPct: 40, yPct: 53.2, hPct: 17, align: 'left' },
      student:   { xPct: 65, wPct: 32, yPct: 53.2, hPct: 17, align: 'left' },
    }
  },
  {
    id: 't7', file: '../templates/t7.jpg', label: 'Template 7', fixed: false,
    zones: {
      deptBatch: { xPct: 10, wPct: 80, yPct: 16.6, hPct: 15, align: 'center' },
      course:    { xPct: 10, wPct: 80, yPct: 35, hPct: 14, align: 'center' },
      teacher:   { xPct: 17, wPct: 41, yPct: 54.5, hPct: 20, align: 'left' },
      student:   { xPct: 65, wPct: 32, yPct: 54.5, hPct: 20, align: 'left' },
    }
  },
  {
    id: 't8', file: '../templates/t8.jpg', label: 'EEC Lab Report', fixed: true, isPremium: true,
    zones: {
      student:   { xPct: 44, wPct: 46, yPct: 55, hPct: 25, align: 'left' },
    }
  },
];

const DEFAULTS = {
  deptName: 'Department of Computer Science and Engineering',
  batchName: '26th Batch, 1st Semester',
  courseCode: '510202',
  courseTitle: 'Structured Programming Language Lab',
  teacherName: 'Poly Bhoumik',
  teacherTitle: 'Senior Lecturer',
  teacherDept: 'Department of CSE, DIIT',
  studentName: 'Iftekhar U. Bhuiyan',
  studentSec: 'A',
  studentId: '260013',
  studentReg: '',
};

const SUBJECT_CATALOG = {
  spl: {
    code: '510202',
    title: 'Structured Programming Language Lab',
    teachers: {
      A: { name: 'Poly Bhoumik', title: 'Senior Lecturer', dept: 'Department of CSE, DIIT' },
      B: { name: 'Md. Mushfiqur Rahaman', title: 'Lecturer', dept: 'Department of CSE, DIIT' }
    }
  },
  eec: {
    code: '510204',
    title: 'Electrical and Electronic Circuit Lab',
    teachers: {
      A: { name: 'Saidur Rahaman', title: 'Lecturer', dept: 'Department of CSE, DIIT' },
      B: { name: 'Saidur Rahaman', title: 'Lecturer', dept: 'Department of CSE, DIIT' }
    }
  },
  physics: {
    code: '510205',
    title: 'Physics',
    teachers: {
      A: { name: 'Mubtasim Fuad Opee', title: 'Lecturer', dept: 'Department of CSE, DIIT' },
      B: { name: 'Md. Parvezur Rahman Mahin', title: 'Lecturer', dept: 'Department of CSE, DIIT' }
    }
  },
  english: {
    code: '510209',
    title: 'English',
    teachers: {
      A: { name: 'Sabrina Quadir', title: 'Lecturer', dept: 'Department of CSE, DIIT' },
      B: { name: 'Farzana Parvin', title: 'Lecturer', dept: 'Department of CSE, DIIT' }
    }
  },
  calculus: {
    code: '510207',
    title: 'Calculus',
    teachers: {
      A: { name: 'Md Zakir Hossain', title: 'Lecturer', dept: 'Department of CSE, DIIT' },
      B: { name: 'Md. Imran Hossain', title: 'Lecturer', dept: 'Department of CSE, DIIT' }
    }
  }
};

const FIELD_IDS = [
  'deptName', 'batchName', 'courseCode', 'courseTitle',
  'teacherName', 'teacherTitle', 'teacherDept',
  'studentName', 'studentSec', 'studentId', 'studentReg'
];

let selectedTemplateId = TEMPLATES[0].id;
let renderQueued = false;
let isEecUnlocked = false;
let aiDirectoryCache = null;
let aiGuessedStudent = null;
let aiGuessTimer = null;
let aiGenerationTimer = null;
const imageCache = {};

function formatStudentName(rawName) {
  const clean = String(rawName || '').trim().replace(/\s+/g, ' ');
  if (!clean) return '';
  return clean
    .toLowerCase()
    .split(' ')
    .map((part) => {
      if (part === 'md.' || part === 'md') return 'Md.';
      if (part === 'u.') return 'U.';
      return part.charAt(0).toUpperCase() + part.slice(1);
    })
    .join(' ');
}

function detectSectionByRoll(roll) {
  const clean = String(roll || '').trim();
  if (clean === '260088') return 'A';
  const num = parseInt(clean, 10);
  if (!Number.isNaN(num) && num >= 260001 && num <= 260045) {
    return 'A';
  }
  return 'B';
}

function scanWindowForStudentArray() {
  const skipKeys = new Set([
    'window', 'self', 'globalThis', 'parent', 'top', 'frames', 'opener',
    'location', 'navigator', 'history', 'document', 'performance', 'caches',
    'localStorage', 'sessionStorage', 'indexedDB', 'crypto', 'speechSynthesis'
  ]);
  const collected = [];
  for (const key of Object.keys(window)) {
    if (skipKeys.has(key)) continue;
    try {
      const val = window[key];
      if (Array.isArray(val) && val.length > 0 && typeof val[0] === 'object' && val[0] !== null) {
        if ('name' in val[0] && ('roll' in val[0] || 'id' in val[0])) {
          collected.push(...val);
        }
      }
    } catch (_) {}
  }
  return collected;
}

async function loadStudentDirectoryList() {
  if (Array.isArray(aiDirectoryCache) && aiDirectoryCache.length > 0) {
    return aiDirectoryCache;
  }

  const fromWindow = scanWindowForStudentArray();
  if (fromWindow.length > 0) {
    aiDirectoryCache = fromWindow;
    return aiDirectoryCache;
  }

  try {
    const resp = await fetch('../js/students.js');
    if (resp.ok) {
      const codeText = await resp.text();
      const match = codeText.match(/\[[\s\S]*\]/);
      if (match) {
        const parsed = new Function('return ' + match[0])();
        if (Array.isArray(parsed) && parsed.length > 0) {
          aiDirectoryCache = parsed;
          return aiDirectoryCache;
        }
      }
    }
  } catch (_) {}

  aiDirectoryCache = [];
  return aiDirectoryCache;
}

function getTemplate(id) {
  return TEMPLATES.find(t => t.id === id) || TEMPLATES[0];
}

function getInputValue(id) {
  const el = document.getElementById(id);
  return el ? el.value.trim() : '';
}

function setFieldAndSave(id, value) {
  const el = document.getElementById(id);
  const finalVal = id === 'studentName' ? formatStudentName(value) : value;
  if (el) el.value = finalVal;
  try {
    localStorage.setItem(STORAGE_PREFIX + id, finalVal);
  } catch (_) {}
}

function collectData() {
  return {
    deptName: getInputValue('deptName'),
    batchName: getInputValue('batchName'),
    courseCode: getInputValue('courseCode'),
    courseTitle: getInputValue('courseTitle'),
    teacherName: getInputValue('teacherName'),
    teacherTitle: getInputValue('teacherTitle'),
    teacherDept: getInputValue('teacherDept'),
    studentName: formatStudentName(getInputValue('studentName')),
    studentSecVal: getInputValue('studentSec'),
    studentIdVal: getInputValue('studentId'),
    studentRegVal: getInputValue('studentReg'),
  };
}

function wrapText(ctx, text, maxWidth, font) {
  ctx.font = font;
  const words = String(text).split(/\s+/).filter(Boolean);
  if (words.length === 0) return [''];
  const lines = [];
  let current = words[0];
  for (let i = 1; i < words.length; i++) {
    const test = current + ' ' + words[i];
    if (ctx.measureText(test).width <= maxWidth) {
      current = test;
    } else {
      lines.push(current);
      current = words[i];
    }
  }
  lines.push(current);
  return lines;
}

function fitBlock(ctx, entries, boxPx, opts = {}) {
  const lineHeightMult = opts.lineHeightMult || 1.24;
  const gapPx = opts.gapPx ?? 4;
  const minFont = opts.minFontPx || 14;
  const maxFont = opts.maxFontPx || 32;

  let best = null;
  for (let s = 1.0; s >= 0.25; s -= 0.02) {
    let totalH = 0;
    let ok = true;
    const rendered = [];
    for (const e of entries) {
      if (!e.text) {
        rendered.push({ lines: [''], fs: 0, fontStr: '', lineH: 0 });
        continue;
      }
      const fs = Math.max(minFont, maxFont * s * (e.weight || 1));
      const fontStr = `${e.bold ? 'bold ' : ''}${fs}px "Times New Roman", Times, serif`;
      const lines = wrapText(ctx, e.text, boxPx.width, fontStr);
      const lineH = fs * lineHeightMult;
      rendered.push({ lines, fs, fontStr, lineH });
      totalH += lines.length * lineH;
      for (const ln of lines) {
        if (ctx.measureText(ln).width > boxPx.width + 1) ok = false;
      }
    }
    totalH += gapPx * Math.max(0, entries.length - 1);
    if (ok && totalH <= boxPx.height) { best = rendered; break; }
  }

  if (!best) {
    best = entries.map(e => {
      if (!e.text) return { lines: [''], fs: 0, fontStr: '', lineH: 0 };
      const fs = minFont * (e.weight || 1);
      const fontStr = `${e.bold ? 'bold ' : ''}${fs}px "Times New Roman", Times, serif`;
      return { lines: wrapText(ctx, e.text, boxPx.width, fontStr), fs, fontStr, lineH: fs * lineHeightMult };
    });
  }
  return { rendered: best, gapPx };
}

function drawFittedBlock(ctx, entries, boxPx, opts = {}) {
  const { rendered, gapPx } = fitBlock(ctx, entries, boxPx, opts);
  const align = opts.align || 'center';
  const valign = opts.valign || 'center';

  let totalH = 0;
  rendered.forEach((r, i) => {
    totalH += r.lines.length * r.lineH;
    if (i > 0 && r.fs > 0) totalH += gapPx;
  });

  let cursorY = valign === 'top'
    ? boxPx.y + 8
    : boxPx.y + (boxPx.height - totalH) / 2;

  const textX = align === 'center' ? boxPx.x + boxPx.width / 2 : boxPx.x;

  ctx.textAlign = align === 'center' ? 'center' : 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#111111';

  rendered.forEach((r, idx) => {
    if (!r.fs) return;
    if (idx > 0) cursorY += gapPx;
    ctx.font = r.fontStr;
    r.lines.forEach(line => {
      cursorY += r.lineH;
      ctx.fillText(line, textX, cursorY - (r.lineH - r.fs) / 2.6);
    });
  });
}

function pctBox(zone) {
  return {
    x: (zone.xPct / 100) * CANVAS_W,
    y: (zone.yPct / 100) * CANVAS_H,
    width: (zone.wPct / 100) * CANVAS_W,
    height: (zone.hPct / 100) * CANVAS_H,
  };
}

function createFallbackSurface(tpl) {
  const off = document.createElement('canvas');
  off.width = CANVAS_W;
  off.height = CANVAS_H;
  const octx = off.getContext('2d');
  octx.fillStyle = '#ffffff';
  octx.fillRect(0, 0, CANVAS_W, CANVAS_H);
  octx.strokeStyle = '#1e3a8a';
  octx.lineWidth = 8;
  octx.strokeRect(55, 55, CANVAS_W - 110, CANVAS_H - 110);
  octx.fillStyle = '#0f172a';
  octx.font = 'bold 38px "Times New Roman", Times, serif';
  octx.textAlign = 'center';
  octx.fillText('DAFFODIL INSTITUTE OF IT', CANVAS_W / 2, 175);
  octx.fillStyle = '#111111';
  octx.font = 'bold 32px "Times New Roman", Times, serif';
  octx.textAlign = 'left';
  octx.fillText('Submitted to:', 240, 1220);
  octx.fillText('Submitted by:', 919, 1220);
  return off;
}

function loadImage(src, tplMeta = null) {
  const key = `${src}__${tplMeta ? tplMeta.id : 'default'}`;
  if (imageCache[key]) return imageCache[key];

  imageCache[key] = new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(createFallbackSurface(tplMeta || { id: 't1' }));
    img.src = src;
  });

  return imageCache[key];
}

async function renderTemplate(ctx, templateId, data) {
  const tpl = getTemplate(templateId);
  const img = await loadImage(tpl.file, tpl);

  ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
  ctx.drawImage(img, 0, 0, CANVAS_W, CANVAS_H);

  const z = tpl.zones;

  if (!tpl.fixed) {
    drawFittedBlock(ctx, [
      { text: data.deptName, bold: true, weight: 1.12 },
      { text: data.batchName, bold: true, weight: 0.9 },
    ], pctBox(z.deptBatch), { maxFontPx: CANVAS_W * 0.034, minFontPx: 16, align: z.deptBatch.align, valign: 'center' });

    const codeLine = data.courseCode ? `Course Code: ${data.courseCode}` : '';
    const titleLine = data.courseTitle ? `Title: ${data.courseTitle}` : '';
    drawFittedBlock(ctx, [
      { text: codeLine, bold: false, weight: 1 },
      { text: titleLine, bold: false, weight: 1 },
    ], pctBox(z.course), { maxFontPx: CANVAS_W * 0.0285, minFontPx: 15, align: z.course.align, valign: 'center' });

    drawFittedBlock(ctx, [
      { text: data.teacherName, bold: true, weight: 1.04 },
      { text: data.teacherTitle, bold: false, weight: 0.9 },
      { text: data.teacherDept, bold: false, weight: 0.9 },
    ], pctBox(z.teacher), { maxFontPx: CANVAS_W * 0.0265, minFontPx: 14, align: z.teacher.align, valign: 'center' });
  }

  const sectionLine = data.studentSecVal ? `Section: ${data.studentSecVal}` : '';
  const idLine = data.studentIdVal ? `ID No: ${data.studentIdVal}` : '';
  const regLine = `Reg No: ${data.studentRegVal || ''}`;

  drawFittedBlock(ctx, [
    { text: data.studentName, bold: true, weight: 1.04 },
    { text: sectionLine, bold: false, weight: 0.9 },
    { text: idLine, bold: false, weight: 0.9 },
    { text: regLine, bold: false, weight: 0.9 },
  ], pctBox(z.student), { maxFontPx: CANVAS_W * 0.0265, minFontPx: 14, align: z.student.align, valign: 'center' });
}

function scheduleRender() {
  if (renderQueued) return;
  renderQueued = true;

  requestAnimationFrame(async () => {
    renderQueued = false;
    const canvas = document.getElementById('previewCanvas');
    const loading = document.getElementById('canvasLoading');
    if (!canvas) return;

    if (canvas.width !== CANVAS_W) canvas.width = CANVAS_W;
    if (canvas.height !== CANVAS_H) canvas.height = CANVAS_H;

    const ctx = canvas.getContext('2d');
    try {
      await renderTemplate(ctx, selectedTemplateId, collectData());
      if (loading) loading.hidden = true;
    } catch (_) {
      if (loading) {
        loading.hidden = false;
        loading.textContent = 'Preview ready';
      }
    }
  });
}

function updateFixedState() {
  const tpl = getTemplate(selectedTemplateId);
  const detailsPanel = document.getElementById('detailsPanel');
  const teacherSection = document.getElementById('teacherSection');
  const fixedNote = document.getElementById('fixedNote');
  const generalFieldIds = ['deptName', 'batchName', 'courseCode', 'courseTitle', 'teacherName', 'teacherTitle', 'teacherDept'];

  const isFixed = !!tpl.fixed;
  if (fixedNote) fixedNote.hidden = !isFixed;
  if (teacherSection) teacherSection.style.display = isFixed ? 'none' : '';

  generalFieldIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      const fieldBox = el.closest('.field');
      if (fieldBox) fieldBox.style.display = isFixed ? 'none' : '';
    }
  });

  if (detailsPanel) detailsPanel.classList.toggle('is-fixed', isFixed);
}

function selectTemplate(tplId) {
  selectedTemplateId = tplId;
  const grid = document.getElementById('templateGrid');
  if (grid) {
    grid.querySelectorAll('.template-card').forEach(c => {
      const isSelected = c.getAttribute('data-id') === tplId;
      c.classList.toggle('is-selected', isSelected);
      c.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    });
  }
  updateFixedState();
  const loading = document.getElementById('canvasLoading');
  if (loading) loading.hidden = false;
  scheduleRender();
}

function buildTemplateGrid() {
  const grid = document.getElementById('templateGrid');
  if (!grid) return;
  grid.innerHTML = '';

  TEMPLATES.forEach(tpl => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `template-card ${tpl.isPremium && !isEecUnlocked ? 'is-premium' : ''}`;
    btn.setAttribute('data-id', tpl.id);
    btn.setAttribute('aria-pressed', tpl.id === selectedTemplateId ? 'true' : 'false');
    if (tpl.id === selectedTemplateId) btn.classList.add('is-selected');

    let badgeHtml = '';
    if (tpl.isPremium && !isEecUnlocked) {
      badgeHtml = '<span class="premium-badge">👑 PRO</span>';
    } else if (tpl.fixed) {
      badgeHtml = '<span class="template-card__badge">Fixed</span>';
    }

    btn.innerHTML = `
      <span class="template-card__clip" aria-hidden="true"></span>
      ${badgeHtml}
      <span class="template-card__frame">
        <img src="${tpl.file}" alt="${tpl.label}" loading="lazy" onerror="this.onerror=null;this.src='../templates/diititan-logo.PNG';">
      </span>
      <span class="template-card__label">${tpl.label}</span>
    `;

    btn.addEventListener('click', (e) => {
      if (tpl.isPremium && !isEecUnlocked) {
        e.preventDefault();
        openBkashModal();
        return;
      }
      selectTemplate(tpl.id);
    });

    grid.appendChild(btn);
  });
}

function loadFormData() {
  FIELD_IDS.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;

    let saved = null;
    try {
      saved = localStorage.getItem(STORAGE_PREFIX + id);
    } catch (_) {}

    let initialVal = (saved !== null && saved !== '') ? saved : (DEFAULTS[id] || '');
    if (id === 'studentName') {
      initialVal = formatStudentName(initialVal) || DEFAULTS.studentName;
      try {
        localStorage.setItem(STORAGE_PREFIX + id, initialVal);
      } catch (_) {}
    }
    el.value = initialVal;
  });

  const urlParams = new URLSearchParams(window.location.search);
  const paramName = urlParams.get('name');
  const paramRoll = urlParams.get('roll');

  let selectedFromList = null;
  try {
    const raw = localStorage.getItem('selectedStudentForCover') || localStorage.getItem('superDiitianCoverStudent');
    if (raw) selectedFromList = JSON.parse(raw);
  } catch (_) {}

  const finalName = paramName || (selectedFromList && selectedFromList.name) || '';
  const finalRoll = paramRoll || (selectedFromList && selectedFromList.roll) || '';

  if (finalName) {
    setFieldAndSave('studentName', formatStudentName(finalName));
  }
  if (finalRoll) {
    setFieldAndSave('studentId', finalRoll);
    setFieldAndSave('studentSec', detectSectionByRoll(finalRoll));
  }
}

function wireForm() {
  FIELD_IDS.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;

    el.addEventListener('input', () => {
      try {
        localStorage.setItem(STORAGE_PREFIX + id, el.value);
      } catch (_) {}
      scheduleRender();
    });
  });

  const resetBtn = document.getElementById('resetBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      FIELD_IDS.forEach(id => {
        try {
          localStorage.removeItem(STORAGE_PREFIX + id);
        } catch (_) {}
        const el = document.getElementById(id);
        if (el) el.value = DEFAULTS[id] || '';
      });
      scheduleRender();
    });
  }
}

function wireDownload() {
  const btn = document.getElementById('downloadBtn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const canvas = document.getElementById('previewCanvas');
    if (!canvas) return;

    btn.disabled = true;
    const originalLabel = btn.innerHTML;
    btn.innerHTML = 'Generating...';

    canvas.toBlob((blob) => {
      if (!blob) {
        btn.disabled = false;
        btn.innerHTML = originalLabel;
        return;
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const stamp = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = `super-diitian-cover-${selectedTemplateId}-${stamp}.jpg`;
      document.body.appendChild(a);
      a.click();
      a.remove();

      setTimeout(() => URL.revokeObjectURL(url), 4000);
      btn.disabled = false;
      btn.innerHTML = originalLabel;
    }, 'image/jpeg', 0.97);
  });
}

function clearAiTimers() {
  if (aiGuessTimer) {
    clearTimeout(aiGuessTimer);
    aiGuessTimer = null;
  }
  if (aiGenerationTimer) {
    clearTimeout(aiGenerationTimer);
    aiGenerationTimer = null;
  }
}

function openAiCoverAssistant() {
  aiGuessedStudent = null;
  clearAiTimers();

  const workspace = document.getElementById('coverWorkspace');
  const modal = document.getElementById('aiAssistantModal');
  if (workspace) workspace.classList.add('is-ai-blurred');
  if (modal) modal.classList.add('is-open');

  document.getElementById('aiInputStage').style.display = 'block';
  document.getElementById('aiGuessLoadingStage').style.display = 'none';
  document.getElementById('aiConfirmStage').style.display = 'none';
  document.getElementById('aiGeneratingStage').style.display = 'none';
  document.getElementById('aiErrorBox').style.display = 'none';

  const inputEl = document.getElementById('aiStudentIdInput');
  if (inputEl) {
    inputEl.value = '';
    setTimeout(() => inputEl.focus(), 60);
  }
}

function closeAiCoverAssistant() {
  clearAiTimers();
  const modal = document.getElementById('aiAssistantModal');
  const workspace = document.getElementById('coverWorkspace');
  if (modal) modal.classList.remove('is-open');
  if (workspace) workspace.classList.remove('is-ai-blurred');
}

async function guessStudentFromDirectory() {
  const inputEl = document.getElementById('aiStudentIdInput');
  const errBox = document.getElementById('aiErrorBox');
  const inputStage = document.getElementById('aiInputStage');
  const guessLoadingStage = document.getElementById('aiGuessLoadingStage');
  const confirmStage = document.getElementById('aiConfirmStage');
  const greetingEl = document.getElementById('aiMatchedGreeting');
  const sectionBadge = document.getElementById('aiDetectedSectionBadge');

  const enteredId = (inputEl ? inputEl.value : '').trim();
  errBox.style.display = 'none';
  confirmStage.style.display = 'none';
  aiGuessedStudent = null;

  if (!enteredId) {
    errBox.textContent = 'Please enter your Student ID.';
    errBox.style.display = 'block';
    return;
  }

  const directory = await loadStudentDirectoryList();
  const matched = directory.find(item => {
    const itemRoll = String(item.roll || item.id || '').trim();
    return itemRoll.toLowerCase() === enteredId.toLowerCase();
  });

  if (!matched || !String(matched.name || '').trim()) {
    errBox.textContent = 'Student not found';
    errBox.style.display = 'block';
    return;
  }

  const name = formatStudentName(matched.name);
  const roll = String(matched.roll || matched.id || enteredId).trim();
  const section = detectSectionByRoll(roll);

  aiGuessedStudent = { name, roll, section };

  inputStage.style.display = 'none';
  guessLoadingStage.style.display = 'block';

  aiGuessTimer = setTimeout(() => {
    guessLoadingStage.style.display = 'none';
    if (sectionBadge) sectionBadge.textContent = `Section ${section} · ID ${roll}`;
    if (greetingEl) greetingEl.textContent = `আরে তুমি ${name} না?`;
    confirmStage.style.display = 'block';
  }, 2400);
}

function applyGuessedStudentAndSubject(student, subjectKey) {
  if (!student) return;
  const subjectInfo = SUBJECT_CATALOG[subjectKey] || SUBJECT_CATALOG.spl;
  const teacherInfo = subjectInfo.teachers[student.section] || subjectInfo.teachers.A;

  setFieldAndSave('studentName', formatStudentName(student.name));
  setFieldAndSave('studentId', student.roll);
  setFieldAndSave('studentSec', student.section);

  setFieldAndSave('courseCode', subjectInfo.code);
  setFieldAndSave('courseTitle', subjectInfo.title);

  setFieldAndSave('teacherName', teacherInfo.name);
  setFieldAndSave('teacherTitle', teacherInfo.title);
  setFieldAndSave('teacherDept', teacherInfo.dept);

  scheduleRender();
}

function runAiCoverGeneration() {
  if (!aiGuessedStudent) return;

  const subjectSelect = document.getElementById('aiSubjectSelect');
  const chosenSubject = subjectSelect ? subjectSelect.value : 'spl';

  document.getElementById('aiInputStage').style.display = 'none';
  document.getElementById('aiGuessLoadingStage').style.display = 'none';
  document.getElementById('aiConfirmStage').style.display = 'none';
  document.getElementById('aiGeneratingStage').style.display = 'block';

  const statusText = document.getElementById('aiGeneratingText');
  if (statusText) {
    statusText.textContent = `Generating cover for ${formatStudentName(aiGuessedStudent.name)}...`;
  }

  aiGenerationTimer = setTimeout(() => {
    applyGuessedStudentAndSubject(aiGuessedStudent, chosenSubject);
    closeAiCoverAssistant();
  }, 2400);
  function scrollToPreviewAfterGenerate() {
  const previewTarget =
    document.querySelector('.preview-panel') ||
    document.getElementById('previewCanvas');

  if (!previewTarget) return;

  requestAnimationFrame(() => {
    previewTarget.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  });
}

function runAiCoverGeneration() {
  if (!aiGuessedStudent) return;

  const subjectSelect = document.getElementById('aiSubjectSelect');
  const chosenSubject = subjectSelect ? subjectSelect.value : 'spl';

  document.getElementById('aiInputStage').style.display = 'none';
  document.getElementById('aiGuessLoadingStage').style.display = 'none';
  document.getElementById('aiConfirmStage').style.display = 'none';
  document.getElementById('aiGeneratingStage').style.display = 'block';

  const statusText = document.getElementById('aiGeneratingText');
  if (statusText) {
    statusText.textContent = `Generating cover for ${formatStudentName(aiGuessedStudent.name)}...`;
  }

  aiGenerationTimer = setTimeout(() => {
    applyGuessedStudentAndSubject(aiGuessedStudent, chosenSubject);
    closeAiCoverAssistant();
    scrollToPreviewAfterGenerate();
  }, 2400);
}
}

const bkashModal = document.getElementById("bkash-modal");
const bkashCloseBtn = document.getElementById("bkash-close-btn");
const bkashPayBtn = document.getElementById("bkash-pay-btn");
const bkashEnjoyBtn = document.getElementById("bkash-enjoy-btn");
const bkashMainView = document.getElementById("bkash-main-view");
const bkashLoadingView = document.getElementById("bkash-loading-view");
const bkashSuccessView = document.getElementById("bkash-success-view");

function openBkashModal() {
  if (!bkashModal) return;
  bkashMainView.classList.remove("bkash-hidden");
  bkashLoadingView.classList.add("bkash-hidden");
  bkashSuccessView.classList.add("bkash-hidden");
  bkashModal.classList.remove("bkash-hidden");
}

function closeBkashModal() {
  if (bkashModal) bkashModal.classList.add("bkash-hidden");
}

if (bkashCloseBtn) bkashCloseBtn.onclick = closeBkashModal;
if (bkashPayBtn) {
  bkashPayBtn.onclick = () => {
    bkashMainView.classList.add("bkash-hidden");
    bkashLoadingView.classList.remove("bkash-hidden");
    setTimeout(() => {
      bkashLoadingView.classList.add("bkash-hidden");
      bkashSuccessView.classList.remove("bkash-hidden");
      isEecUnlocked = true;
    }, 1500);
  };
}
if (bkashEnjoyBtn) {
  bkashEnjoyBtn.onclick = () => {
    closeBkashModal();
    buildTemplateGrid();
    selectTemplate('t8');
  };
}

function initCoverMaker() {
  loadFormData();
  buildTemplateGrid();
  updateFixedState();
  wireForm();
  wireDownload();
  scheduleRender();
  loadStudentDirectoryList();

  const openBtn = document.getElementById('openAiCoverBtn');
  const closeBtn = document.getElementById('closeAiCoverBtn');
  const guessBtn = document.getElementById('aiGuessBtn');
  const runBtn = document.getElementById('aiGenerateRunBtn');
  const idInputEl = document.getElementById('aiStudentIdInput');

  if (openBtn) openBtn.addEventListener('click', openAiCoverAssistant);
  if (closeBtn) closeBtn.addEventListener('click', closeAiCoverAssistant);
  if (guessBtn) guessBtn.addEventListener('click', guessStudentFromDirectory);
  if (runBtn) runBtn.addEventListener('click', runAiCoverGeneration);
  if (idInputEl) {
    idInputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        guessStudentFromDirectory();
      }
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCoverMaker);
} else {
  initCoverMaker();
}