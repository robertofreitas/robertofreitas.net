import type { APIRoute, GetStaticPaths } from "astro";
import { rawContent as portugueseEssay } from "../../content/about-work/pt.md";
import { rawContent as englishEssay } from "../../content/about-work/en.md";
import { rawContent as portugueseBio } from "../../content/cv/bio-pt.md";
import { rawContent as englishBio } from "../../content/cv/bio-en.md";
import { rawContent as portugueseCV } from "../../content/cv/pt.md";
import { rawContent as englishCV } from "../../content/cv/en.md";
import { essayPdfNames, parseEssay } from "../../lib/about-work";
import { createEssayPortfolioPdf } from "../../lib/essay-pdf.js";

export const getStaticPaths: GetStaticPaths = () => [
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
