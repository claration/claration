export const NAME = "C";
export const USERNAME = "claration";
export const DESCRIPTION = "super productivity robot";

export const EMAIL_URL = `mailto:${USERNAME}@riseup.net`;
export const GITHUB_URL = `https://github.com/${USERNAME}`;
export const SPONSORS_URL = `https://github.com/sponsors/${USERNAME}`;
export const X_URL = `https://x.com/${USERNAME}`;
export const LASTFM_URL = `https://last.fm/user/clarati_n`;

export const PROJECT_SLUGS = [
    `${USERNAME}/Feather`,
    `${USERNAME}/Impactor`,
    `${USERNAME}/CIS`,
    `${USERNAME}/protokolle`,
    `${USERNAME}/antrag`,
    `${USERNAME}/easypkg`,
    `${USERNAME}/shasta`,
    `${USERNAME}/copyboard`,
    `${USERNAME}/binder`,
    `${USERNAME}/zcode`,
    `${USERNAME}/${USERNAME}`,
    `palera1n/palera1n`,
    `Vencord/Vencord`,
];

export const PROJECTS = PROJECT_SLUGS.map(
    slug => `https://api.github.com/repos/${slug}`
);

interface Project {
    description: string;
    points: string[];
}

export const PROJECTS_RESUME: Record<string, Project> = {
    [PROJECTS[0]]: {
        description: "On-device iOS application installer for 15.0 & higher",
        points: [
            "Built and led development on the iOS and macOS app using Swift, C, C++, and several other technologies like TCP services to interface with the current device it's installed to",
        ],
    },
    [PROJECTS[1]]: {
        description:
            "Multiplatform iOS application installer for Linux, macOS, & Windows",
        points: [
            "Built and led development on the cross-platform app which replicates the entire process Xcode does for installing apps for development, which allows developers to develop without a macOS machine using Rust",
        ],
    },
    [PROJECTS[11]]: {
        description:
            "Multiplatform jailbreak for iOS / tvOS / bridgeOS 15.0 & higher",
        points: [
            "Led development on a major refactor of the desktop application, which supports a GUI, TUI, and CLI interface in C, C++, Rust, Ncurses, and wxWidgets",
            "Built and deployed the embedded companion iOS app which installs basic tooling and prepares a proper environment so users can install third-party community maintained packages and modifications, using Swift and XPC",
        ],
    },
    [PROJECTS[12]]: {
        description: "Discord client modification",
        points: [
            "Built and deployed the launcher app where it enables users to launch Discord with arbitrary code injected at runtime, allowing arbitrary modifications, and themes using C, C++, and Qt declarative",
            "Architected and helped build a Discord Rich Presence replacement for the custom desktop app with strong support for Darwin platforms, gaining more game detection support, and more user satisfaction",
        ],
    },
};
