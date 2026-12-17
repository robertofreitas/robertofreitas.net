import { readFile } from "node:fs/promises";
import sharp from "sharp";
import { coverFigure, essayCaption } from "./about-work";
import { appendCv, openPortfolioDocument } from "./cv-pdf.js";

const bodySize = 9.75;
const titleSize = 12.75;
const captionSize = 9;

function styledWords(doc, text) {
  const segments = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).filter(Boolean);
  const words = [];
  let runs = [];
  for (const segment of segments) {
    const bold = segment.startsWith("**");
    const italic = !bold && segment.startsWith("*");
    const value = bold ? segment.slice(2, -2) : italic ? segment.slice(1, -1) : segment;
    const font = bold ? "EssayBold" : italic ? "EssayItalic" : "Roboto";
    doc.font(font);
    for (const item of value.split(/(\s+)/).filter(Boolean)) {
      if (/^\s/.test(item)) {
        if (runs.length) words.push(runs);
        runs = [];
      } else {
        runs.push({ text: item, font, width: doc.widthOfString(item) });
      }
    }
  }
  if (runs.length) words.push(runs);
  return words.map(runs => ({ runs, width: runs.reduce((width, run) => width + run.width, 0) }));
}

function writeMarkdownLine(doc, text, indent, width, justify) {
  const space = doc.font("Roboto").widthOfString(" ");
  let line = [];
  let lineWidth = 0;

  function writeLine(lastLine) {
    if (!line.length) return;
    const lineHeight = bodySize * 1.48;
    ensureSpace(doc, lineHeight);
    const y = doc.y;
    let x = doc.page.margins.left + indent;
    const spacing = justify && !lastLine && line.length > 1
      ? (width - lineWidth) / (line.length - 1) + space
      : space;

    for (const word of line) {
      for (const run of word.runs) {
        doc.font(run.font).text(run.text, x, y, { lineBreak: false });
        x += run.width;
      }
      x += spacing;
    }
    doc.y = y + lineHeight;
    line = [];
    lineWidth = 0;
  }

  for (const word of styledWords(doc, text)) {
    if (line.length && lineWidth + space + word.width > width) writeLine(false);
    lineWidth += word.width + (line.length ? space : 0);
    line.push(word);
  }
  writeLine(true);
}

function ensureSpace(doc, height) {
  if (doc.y + height > doc.page.height - doc.page.margins.bottom) doc.addPage();
}

function writeParagraphs(doc, markdown) {
  const { left, right } = doc.page.margins;
  const width = doc.page.width - left - right;
  for (const paragraph of markdown.split(/\r?\n\s*\r?\n/).filter(Boolean)) {
    const lines = paragraph.trim().split(/\\\r?\n| {2}\r?\n/);
    const verse = lines.length > 1;
    const indent = verse ? 13 : 0;
    doc.fontSize(bodySize);
    ensureSpace(doc, (verse ? lines.length : 2) * 15);
    for (const line of lines) {
      writeMarkdownLine(doc, line.replace(/\r?\n/g, " "), indent, width - indent, !verse);
    }
    doc.x = left;
    doc.y += 8;
  }
}

function writeFigure(doc, group, lang, images) {
  const { left, right } = doc.page.margins;
  const width = doc.page.width - left - right;
  const caption = essayCaption(group, lang);
  const gap = group.images.length === 3 ? 9 : 4.5;
  doc.font("Roboto").fontSize(captionSize);

  const ratios = group.images.map(image => image.width / image.height);
  const photoWidth = group.images.length === 1
    ? Math.min(width, Math.max(width * group.images[0].columnWidth / 100, doc.widthOfString(caption)))
    : width;
  const photoHeight = (photoWidth - gap * (ratios.length - 1)) / ratios.reduce((a, b) => a + b, 0);
  const captionHeight = doc.heightOfString(caption, { width: photoWidth });
  ensureSpace(doc, photoHeight + captionHeight + 20);

  const top = doc.y;
  let x = left;
  for (const [index, photo] of group.images.entries()) {
    const currentWidth = photoHeight * ratios[index];
    doc.image(images.get(photo.src), x, top, { width: currentWidth });
    x += currentWidth + gap;
  }
  doc.fillColor("#555").text(caption, left, top + photoHeight + 5, {
    width: photoWidth,
    link: `https://robertofreitas.net/works/#${group.work}`
  });
  doc.fillColor("#161616");
  doc.y += 15;
}

export async function createEssayPortfolioPdf(lang, essay, biography, cv) {
  const groups = [coverFigure, ...essay.blocks.filter(block => block.type === "figure").map(block => block.group)];
  const paths = [...new Set(groups.flatMap(group => group.images.map(photo => photo.src)))];
  const [document, italic, bold, photoFiles] = await Promise.all([
    openPortfolioDocument(lang === "pt" ? "pt-BR" : lang === "en" ? "en-GB" : lang, `${essay.title} — Roberto Freitas`),
    readFile(new URL(import.meta.resolve("@fontsource/roboto/files/roboto-latin-400-italic.woff"))),
    readFile(new URL(import.meta.resolve("@fontsource/roboto/files/roboto-latin-700-normal.woff"))),
    Promise.all(paths.map(async path => {
      const file = await readFile(`public${path}`);
      return path.endsWith(".webp") ? sharp(file).jpeg({ quality: 92 }).toBuffer() : file;
    }))
  ]);
  const { doc, output, portrait } = document;
  doc.registerFont("EssayItalic", italic);
  doc.registerFont("EssayBold", bold);
  const images = new Map(paths.map((path, index) => [path, doc.openImage(photoFiles[index])]));

  doc.fillColor("#161616").font("Roboto").fontSize(titleSize).text(essay.title);
  doc.y += 22;
  writeFigure(doc, coverFigure, lang, images);
  doc.y += 12;

  for (const block of essay.blocks) {
    if (block.type === "figure") writeFigure(doc, block.group, lang, images);
    else writeParagraphs(doc, block.markdown);
  }

  ensureSpace(doc, 60);
  doc.y += 12;
  doc.font("Roboto").fontSize(9.75).text(essay.bibliography.title);
  doc.y += 8;
  writeParagraphs(doc, essay.bibliography.markdown);

  doc.addPage();
  doc.fillColor("#161616");
  appendCv(doc, biography, cv, portrait);
  doc.end();
  return output;
}
