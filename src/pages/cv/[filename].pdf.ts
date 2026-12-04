import type { APIRoute, GetStaticPaths } from "astro";
import * as portugueseBio from "../../content/cv/bio-pt.md";
import * as englishBio from "../../content/cv/bio-en.md";
import * as portugueseCV from "../../content/cv/pt.md";
import * as englishCV from "../../content/cv/en.md";
import { createCvPdf } from "../../lib/cv-pdf.js";

export const getStaticPaths: GetStaticPaths = () => [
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
