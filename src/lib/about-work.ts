import figures from "../data/about-work-figures.json";
import works from "../data/works.json";

import {translate,type Language} from './site';
export type EssayLanguage = Language;
export interface EssayFigureGroup {
  work: string;
  captionPt: string;
  captionEnSuffix?: string;
  images: { src: string; width: number; height: number; columnWidth: number }[];
}

export const coverFigure: EssayFigureGroup = figures.cover;

export const essayPdfNames = {
  es: "roberto-freitas-ensayo-bio-cv",
  fr: "roberto-freitas-essai-bio-cv",
  pt: "roberto-freitas-ensaio-bio-cv",
  en: "roberto-freitas-essay-bio-cv",
};

export function essayCaption(group: EssayFigureGroup, lang: EssayLanguage) {
  if (lang === "pt") return group.captionPt;
  if (lang !== "en") return translate(group.captionPt,lang);
  const work = works.find(work => work.id === group.work);
  if (!work) throw new Error(`Obra ausente para a legenda do ensaio: ${group.work}`);
  return `${work.titleEn || work.title}${group.captionEnSuffix ?? ""}`;
}

export function parseEssay(source: string) {
  const titleEnd = source.indexOf("\n");
  const title = source.slice(0, titleEnd).replace(/^#\s+/, "");
  const bibliography = /<details class="essay-bibliography">\s*<summary>([^<]+)<\/summary>\s*([\s\S]+?)\s*<\/details>\s*$/.exec(source);
  if (!bibliography) throw new Error("Bibliografia do ensaio ausente.");

  const body = source.slice(titleEnd, bibliography.index).trim();
  const blocks = body.split(/^<!-- figure:([a-z-]+) -->$/m).map((part, index) => {
    if (index % 2 === 0) return { type: "text" as const, markdown: part.trim() };
    const group: EssayFigureGroup | undefined = figures[part as keyof typeof figures];
    if (!group) throw new Error(`Figura do ensaio sem dados: ${part}`);
    return { type: "figure" as const, group };
  });

  return { title, blocks, bibliography: { title: bibliography[1], markdown: bibliography[2] } };
}
