import type { APIRoute, GetStaticPaths } from "astro";
import * as portugueseBio from "../../content/cv/bio-pt.md";
import * as englishBio from "../../content/cv/bio-en.md";
import * as portugueseCV from "../../content/cv/pt.md";
import * as englishCV from "../../content/cv/en.md";
import { createCvPdf } from "../../lib/cv-pdf.js";

import {rawContent as bioes} from "../../content/cv/bio-es.md";
import {rawContent as biofr} from "../../content/cv/bio-fr.md";
import {rawContent as cves} from "../../content/cv/es.md";
import {rawContent as cvfr} from "../../content/cv/fr.md";
export const getStaticPaths: GetStaticPaths = () => [
  { params: { filename: "roberto-freitas-cv-es" }, props: { language: "es", biography: bioes(), cv: cves() } },
  { params: { filename: "roberto-freitas-cv-fr" }, props: { language: "fr", biography: biofr(), cv: cvfr() } },
  {
    params: { filename: "roberto-freitas-cv-pt" },
    props: { language: "pt-BR", biography: portugueseBio.rawContent(), cv: portugueseCV.rawContent() }
  },
  {
    params: { filename: "roberto-freitas-cv-en" },
    props: { language: "en", biography: englishBio.rawContent(), cv: englishCV.rawContent() }
  }
];

export const GET: APIRoute = async ({ params, props }) => {
  const pdf = await createCvPdf(props.language, props.biography, props.cv);

  return new Response(pdf, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${params.filename}.pdf"`
    }
  });
};
