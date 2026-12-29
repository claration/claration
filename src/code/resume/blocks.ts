import {
    EMAIL_URL,
    GITHUB_URL,
    NAME,
    PROJECTS_RESUME,
    X_URL,
} from "../constants";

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

export function resumeBlocks(params: URLSearchParams): Block[] {
    function field(key: string, fallback = "") {
        const value = params.get(key) ?? fallback;
        return Array.from(value.replace(/\s+/gu, " ").trim())
            .slice(0, 80)
            .join("");
    }

    const name = [field("first_name", NAME), field("last_name")]
        .filter(Boolean)
        .join(" ");
    const contacts = [
        field("email", EMAIL_URL.slice("mailto:".length)),
        field("phone"),
        field("website", GITHUB_URL.slice("https://".length)),
        field("x", X_URL.slice("https://".length)),
    ].filter(Boolean);

    const blocks: Block[] = [
        { kind: "name", text: name || NAME },
        {
            kind: "subtitle",
            text: "Versatile software engineer developing apps used by millions",
        },
        ...contacts.map(text => ({ kind: "contact" as const, text })),
        { kind: "section", text: "Experience" },
        {
            kind: "entry",
            text: "Freelance Engineer",
            subtitle: "California | Open Source",
            detail: "2021 – 2026",
            href: GITHUB_URL,
        },
        {
            kind: "paragraph",
            marker: "•",
            text: "Developed and actively maintained several popular open-source projects on GitHub aimed at advanced users, with a strong focus on Apple platforms, design, and user-experience",
        },
        { kind: "section", text: "Projects" },
    ];

    for (const [api, project] of Object.entries(PROJECTS_RESUME)) {
        const [owner, repo] = api.split("/").slice(-2);
        blocks.push({
            kind: "entry",
            text: repo,
            subtitle: project.description,
            href: `https://github.com/${owner}/${repo}`,
            detail: "GitHub",
        });
        for (const text of project.points) {
            blocks.push({ kind: "paragraph", marker: "•", text });
        }
    }

    const href = field("education_href", GITHUB_URL);
    blocks.push(
        { kind: "section", text: "Skills" },
        {
            kind: "entry",
            text: "Languages",
            subtitle: "Swift, Objective-C, C, C++, Rust, Typescript",
            href: GITHUB_URL,
        },
        {
            kind: "entry",
            text: "Technologies",
            subtitle: "SwiftUI, UIKit, Qt, Ncurses, Git, Bash, Xcode, SwiftPM, Node, Cargo",
            href: GITHUB_URL,
        },
        { kind: "section", text: "Education" },
        {
            kind: "entry",
            text: field("education_title", "??? University"),
            subtitle: field("education_subtitle", "California | ??? Degree"),
            detail: field("education_detail", "20??"),
            href: /^https?:\/\//i.test(href) ? href : undefined,
        }
    );
    return blocks;
}
