import { readFile } from "node:fs/promises";
import { PDFDocument } from "pdfkit";

import { professionalEmail } from './contact.js';
const margin = 47;
const bodySize = 10.5;
const afterParagraph = 5;

function paragraphs(markdown) {
  return markdown.trim().split(/\r?\n\s*\r?\n/).filter(Boolean)
    .map(paragraph => paragraph.trim().replace(/\s*\r?\n\s*/g, " "));
}

function writeText(doc, text, options) {
  const runs = text.split(/(\p{Script=Cyrillic}+)/u).filter(Boolean);
  runs.forEach((run, index) => {
    doc.font(/^\p{Script=Cyrillic}/u.test(run) ? "RobotoCyrillic" : "Roboto");
    doc.text(run, { ...options, continued: index < runs.length - 1 });
  });
}

export async function openPortfolioDocument(language, title) {
  const [latin, cyrillic, portrait] = await Promise.all([
    readFile(new URL(import.meta.resolve("@fontsource/roboto/files/roboto-latin-400-normal.woff"))),
    readFile(new URL(import.meta.resolve("@fontsource/roboto/files/roboto-cyrillic-400-normal.woff"))),
    readFile("public/images/cv/retrato.jpg")
  ]);
  const doc = new PDFDocument({
    size: "A4",
    margin,
    lang: language,
    info: { Title: title, Author: "Roberto Freitas" }
  });
  const chunks = [];
  const output = new Promise((resolve, reject) => {
    doc.on("data", chunk => chunks.push(chunk));
    doc.once("end", () => resolve(new Uint8Array(Buffer.concat(chunks))));
    doc.once("error", reject);
  });

  doc.registerFont("Roboto", latin);
  doc.registerFont("RobotoCyrillic", cyrillic);
  return { doc, output, portrait };
}

export function appendCv(doc, biography, cv, portrait) {
  doc.font("Roboto").fontSize(19).text("Roberto Freitas");
  doc.moveDown(0.2);
  doc.fontSize(10).text(professionalEmail, {link:'mailto:'+professionalEmail});
  doc.moveDown(0.8);

  const portraitSize = 106;
  const portraitY = doc.y;
  const portraitX = doc.page.width - margin - portraitSize;
  doc.save().rect(portraitX, portraitY, portraitSize, portraitSize).clip()
    .image(portrait, portraitX, portraitY, { cover: [portraitSize, portraitSize], align: "center", valign: "center" })
    .restore();

  doc.x = margin;
  doc.y = portraitY;
  doc.fontSize(bodySize);
  for (const paragraph of paragraphs(biography)) {
    writeText(doc, paragraph, { width: portraitX - margin - 14, align: "justify", lineGap: 2 });
    doc.y += afterParagraph;
  }
  doc.y = Math.max(doc.y, portraitY + portraitSize);

  for (const block of paragraphs(cv)) {
    const heading = /^(##|###) (.+)$/.exec(block);
    if (heading) {
      if (doc.y + 48 > doc.page.height - margin) doc.addPage();
      const section = heading[1] === "##";
      doc.y += section ? 13 : 7;
      doc.fontSize(section ? 14 : 11);
      writeText(doc, heading[2], {});
      doc.y += afterParagraph;
    } else {
      doc.fontSize(bodySize);
      writeText(doc, block, { lineGap: 2 });
      doc.y += afterParagraph;
    }
  }
}

export async function createCvPdf(language, biography, cv) {
  const { doc, output, portrait } = await openPortfolioDocument(language, "CV — Roberto Freitas");
  appendCv(doc, biography, cv, portrait);
  doc.end();
  return output;
}
