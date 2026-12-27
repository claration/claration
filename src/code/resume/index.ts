import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { jsPDF } from "jspdf";
import { parseBlocks, type Block } from "./blocks";
import regular from "../../../public/fonts/AtkinsonHyperlegible-Regular.ttf?inline";
import bold from "../../../public/fonts/AtkinsonHyperlegible-Bold.ttf?inline";
import Resume from "@/components/resume/Resume.astro";

const FONT_SCALE = 0.9;

const fontSize = {
    name: 36 * FONT_SCALE,
    subtitle: 16 * FONT_SCALE,
    entry: 13 * FONT_SCALE,
    body: 12 * FONT_SCALE,
    detail: 11 * FONT_SCALE,
};

const ink = "#182738";
const accent = "#08675f";
const muted = "#506073";
const margin = 52;

export async function renderResume(request: Request) {
    const container = await AstroContainer.create();
    const html = await container.renderToString(Resume, { request });
    const blocks = parseBlocks(html);
    const pdf = new jsPDF({ unit: "pt", format: "letter", compress: true });
    const { width, height } = pdf.internal.pageSize;
    const right = width - margin;
    const column = right - margin;
    const subtitleX = margin + column * 0.3;
    let y = margin;

    for (const [style, data] of Object.entries({ normal: regular, bold })) {
        const file = `Atkinson-${style}.ttf`;
        pdf.addFileToVFS(file, data.split(",")[1]);
        pdf.addFont(file, "Atkinson", style);
    }

    function reserve(space: number) {
        if (y + space > height - margin) {
            pdf.addPage();
            y = margin;
        }
    }

    function rule(color: string, thickness: number) {
        pdf.setDrawColor(color)
            .setLineWidth(thickness)
            .line(margin, y, right, y);
    }

    function write(
        text: string,
        size = fontSize.body,
        color = ink,
        style = "normal",
        {
            href,
            left = margin,
            maxWidth = right - left,
            marker,
        }: {
            href?: string;
            maxWidth?: number;
            marker?: string;
            left?: number;
        } = {}
    ) {
        if (!text) return;
        pdf.setFont("Atkinson", style).setFontSize(size).setTextColor(color);
        const leading = size * 1.4;
        const indent = marker ? 20 : 0;

        for (const line of pdf.splitTextToSize(text, maxWidth - indent)) {
            reserve(leading);
            const x = left + indent;
            if (marker) {
                pdf.text(marker, x - 6, y + size, { align: "right" });
                marker = undefined;
            }
            pdf.text(line, x, y + size);
            if (href) {
                pdf.link(x, y, pdf.getTextWidth(line), leading, {
                    url: href,
                });
            }
            y += leading;
        }
    }

    function entry({
        text: title,
        subtitle,
        detail,
        href,
    }: Extract<Block, { kind: "entry" }>) {
        const titleWidth = pdf
            .setFont("Atkinson", "bold")
            .setFontSize(fontSize.entry)
            .getTextWidth(title);
        pdf.setFont("Atkinson", "normal")
            .setFontSize(fontSize.detail)
            .setTextColor(muted);
        const titleEnd = margin + titleWidth;
        const detailStart = right - (detail ? pdf.getTextWidth(detail) : 0);
        const gap = detailStart - titleEnd;
        const baseline = y + fontSize.entry;
        const inlineSubtitle =
            subtitle &&
            titleEnd + 7 <= subtitleX &&
            subtitleX + pdf.getTextWidth(subtitle) + 7 <= detailStart;

        if (detail && gap >= 14) {
            pdf.text(detail, right, baseline, { align: "right" });
        }
        if (inlineSubtitle) {
            pdf.text(subtitle, subtitleX, baseline);
        }
        write(title, fontSize.entry, href ? accent : ink, "bold", { href });
        if (subtitle && !inlineSubtitle) {
            write(subtitle, fontSize.detail, muted, "normal", {
                left: subtitleX,
            });
        }
        if (detail && gap < 14) write(detail, fontSize.detail, muted);
    }

    const contacts = blocks.filter(block => block.kind === "contact");
    pdf.setFont("Atkinson", "normal")
        .setFontSize(fontSize.detail)
        .setTextColor(muted);
    const contactWidth = Math.min(
        column * 0.4,
        Math.max(0, ...contacts.map(({ text }) => pdf.getTextWidth(text))) + 1
    );
    const leftWidth = contacts.length ? column - contactWidth - 24 : column;
    let contactY = margin + 24;
    for (const { text } of contacts) {
        for (const line of pdf.splitTextToSize(text, contactWidth)) {
            pdf.text(line, right, contactY + fontSize.detail, {
                align: "right",
            });
            contactY += 16 * FONT_SCALE;
        }
    }

    const name = blocks.find(block => block.kind === "name")?.text;
    if (name) {
        pdf.setProperties({ title: `${name} — Resume`, author: name });
        y += 10;
        write(name, fontSize.name, ink, "bold", { maxWidth: leftWidth });
    }
    const subtitles = blocks.filter(block => block.kind === "subtitle");
    for (const [index, { text }] of subtitles.entries()) {
        if (index) y += 6;
        write(text, fontSize.subtitle, accent, "normal", {
            maxWidth: leftWidth,
        });
    }
    if (contacts.length) y = Math.max(y, contactY);

    for (const [index, block] of blocks.entries()) {
        const previous = blocks[index - 1]?.kind;
        const { text } = block;
        switch (block.kind) {
            case "section":
                y += 10;
                reserve(86 * FONT_SCALE);
                write(text.toUpperCase(), fontSize.detail, accent, "bold");
                y += 5;
                rule("#ccd9d7", 1);
                break;
            case "entry":
                y += 4;
                const space = blocks[index + 1]?.kind === "paragraph" ? 54 : 36;
                reserve(space * FONT_SCALE);
                entry(block);
                break;
            case "paragraph":
                if (previous !== "entry") y += previous === "section" ? 12 : 6;
                write(text, fontSize.body, ink, "normal", {
                    marker: block.marker,
                });
                break;
        }
    }
    return pdf.output("arraybuffer");
}
