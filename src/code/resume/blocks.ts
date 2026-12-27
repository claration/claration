import { HTMLElement, NodeType, parse } from "node-html-parser";

export type Block =
    | {
          kind: "name" | "section" | "subtitle" | "contact" | "paragraph";
          text: string;
          marker?: string;
      }
    | {
          kind: "entry";
          text: string;
          subtitle?: string;
          detail?: string;
          href?: string;
      };

const boundaries = new Set([
    "P",
    "DIV",
    "SECTION",
    "ARTICLE",
    "HEADER",
    "FOOTER",
    "MAIN",
    "ASIDE",
    "UL",
    "OL",
    "LI",
    "BLOCKQUOTE",
    "HR",
    "ADDRESS",
    "H1",
    "H2",
    "H3",
    "H4",
    "H5",
    "H6",
]);

export function parseBlocks(html: string): Block[] {
    const blocks: Block[] = [];
    let pending = "";
    let marker = "";

    function flush(kind: "paragraph" | "subtitle" | "contact") {
        const text = pending.replace(/ *\n */g, "\n").trim();
        pending = "";
        if (!text) return;
        blocks.push({ kind, text, marker: marker || undefined });
        marker = "";
    }

    function walk(
        parent: HTMLElement,
        kind: "paragraph" | "subtitle" | "contact"
    ) {
        let number = Number(parent.getAttribute("start") ?? 1);
        for (const node of parent.childNodes) {
            if (node.nodeType === NodeType.TEXT_NODE) {
                pending += node.text.replace(/\s+/g, " ");
                continue;
            }
            if (!(node instanceof HTMLElement)) continue;
            const tag = node.tagName;
            if (
                ["STYLE", "SCRIPT", "TEMPLATE"].includes(tag) ||
                node.hasAttribute("data-subtitle") ||
                node.hasAttribute("data-detail")
            )
                continue;
            if (tag === "BR") {
                pending += "\n";
                continue;
            }

            const boundary = boundaries.has(tag);
            if (boundary) flush(kind);
            if (tag === "H1" || tag === "H2" || tag === "H3") {
                const text = node.text.replace(/\s+/g, " ").trim();
                if (tag === "H3") {
                    const entryField = (attribute: string) =>
                        parent.children
                            .find(child => child.hasAttribute(attribute))
                            ?.text.replace(/\s+/g, " ")
                            .trim();
                    blocks.push({
                        kind: "entry",
                        text,
                        href: node.querySelector("a")?.getAttribute("href"),
                        subtitle: entryField("data-subtitle"),
                        detail: entryField("data-detail"),
                    });
                } else {
                    blocks.push({
                        kind: tag === "H1" ? "name" : "section",
                        text,
                    });
                }
                continue;
            }

            if (tag === "LI")
                marker = parent.tagName === "OL" ? `${number++}.` : "•";
            const childKind =
                tag === "HEADER"
                    ? "subtitle"
                    : tag === "ADDRESS"
                      ? "contact"
                      : kind;
            walk(node, childKind);
            if (boundary) flush(childKind);
            if (tag === "LI") marker = "";
        }
    }

    walk(parse(html), "paragraph");
    flush("paragraph");
    return blocks;
}
