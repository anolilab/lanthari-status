import type { Reading } from "@anolilab/plainstatus";
import { definePage, http } from "@anolilab/plainstatus";

/** What `/_lunora/health/ready` answers: the database and the stores behind Lanthari, each with "up" or "down". It wakes no check engine. */
const readStores = (body: unknown): Reading => {
    const { checks, status } = body as { checks: { critical: boolean; status: string }[]; status: string };

    if (checks.some((check) => check.critical && check.status !== "up")) {
        return "down";
    }

    return status === "healthy" ? "works" : "slow";
};

export default definePage({
    id: "lanthari",
    name: "Lanthari",
    url: "https://status.lanthari.de/",

    // The checker's address. `npm run setup` writes it.
    checker: "https://lanthari-status.lanthari.workers.dev",

    // The issues of this repository are the posts. Only what these accounts write is published.
    posts: { repository: "anolilab/lanthari-status", authors: ["prisis"] },

    // The clocks that planned work is written for.
    timeZone: "Europe/Berlin",
    language: "de",
    languages: ["de", "en"],

    // The look of lanthari.de: a grey canvas and black. Only light, as the spirit's black body cannot be seen on a dark page.
    brand: {
        font: "brand/inter.woff2",
        icon: "brand/icon.png",
        image: "brand/share.png",
        light: { background: "#f4f4f4", text: "#1b1714" },
        logo: "brand/logo.png",
        look: "light",
    },
    contact: "mailto:support@lanthari.de",
    home: "https://lanthari.de",
    links: [
        { text: "Impressum", url: "https://lanthari.de/legal-notice" },
        { text: "Datenschutz", url: "https://lanthari.de/privacy" },
    ],

    parts: [
        // The engine that checks websites sleeps to save money, so nobody asks it each minute. It can report itself later.
        {
            about: "Die Startseite, der Blog und die Hilfe.",
            check: http("https://lanthari.de/", { includes: "Lanthari" }),
            id: "website",
            name: "Website",
            problem: "Die Website ist nicht erreichbar",
        },
        {
            about: "Anmelden, Berichte ansehen und Einstellungen ändern.",
            check: http("https://lanthari.de/_lunora/health/ready", { read: readStores }),
            id: "account",
            name: "Konto und Berichte",
            problem: "Konto und Berichte sind nicht erreichbar",
        },
    ],
});
