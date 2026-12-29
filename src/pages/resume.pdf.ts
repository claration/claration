import type { APIRoute } from "astro";
import { renderResume } from "@/code/resume";
import normal from "../../public/fonts/AtkinsonHyperlegible-Regular.ttf?inline";
import bold from "../../public/fonts/AtkinsonHyperlegible-Bold.ttf?inline";

export const GET: APIRoute = ({ url }) => {
    const pdf = renderResume(url.searchParams, {
        normal: normal.split(",")[1],
        bold: bold.split(",")[1],
    });
    return new Response(pdf, { headers: { "Content-Type": "application/pdf" } });
};
