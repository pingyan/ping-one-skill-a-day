// Security Research Deck Template
// Usage: Customize the SLIDES array below, then run:
//   NODE_PATH=/usr/local/lib/node_modules_global/lib/node_modules node build_deck_template.js

const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.author = "Security Research Team";
pres.title = "Security Research Briefing";

// ── Color Palette ──────────────────────────────────────────
const C = {
  navy:      "1A1F36",
  darkSlate: "242940",
  teal:      "0891B2",
  mint:      "06D6A0",
  amber:     "F59E0B",
  red:       "F87171",
  white:     "FFFFFF",
  offWhite:  "F0F2F8",
  lightGray: "B0B8C9",
  midGray:   "6B7394",
  darkText:  "1E293B",
  cardBg:    "ECEEF5",
};
// ── Helper Functions ───────────────────────────────────────

function darkSlide() {
  const s = pres.addSlide();
  s.background = { color: C.navy };
  return s;
}

function lightSlide() {
  const s = pres.addSlide();
  s.background = { color: C.offWhite };
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0, w: 10, h: 0.06,
    fill: { color: C.teal }
  });
  return s;
}

function addCard(slide, x, y, w, h, opts = {}) {
  slide.addShape(pres.shapes.RECTANGLE, {
    x, y, w, h,
    fill: { color: opts.fill || C.white },
    shadow: { type: "outer", color: "000000", blur: 4, offset: 1, angle: 135, opacity: 0.08 }
  });
  if (opts.accent !== false) {
    slide.addShape(pres.shapes.RECTANGLE, {
      x, y, w: 0.06, h,
      fill: { color: opts.accentColor || C.teal }
    });
  }
}
// ── Slide Builders ─────────────────────────────────────────

function statsSlide(title, subtitle, stats, footerText, notes) {
  const s = darkSlide();
  s.addText(title, {
    x: 0.8, y: 0.3, w: 8, h: 0.6,
    fontSize: 30, fontFace: "Georgia", color: C.white, bold: true, margin: 0
  });
  s.addText(subtitle, {
    x: 0.8, y: 0.9, w: 8, h: 0.35,
    fontSize: 12, fontFace: "Calibri", color: C.midGray, italic: true, margin: 0
  });
  stats.forEach((st, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const sx = 0.8 + col * 3.1;
    const sy = 1.5 + row * 1.95;
    s.addShape(pres.shapes.RECTANGLE, {
      x: sx, y: sy, w: 2.8, h: 1.7,
      fill: { color: C.darkSlate },
      shadow: { type: "outer", color: "000000", blur: 4, offset: 1, angle: 135, opacity: 0.12 }
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x: sx, y: sy, w: 2.8, h: 0.06,
      fill: { color: st.color || C.teal }
    });
    s.addText(st.value, {
      x: sx + 0.25, y: sy + 0.2, w: 2.3, h: 0.7,
      fontSize: 36, fontFace: "Georgia", color: st.color || C.teal, bold: true, margin: 0
    });    s.addText(st.label, {
      x: sx + 0.25, y: sy + 0.95, w: 2.3, h: 0.6,
      fontSize: 12, fontFace: "Calibri", color: C.lightGray, margin: 0
    });
  });
  if (footerText) {
    s.addText(footerText, {
      x: 0.8, y: 5.1, w: 8.4, h: 0.3,
      fontSize: 11, fontFace: "Calibri", color: C.midGray, align: "center", margin: 0
    });
  }
  if (notes) s.notes = notes;
}

function taxonomySlide(title, subtitle, layers, insightText, notes) {
  const s = lightSlide();
  s.addText(title, {
    x: 0.8, y: 0.25, w: 8, h: 0.5,
    fontSize: 28, fontFace: "Georgia", color: C.darkText, bold: true, margin: 0
  });
  s.addText(subtitle, {
    x: 0.8, y: 0.75, w: 8.5, h: 0.3,
    fontSize: 10, fontFace: "Calibri", color: C.midGray, italic: true, margin: 0
  });
  const barH = 0.62;
  const gap = 0.1;
  const startY = 1.2;  layers.forEach((l, i) => {
    const ly = startY + i * (barH + gap);
    s.addShape(pres.shapes.RECTANGLE, {
      x: 0.8, y: ly, w: 8.4, h: barH,
      fill: { color: l.color },
      shadow: { type: "outer", color: "000000", blur: 2, offset: 1, angle: 135, opacity: 0.06 }
    });
    s.addText(l.name, {
      x: 0.95, y: ly + 0.04, w: 1.2, h: 0.25,
      fontSize: 11, fontFace: "Calibri", color: C.white, bold: true, charSpacing: 2, margin: 0
    });
    s.addText(l.threats, {
      x: 0.95, y: ly + 0.3, w: 4.2, h: 0.26,
      fontSize: 10, fontFace: "Calibri", color: C.white, margin: 0
    });
    s.addText(l.signal, {
      x: 5.3, y: ly + 0.06, w: 3.7, h: 0.5,
      fontSize: 9, fontFace: "Calibri", color: C.white, italic: true, margin: 0, transparency: 20
    });
  });
  if (insightText) {
    const insightY = startY + layers.length * (barH + gap) + 0.15;
    addCard(s, 0.8, insightY, 8.4, 0.5, { accentColor: C.amber });
    s.addText(insightText, {
      x: 1.1, y: insightY, w: 8, h: 0.5,
      fontSize: 12, fontFace: "Calibri", color: C.darkText, italic: true, valign: "middle", margin: 0
    });
  }
  if (notes) s.notes = notes;
}
function analysisSlide(title, subtitle, leftCol, rightCol, notes) {
  const s = lightSlide();
  s.addText(title, {
    x: 0.8, y: 0.3, w: 8.4, h: 0.55,
    fontSize: 26, fontFace: "Georgia", color: C.darkText, bold: true, margin: 0
  });
  s.addText(subtitle, {
    x: 0.8, y: 0.85, w: 8, h: 0.35,
    fontSize: 13, fontFace: "Calibri", color: C.midGray, italic: true, margin: 0
  });
  // Left column
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.8, y: 1.45, w: 4.2, h: 3.7,
    fill: { color: C.white },
    shadow: { type: "outer", color: "000000", blur: 4, offset: 1, angle: 135, opacity: 0.08 }
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.8, y: 1.45, w: 4.2, h: 0.06,
    fill: { color: leftCol.headingColor || C.red }
  });
  s.addText(leftCol.heading, {
    x: 1.05, y: 1.65, w: 3.8, h: 0.35,
    fontSize: 18, fontFace: "Georgia", color: leftCol.headingColor || C.red, bold: true, margin: 0
  });
  const leftTextParts = [];
  leftCol.items.forEach((item, i) => {
    if (i > 0) leftTextParts.push({ text: "", options: { breakLine: true, fontSize: 6 } });
    leftTextParts.push({ text: item.bold, options: { bold: true, breakLine: true } });
    leftTextParts.push({ text: item.text, options: { breakLine: true } });
  });  s.addText(leftTextParts, {
    x: 1.05, y: 2.1, w: 3.7, h: 2.8,
    fontSize: 12, fontFace: "Calibri", color: C.darkText, paraSpaceAfter: 2, margin: 0
  });
  // Right column
  s.addShape(pres.shapes.RECTANGLE, {
    x: 5.3, y: 1.45, w: 3.9, h: 3.7,
    fill: { color: C.white },
    shadow: { type: "outer", color: "000000", blur: 4, offset: 1, angle: 135, opacity: 0.08 }
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 5.3, y: 1.45, w: 3.9, h: 0.06,
    fill: { color: rightCol.headingColor || C.teal }
  });
  s.addText(rightCol.heading, {
    x: 5.55, y: 1.65, w: 3.5, h: 0.35,
    fontSize: 18, fontFace: "Georgia", color: rightCol.headingColor || C.teal, bold: true, margin: 0
  });
  rightCol.items.forEach((p, i) => {
    const py = 2.1 + i * 0.58;
    s.addText(p.num, {
      x: 5.55, y: py, w: 0.35, h: 0.45,
      fontSize: 14, fontFace: "Georgia", color: rightCol.headingColor || C.teal, bold: true, margin: 0
    });
    s.addText(p.title, {
      x: 5.95, y: py, w: 2.9, h: 0.22,
      fontSize: 12, fontFace: "Calibri", color: C.darkText, bold: true, margin: 0
    });
    s.addText(p.desc, {
      x: 5.95, y: py + 0.24, w: 2.9, h: 0.28,
      fontSize: 10, fontFace: "Calibri", color: C.midGray, margin: 0
    });  });
  if (notes) s.notes = notes;
}

// ── Export for programmatic use ────────────────────────────
module.exports = {
  pres, C, darkSlide, lightSlide, addCard,
  statsSlide, taxonomySlide, analysisSlide
};

// ── If run directly, build a sample deck ───────────────────
if (require.main === module) {
  statsSlide(
    "The Threat Landscape in Numbers",
    "Source attribution line here",
    [
      { value: "$4.44M", label: "Avg breach cost", color: C.teal },
      { value: "+89%", label: "AI adversary activity YoY", color: C.amber },
      { value: "27s", label: "Fastest breakout time", color: C.red },
      { value: "+540%", label: "Prompt injection growth", color: C.teal },
      { value: "77%", label: "Orgs reporting breaches", color: C.amber },
      { value: "1 in 8", label: "Agentic system breaches", color: C.red },
    ],
    "Additional stats footer",
    "Speaker notes go here"
  );
  const outputPath = process.argv[2] || "./sample_research_deck.pptx";
  pres.writeFile({ fileName: outputPath })
    .then(() => console.log(`✅ Deck saved to ${outputPath}`))
    .catch(e => console.error("❌ Error:", e));
}