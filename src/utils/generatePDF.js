import { jsPDF } from 'jspdf';

const C = {
  navy: [10, 18, 35], ink: [24, 37, 56], muted: [91, 108, 130],
  cyan: [0, 166, 199], violet: [109, 77, 207], pale: [239, 247, 251],
  line: [219, 229, 237], white: [255, 255, 255],
};
const M = 16;
const TOP = 48;
const BOTTOM = 274;

function pdfSafe(value) {
  return String(value).replace(/[\u00a0\u2000-\u200d\u202f]/g, ' ')
    .replace(/[\u2022\u25cf]/g, '-').replace(/[\u2265]/g, '>=')
    .replace(/[\u2264]/g, '<=').replace(/[\u2248]/g, '~')
    .replace(/[\u00d7]/g, 'x').replace(/[\u20b9]/g, 'Rs ')
    .replace(/[\u{1f300}-\u{1faff}]/gu, '')
    .replace(/[^\x20-\x7e]/g, '');
}

function cleanLine(value) {
  return value.replace(/\r/g, '').replace(/^\s*(?:>\s*)?/, '')
    .replace(/^#{1,6}\s*/, '').replace(/\*\*|__/g, '').replace(/(?<!\w)\*|\*(?!\w)/g, '')
    .replace(/`/g, '').replace(/[\u2013\u2014]/g, '-').replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201c\u201d]/g, '"').replace(/\s+$/g, '').trim();
}

function classify(raw, type) {
  const text = cleanLine(raw);
  if (!text || /^[-*_]{3,}$/.test(text)) return null;
  const day = text.match(/^(?:day|din)\s*(\d{1,2})\b\s*[:.\-\u2013\u2014|]?\s*(.*)$/i);
  if (day) return { kind: 'day', number: Number(day[1]), text: day[2] || '' };
  if (/^(weekly tips|tips|important notes|notes|general guidelines|guidelines|nutrition tips|hydration|recovery|shopping list)\s*:?$/i.test(text)) {
    return { kind: 'section', text: text.replace(/:$/, '') };
  }
  if (type === 'diet') {
    const meal = text.match(/^(?:[-*\u2022]\s*)?(breakfast|lunch|dinner|snacks?|pre[- ]workout|post[- ]workout|morning snack|evening snack)\b\s*[:\-\u2013\u2014]?\s*(.*)$/i);
    if (meal) return { kind: 'meal', label: meal[1], text: meal[2] };
    if (/^(?:daily\s+)?(?:total\s+)?(?:calories?|protein|macros?|carbs?|fats?)\b/i.test(text)) return { kind: 'metric', text };
  }
  const heading = /^(?:\d+[.)]\s*)?(?:warm[- ]?up|cool[- ]?down|exercise|rest day|overview|summary|nutrition|meal plan|workout plan)\s*:?$/i;
  if (heading.test(text)) return { kind: 'section', text };
  if (/^#{1,6}\s/.test(raw) || /^\*\*[^*]+\*\*:?$/.test(raw.trim())) return { kind: 'section', text };
  return { kind: 'body', text: text.replace(/^\s*(?:[-*\u2022]|\d+[.)])\s+/, '') };
}

export function parsePlan(plan, type) {
  const lines = String(plan || '').replace(/\r\n?/g, '\n').split('\n');
  const items = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (/^\|.*\|$/.test(line)) {
      const rows = [];
      while (i < lines.length && /^\|.*\|$/.test(lines[i].trim())) {
        const cells = lines[i].trim().slice(1, -1).split('|').map(cleanLine);
        if (!cells.every(cell => /^:?-{3,}:?$/.test(cell))) rows.push(cells);
        i++;
      }
      i--;
      if (rows.length) items.push({ kind: 'table', headers: rows[0], rows: rows.slice(1) });
      continue;
    }
    const item = classify(line, type);
    if (item) items.push(item);
  }
  return items;
}

function setupPage(doc, type, date, continuation = false) {
  const w = doc.internal.pageSize.getWidth();
  doc.setFillColor(...C.white); doc.rect(0, 0, w, 297, 'F');
  doc.setFillColor(...C.navy); doc.rect(0, 0, w, 37, 'F');
  doc.setFillColor(...C.cyan); doc.rect(0, 0, 4, 37, 'F');
  doc.setFillColor(...C.violet); doc.rect(4, 36, w - 4, 1, 'F');
  doc.setFont('helvetica', 'bold'); doc.setFontSize(17); doc.setTextColor(...C.white);
  doc.text('POWER', M, 17); doc.setTextColor(...C.cyan); doc.text('X', M + doc.getTextWidth('POWER'), 17);
  doc.setFontSize(7); doc.setTextColor(160, 183, 204); doc.text('FORGE YOUR LEGEND', M, 24);
  doc.setFontSize(13); doc.setTextColor(...C.white);
  doc.text(type === 'diet' ? 'NUTRITION PLAN' : 'TRAINING PLAN', w - M, 17, { align: 'right' });
  doc.setFont('helvetica', 'normal'); doc.setFontSize(8); doc.setTextColor(160, 183, 204);
  doc.text(continuation ? 'CONTINUED' : date, w - M, 24, { align: 'right' });
}

function drawFooter(doc, page, total, type) {
  const w = doc.internal.pageSize.getWidth();
  doc.setDrawColor(...C.line); doc.line(M, 282, w - M, 282);
  doc.setFont('helvetica', 'normal'); doc.setFontSize(7); doc.setTextColor(...C.muted);
  doc.text(`POWERX GYM  /  ${type === 'diet' ? 'NUTRITION' : 'TRAINING'}`, M, 288);
  doc.text(`${String(page).padStart(2, '0')} / ${String(total).padStart(2, '0')}`, w - M, 288, { align: 'right' });
}

function fitText(doc, text, width, size, minSize = 7.5) {
  let fontSize = size;
  doc.setFontSize(fontSize);
  while (doc.getTextWidth(text) > width && fontSize > minSize) {
    fontSize -= 0.5; doc.setFontSize(fontSize);
  }
  return fontSize;
}

function drawProfile(doc, entries, title) {
  const w = doc.internal.pageSize.getWidth();
  doc.setFont('helvetica', 'bold'); doc.setFontSize(17); doc.setTextColor(...C.ink);
  doc.text(title, M, 51);
  doc.setFont('helvetica', 'normal'); doc.setFontSize(8); doc.setTextColor(...C.muted);
  doc.text('A plan built around your goals and preferences', M, 57);
  const gap = 2.5, boxW = (w - M * 2 - gap * (entries.length - 1)) / entries.length;
  entries.forEach(({ label, value }, i) => {
    const x = M + i * (boxW + gap);
    doc.setFillColor(...C.pale); doc.roundedRect(x, 63, boxW, 20, 2.5, 2.5, 'F');
    doc.setFont('helvetica', 'bold'); doc.setFontSize(6.5); doc.setTextColor(...C.muted);
    doc.text(label.toUpperCase(), x + 3, 69);
    doc.setFont('helvetica', 'bold'); doc.setTextColor(...C.ink);
    let val = pdfSafe(value || '-');
    fitText(doc, val, boxW - 6, 9);
    while (doc.getTextWidth(val) > boxW - 6 && val.length > 4) val = `${val.slice(0, -4)}...`;
    doc.text(val, x + 3, 77);
  });
  return 91;
}

function createRenderer(doc, type, date, startY) {
  let y = startY;
  let stripe = 0;
  const width = doc.internal.pageSize.getWidth() - 2 * M;
  const nextPage = () => { doc.addPage(); setupPage(doc, type, date, true); y = TOP; stripe = 0; };
  const ensure = (height) => { if (y + height > BOTTOM) nextPage(); };

  function day(item) {
    ensure(21);
    y += 3;
    doc.setFillColor(...C.navy); doc.roundedRect(M, y, width, 16, 3, 3, 'F');
    doc.setFillColor(...C.cyan); doc.roundedRect(M, y, 16, 16, 3, 3, 'F');
    doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.setTextColor(...C.white);
    doc.text(String(item.number).padStart(2, '0'), M + 8, y + 10.5, { align: 'center' });
    doc.setFontSize(10); doc.text(`DAY ${item.number}`, M + 21, y + 7);
    if (item.text) {
      doc.setFont('helvetica', 'normal'); doc.setFontSize(8); doc.setTextColor(176, 215, 226);
      const tail = doc.splitTextToSize(pdfSafe(item.text), width - 28)[0];
      doc.text(tail, M + 21, y + 12);
    }
    y += 20; stripe = 0;
  }

  function section(item) {
    ensure(15); y += 3;
    doc.setFillColor(234, 231, 249); doc.roundedRect(M, y, width, 10, 2, 2, 'F');
    doc.setFillColor(...C.violet); doc.rect(M, y, 2, 10, 'F');
    doc.setFont('helvetica', 'bold'); doc.setFontSize(8); doc.setTextColor(...C.violet);
    doc.text(pdfSafe(item.text).toUpperCase(), M + 6, y + 6.7);
    y += 13;
  }

  function row(item) {
    const isMeal = item.kind === 'meal';
    const isMetric = item.kind === 'metric';
    const label = isMeal ? item.label.toUpperCase() : '';
    const value = pdfSafe(isMeal ? item.text || item.label : item.text);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5);
    const textX = M + (isMeal ? 36 : 8);
    const lines = doc.splitTextToSize(value, width - (textX - M) - 7);
    const height = Math.max(isMeal ? 12 : 9, lines.length * 4.8 + 5);
    ensure(height + 1);
    if (stripe % 2 === 0 || isMetric) {
      doc.setFillColor(...(isMetric ? [234, 247, 242] : [247, 250, 252]));
      doc.roundedRect(M, y, width, height, 2, 2, 'F');
    }
    if (isMeal) {
      doc.setFont('helvetica', 'bold'); doc.setFontSize(7); doc.setTextColor(...C.cyan);
      doc.text(pdfSafe(label), M + 4, y + 6.5);
    } else {
      doc.setFillColor(...(isMetric ? [42, 155, 108] : C.cyan));
      doc.circle(M + 4, y + 5.3, 0.9, 'F');
    }
    doc.setFont('helvetica', isMetric ? 'bold' : 'normal'); doc.setFontSize(8.5);
    doc.setTextColor(...(isMetric ? [33, 111, 78] : C.ink));
    doc.text(lines, textX, y + 6.6);
    y += height + 1; stripe++;
  }

  function table(item) {
    const count = Math.max(1, item.headers.length);
    const cellW = width / count;
    const drawTableRow = (cells, header = false, rowIndex = 0) => {
      const wrapped = Array.from({ length: count }, (_, i) => {
        doc.setFont('helvetica', header ? 'bold' : 'normal'); doc.setFontSize(8);
        return doc.splitTextToSize(pdfSafe(cells[i] || ''), cellW - 8);
      });
      const height = Math.max(11, ...wrapped.map(lines => lines.length * 4.6 + 5));
      ensure(height + 1);
      doc.setFillColor(...(header ? C.navy : rowIndex % 2 ? C.white : C.pale));
      doc.rect(M, y, width, height, 'F');
      doc.setDrawColor(...C.line); doc.rect(M, y, width, height, 'S');
      wrapped.forEach((lines, i) => {
        doc.setFont('helvetica', header ? 'bold' : 'normal'); doc.setFontSize(8);
        doc.setTextColor(...(header ? C.white : C.ink));
        doc.text(lines, M + i * cellW + 4, y + 6.5);
      });
      y += height;
    };
    ensure(26); y += 3;
    drawTableRow(item.headers, true);
    item.rows.forEach((cells, i) => drawTableRow(cells, false, i));
    y += 4;
  }

  return { render(items) { for (const item of items) {
    if (item.kind === 'day') day(item);
    else if (item.kind === 'section') section(item);
    else if (item.kind === 'table') table(item);
    else row(item);
  } } };
}

function exportPlan({ type, plan, entries, filename }) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const date = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  setupPage(doc, type, date);
  const title = type === 'diet' ? 'Your Indian Diet Plan' : 'Your Workout Plan';
  const y = drawProfile(doc, entries, title);
  createRenderer(doc, type, date, y).render(parsePlan(plan, type));
  const total = doc.internal.getNumberOfPages();
  for (let page = 1; page <= total; page++) { doc.setPage(page); drawFooter(doc, page, total, type); }
  doc.save(`${filename}_${Date.now()}.pdf`);
}

export function downloadDietPDF({ plan, form }) {
  exportPlan({ type: 'diet', plan, filename: 'PowerX_Diet_Plan', entries: [
    { label: 'Weight', value: `${form.weight} kg` }, { label: 'Height', value: `${form.height} cm` },
    { label: 'Age', value: `${form.age} yr` }, { label: 'Goal', value: form.goal },
    { label: 'Diet', value: form.diet },
  ] });
}

export function downloadWorkoutPDF({ plan, muscles, level, days, goal, equipment }) {
  exportPlan({ type: 'workout', plan, filename: 'PowerX_Workout_Plan', entries: [
    { label: 'Focus', value: muscles }, { label: 'Level', value: level },
    { label: 'Days/week', value: `${days} days` }, { label: 'Goal', value: goal },
    { label: 'Equipment', value: equipment },
  ] });
}
