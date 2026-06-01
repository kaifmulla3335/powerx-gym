import jsPDF from 'jspdf';

// ── Colors — white background, dark text ──────────────────────────────────
const CYAN      = [0, 150, 180];
const VIOLET    = [100, 40, 200];
const PAGE_BG   = [255, 255, 255];
const HEADER_BG = [8, 12, 24];
const CARD_BG   = [240, 247, 252];
const SECTION_BG= [232, 244, 250];
const TEXT_DARK = [20, 30, 48];
const TEXT_MID  = [60, 80, 110];
const TEXT_CYAN = [0, 130, 160];
const GRAY_LINE = [210, 218, 230];

function fillPage(doc) {
  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();
  doc.setFillColor(...PAGE_BG);
  doc.rect(0, 0, W, H, 'F');
}

function drawHeader(doc, title, subtitle) {
  const W = doc.internal.pageSize.getWidth();
  doc.setFillColor(...HEADER_BG);
  doc.rect(0, 0, W, 40, 'F');
  doc.setFillColor(...CYAN);
  doc.rect(0, 0, 4, 40, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(255, 255, 255);
  doc.text('POWER', 14, 18);
  doc.setTextColor(34, 211, 238);
  doc.text('X', 14 + doc.getTextWidth('POWER'), 18);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(100, 116, 139);
  doc.text('FORGE YOUR LEGEND', 14, 26);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(34, 211, 238);
  doc.text(title, W - 12, 17, { align: 'right' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text(subtitle, W - 12, 25, { align: 'right' });
  doc.setDrawColor(34, 211, 238);
  doc.setLineWidth(0.8);
  doc.line(0, 40, W * 0.5, 40);
  doc.setDrawColor(123, 47, 255);
  doc.line(W * 0.5, 40, W, 40);
}

function drawFooter(doc, pageNum, totalPages) {
  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();
  doc.setFillColor(245, 248, 252);
  doc.rect(0, H - 14, W, 14, 'F');
  doc.setDrawColor(...GRAY_LINE);
  doc.setLineWidth(0.4);
  doc.line(0, H - 14, W, H - 14);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...TEXT_MID);
  doc.text('PowerX Gym · Shiroli Pulachi, Kolhapur 416122', 10, H - 5);
  doc.text(`Page ${pageNum} of ${totalPages}`, W - 10, H - 5, { align: 'right' });
}

function drawMetaBadges(doc, badges, y) {
  const W  = doc.internal.pageSize.getWidth();
  const bW = (W - 20) / badges.length;
  badges.forEach((b, i) => {
    const bx = 10 + i * bW;
    doc.setFillColor(...CARD_BG);
    doc.roundedRect(bx, y, bW - 2, 16, 2, 2, 'F');
    doc.setDrawColor(0, 150, 180);
    doc.setLineWidth(0.4);
    doc.roundedRect(bx, y, bW - 2, 16, 2, 2, 'S');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6);
    doc.setTextColor(...TEXT_MID);
    doc.text(b.label, bx + (bW - 2) / 2, y + 5.5, { align: 'center' });
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...TEXT_CYAN);
    const val = String(b.val).length > 14 ? String(b.val).slice(0, 14) + '…' : String(b.val);
    doc.text(val, bx + (bW - 2) / 2, y + 12, { align: 'center' });
  });
  return y + 22;
}

function addSectionTitle(doc, text, y) {
  const W = doc.internal.pageSize.getWidth();
  doc.setFillColor(...SECTION_BG);
  doc.roundedRect(10, y, W - 20, 10, 2, 2, 'F');
  doc.setFillColor(...CYAN);
  doc.roundedRect(10, y, 3, 10, 1, 1, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...TEXT_CYAN);
  const clean = text.replace(/^#+\s*/, '').toUpperCase();
  doc.text(clean, 17, y + 7);
  return y + 15;
}

function addBulletLine(doc, text, x, y, textColor = TEXT_DARK, dotColor = CYAN) {
  const W = doc.internal.pageSize.getWidth();
  doc.setFillColor(...dotColor);
  doc.circle(x - 3, y - 1.5, 1, 'F');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...textColor);
  const lines = doc.splitTextToSize(text, W - x - 10);
  doc.text(lines, x, y);
  return y + lines.length * 5 + 2;
}

function checkPageBreak(doc, y, needed = 20) {
  const H = doc.internal.pageSize.getHeight();
  if (y + needed > H - 18) {
    doc.addPage();
    fillPage(doc);
    drawHeader(doc, doc._headerTitle, doc._headerSub);
    return 50;
  }
  return y;
}

export function downloadWorkoutPDF({ plan, muscles, level, days, goal, equipment }) {
  const doc  = new jsPDF({ unit: 'mm', format: 'a4' });
  const date = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  doc._headerTitle = 'WORKOUT PLAN';
  doc._headerSub   = `Generated · ${date}`;
  fillPage(doc);
  drawHeader(doc, 'WORKOUT PLAN', `Generated · ${date}`);
  let y = 48;
  y = drawMetaBadges(doc, [
    { label: 'FOCUS',     val: muscles    },
    { label: 'LEVEL',     val: level      },
    { label: 'DAYS/WEEK', val: `${days}x` },
    { label: 'GOAL',      val: goal       },
    { label: 'EQUIPMENT', val: equipment  },
  ], y);
  const sections  = plan.split(/\n(?=DAY \d|WEEKLY TIPS)/i);
  const dayBlocks = sections.filter(s => /^DAY \d/i.test(s));
  const tipsBlock = sections.find(s => /^WEEKLY TIPS/i.test(s));
  dayBlocks.forEach(block => {
    const lines     = block.trim().split('\n');
    const exercises = lines.slice(1).filter(l => l.trim());
    y = checkPageBreak(doc, y, 35);
    y = addSectionTitle(doc, lines[0], y);
    exercises.forEach(ex => {
      y = checkPageBreak(doc, y, 10);
      y = addBulletLine(doc, ex.replace(/^\d+\.\s*/, '').trim(), 18, y, TEXT_DARK, CYAN);
    });
    y += 4;
  });
  if (tipsBlock) {
    const tips = tipsBlock.split('\n').filter(l => l.trim().startsWith('-')).map(l => l.replace(/^-\s*/, ''));
    if (tips.length > 0) {
      y = checkPageBreak(doc, y, 35);
      y = addSectionTitle(doc, 'Weekly Tips', y);
      tips.forEach(tip => {
        y = checkPageBreak(doc, y, 10);
        y = addBulletLine(doc, tip, 18, y, TEXT_DARK, VIOLET);
      });
    }
  }
  const total = doc.internal.getNumberOfPages();
  for (let i = 1; i <= total; i++) { doc.setPage(i); drawFooter(doc, i, total); }
  doc.save(`PowerX_Workout_Plan_${Date.now()}.pdf`);
}

export function downloadDietPDF({ plan, form }) {
  const doc  = new jsPDF({ unit: 'mm', format: 'a4' });
  const date = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  doc._headerTitle = 'DIET PLAN';
  doc._headerSub   = `Generated · ${date}`;
  fillPage(doc);
  drawHeader(doc, 'DIET PLAN', `Generated · ${date}`);
  let y = 48;
  y = drawMetaBadges(doc, [
    { label: 'WEIGHT', val: `${form.weight}kg` },
    { label: 'HEIGHT', val: `${form.height}cm` },
    { label: 'AGE',    val: `${form.age}yr`    },
    { label: 'GOAL',   val: form.goal          },
    { label: 'DIET',   val: form.diet          },
  ], y);
  const rawDays = plan.split(/\n(?=#{0,3}\s*Day \d)/i).filter(s => s.trim());
  rawDays.forEach(block => {
    const lines    = block.trim().split('\n');
    const dayTitle = lines[0].replace(/^#+\s*/, '');
    const content  = lines.slice(1).filter(l => l.trim());
    y = checkPageBreak(doc, y, 40);
    y = addSectionTitle(doc, dayTitle, y);
    content.forEach(line => {
      if (!line.trim()) return;
      y = checkPageBreak(doc, y, 12);
      const clean = line.replace(/\*\*/g, '').replace(/^[-•]\s*/, '').trim();
      if (!clean) return;
      const isMealHeader = /^(Breakfast|Lunch|Dinner|Snacks?|Morning|Evening)/i.test(clean);
      const isSummary    = /^(Daily calories|Protein intake)/i.test(clean);
      if (isMealHeader) {
        y += 1;
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(9);
        doc.setTextColor(...TEXT_CYAN);
        const W = doc.internal.pageSize.getWidth();
        const parts = doc.splitTextToSize(clean, W - 24);
        doc.text(parts, 14, y);
        y += parts.length * 5 + 1;
      } else if (isSummary) {
        y = addBulletLine(doc, clean, 18, y, [30, 120, 60], [34, 150, 80]);
      } else {
        y = addBulletLine(doc, clean, 18, y, TEXT_MID, [100, 140, 180]);
      }
    });
    y += 5;
  });
  const total = doc.internal.getNumberOfPages();
  for (let i = 1; i <= total; i++) { doc.setPage(i); drawFooter(doc, i, total); }
  doc.save(`PowerX_Diet_Plan_${Date.now()}.pdf`);
}