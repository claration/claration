import { renderResume } from "../src/code/resume";

interface Context {
    request: Request;
    env: { ASSETS: { fetch(url: string): Promise<Response> } };
    next(): Promise<Response>;
}

export async function onRequestGet({ request, env, next }: Context) {
    const url = new URL(request.url);
    if (!url.search) return next();

    async function font(style: string) {
        const path = `/fonts/AtkinsonHyperlegible-${style}.ttf`;
        const response = await env.ASSETS.fetch(new URL(path, url).href);
        if (!response.ok) throw new Error(`Missing font: ${path}`);
        const bytes = new Uint8Array(await response.arrayBuffer());
        return btoa(String.fromCharCode(...bytes));
    }

    const [normal, bold] = await Promise.all([font("Regular"), font("Bold")]);
    const pdf = renderResume(url.searchParams, { normal, bold });
    return new Response(pdf, {
        headers: {
            "Content-Type": "application/pdf",
            "Content-Disposition": 'inline; filename="resume.pdf"',
            "Cache-Control": "private, no-store",
        },
    });
}
