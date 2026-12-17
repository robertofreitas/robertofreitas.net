import type { APIRoute, GetStaticPaths } from "astro";
import { rawContent as portugueseEssay } from "../../content/about-work/pt.md";
import { rawContent as englishEssay } from "../../content/about-work/en.md";
import { rawContent as portugueseBio } from "../../content/cv/bio-pt.md";
import { rawContent as englishBio } from "../../content/cv/bio-en.md";
import { rawContent as portugueseCV } from "../../content/cv/pt.md";
import { rawContent as englishCV } from "../../content/cv/en.md";
import { essayPdfNames, parseEssay } from "../../lib/about-work";
import { createEssayPortfolioPdf } from "../../lib/essay-pdf.js";

import {rawContent as bioes} from "../../content/cv/bio-es.md";
import {rawContent as biofr} from "../../content/cv/bio-fr.md";
import {rawContent as cves} from "../../content/cv/es.md";
import {rawContent as cvfr} from "../../content/cv/fr.md";
import {rawContent as essayes} from "../../content/about-work/es.md";
import {rawContent as essayfr} from "../../content/about-work/fr.md";
export const getStaticPaths: GetStaticPaths = () => [
  { params: { filename: essayPdfNames.es }, props: { lang: "es", essay: essayes(), biography: bioes(), cv: cves() } },
  { params: { filename: essayPdfNames.fr }, props: { lang: "fr", essay: essayfr(), biography: biofr(), cv: cvfr() } },
  {
    params: { filename: essayPdfNames.pt },
    props: { lang: "pt", essay: portugueseEssay(), biography: portugueseBio(), cv: portugueseCV() }
  },
  {
    params: { filename: essayPdfNames.en },
    props: { lang: "en", essay: englishEssay(), biography: englishBio(), cv: englishCV() }
  }
];

export const GET: APIRoute = async ({ params, props }) => {
  const pdf = await createEssayPortfolioPdf(props.lang, parseEssay(props.essay), props.biography, props.cv);

  return new Response(pdf, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${params.filename}.pdf"`
    }
  });
};
