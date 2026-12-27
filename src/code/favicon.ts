const originalTitle = document.title;

const originalFavicons = Array.from(
    document.querySelectorAll<HTMLLinkElement>('link[rel="icon"]')
).map(link => ({
    element: link,
    href: link.href,
}));

const STATES = [
    {
        title: "(3) How I Code Without Typing",
        favicon: "/favicons/youtube.svg",
    },
    {
        title: "Discord | #staff-furry-roleplay",
        favicon: "/favicons/discord.svg",
    },
    {
        title: "Online debate suggestions",
        favicon: "/favicons/chatgpt.svg",
    },
    {
        title: "wordle solver - Google Search",
        favicon: "/favicons/google.ico",
    },
    {
        title: "Amazon.com : waifu pillow",
        favicon: "/favicons/amazon.ico",
    },
    {
        title: "Plans & Pricing | Claude by Anthropic",
        favicon: "/favicons/claude.svg",
    },
    {
        title: "women feet - Google Search",
        favicon: "/favicons/google.ico",
    },
    {
        title: "Erectile Dysfunction Cure - Google Search",
        favicon: "/favicons/google.ico",
    },
    {
        title: "Donald Trump Roleplay - Grok",
        favicon: "/favicons/google.ico",
    },
    {
        title: "Windows 98 Download - Bing Search",
        favicon: "/favicons/google.ico",
    },
    {
        title: "Bonzi Buddy Safe Version by BonziSoftware - itch.io",
        favicon: "/favicons/google.ico",
    },
];

function random<T>(array: T[]): T {
    return array[Math.floor(Math.random() * array.length)];
}

function setFavicon(href: string) {
    const favicons =
        document.querySelectorAll<HTMLLinkElement>('link[rel="icon"]');

    favicons.forEach(favicon => {
        favicon.href = href;
    });
}

document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
        const state = random(STATES);

        document.title = state.title;
        setFavicon(state.favicon);
    } else {
        document.title = originalTitle;

        originalFavicons.forEach(({ element, href }) => {
            element.href = href;
        });
    }
});
