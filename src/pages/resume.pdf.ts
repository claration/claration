import type { APIRoute } from "astro";
import { renderResume } from "@/code/resume";

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
    const pdf = await renderResume(request);

    return new Response(pdf, {
        headers: {
            "Content-Type": "application/pdf",
            "Content-Disposition": 'inline; filename="resume.pdf"',
            "Cache-Control": "private, no-store",
        },
    });
};
