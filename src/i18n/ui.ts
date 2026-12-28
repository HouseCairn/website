// All visible site text, English (source) and French.
// Keep both languages in sync: same keys, same structure.
// Every feature named here exists on the main branch of HouseCairn/housecairn;
// check the code or the documentation there before adding one.

export const languages = { en: "English", fr: "Français" } as const;
export type Lang = keyof typeof languages;

export const LINKS = {
  source: "https://github.com/HouseCairn/housecairn",
  demo: "https://demo.housecairn.app",
  // Public invitation link of the iPhone beta, the same one the app shows in About.
  testflight: "https://testflight.apple.com/join/eygTuxTT",
  haApp: "https://github.com/HouseCairn/home-assistant-addons",
  haIntegration: "https://github.com/HouseCairn/home-assistant-housecairn",
  docs: "https://docs.housecairn.app/",
  docsFr: "https://docs.housecairn.app/fr/",
  install: "https://docs.housecairn.app/getting-started/install/",
  installFr: "https://docs.housecairn.app/fr/getting-started/install/",
  support: "https://buymeacoffee.com/robvred",
  security: "https://github.com/HouseCairn/housecairn/security/advisories/new",
  license: "https://spdx.org/licenses/AGPL-3.0-only.html",
} as const;

/** Path of a page in a given language. `slug` is "" for home, else the page ("roadmap", "privacy", "terms"). */
export function localePath(lang: Lang, slug = ""): string {
  const base = lang === "en" ? "/" : `/${lang}/`;
  return slug ? `${base}${slug}/` : base;
}

type Item = { title: string; text: string };
type Shot = { alt: string };
export type StepState = "done" | "now" | "next";
type Integration = { title: string; flow: string[]; flowLabel: string; text: string; state: "ok" | "part" | "planned"; pill: string; links?: { href: string; label: string }[] };

export interface Dict {
  htmlLang: string;
  ogLocale: string;
  skip: string;
  nav: { product: string; usage: string; integrations: string; status: string; roadmap: string; docs: string; menu: string; home: string };
  switchLabel: string;
  switchShort: string;
  switchAria: string;
  home: {
    title: string;
    description: string;
    statusTag: string;
    h1: string;
    lead: string;
    examplesLabel: string;
    examples: string[];
    ctaDemo: string;
    ctaPhone: string;
    ctaInstall: string;
    ctaSource: string;
    factsLabel: string;
    facts: string[];
    heroPhone: Shot;
    product: {
      eyebrow: string;
      h2: string;
      intro: string;
      today: { h3: string; text: string; ticks: string[]; shot: Shot };
      projects: { h3: string; text: string; shot: Shot };
      rooms: { h3: string; text: string; shot: Shot };
      alsoLabel: string;
      also: Item[];
      note: string;
    };
    integrations: { eyebrow: string; h2: string; intro: string; list: Integration[] };
    private: { eyebrow: string; h2: string; list: Item[]; codeTitle: string; caption: string };
    status: { eyebrow: string; h2: string; intro: string; states: Record<StepState, string>; honest: string; roadmapLink: string };
    open: { eyebrow: string; h2: string; list: (Item & { link: string; href: string })[] };
    usage: {
      eyebrow: string; h2: string; intro: string;
      a: { h3: string; steps: string[]; shot: Shot; stockShot: Shot };
      b: { h3: string; steps: string[]; shot: Shot };
      tour: { label: string; text: string; poster: Shot };
    };
  };
  steps: (Item & { state: StepState })[];
  roadmap: { title: string; description: string; h1: string; lead: string; laterH2: string; later: string[]; followCta: string };
  video: { title: string; description: string; h1: string; lead: string; label: string; unsupported: string; download: string; subtitles: string; back: string; note: string };
  notFound: { title: string; h1: string; text: string; back: string };
  footer: { by: string; source: string; docs: string; roadmap: string; security: string; support: string; privacy: string; terms: string; noTracking: string };
}

export const ui: Record<Lang, Dict> = {
  en: {
    htmlLang: "en",
    ogLocale: "en_US",
    skip: "Skip to content",
    nav: { product: "Product", usage: "Examples", integrations: "Integrations", status: "Status", roadmap: "Roadmap", docs: "Docs", menu: "Main navigation", home: "HouseCairn, home page" },
    switchLabel: "Français",
    switchShort: "FR",
    switchAria: "Lire cette page en français",
    home: {
      title: "HouseCairn: your home's upkeep, remembered for you",
      description:
        "Your home's upkeep, remembered for you: recurring tasks, repairs and projects with quotes, the yearly budget. Free software, self-hosted.",
      statusTag: "Beta",
      h1: "Your home's upkeep, remembered for you.",
      lead:
        "HouseCairn remembers the recurring upkeep of each room and appliance, keeps your repairs and projects with their quotes and contractors, and shows what your home costs you in a year. Free software you host yourself, with Home Assistant if you use it.",
      examplesLabel: "For example",
      examples: [
        "Test the smoke detector every six months, without remembering the last time.",
        "Clean the ventilation filter every three months, with a warning when the spare filters run low.",
        "Book the yearly boiler service, with the boiler's model and warranty at hand.",
        "Repaint the living room, with its quotes and its budget, planned, committed and paid.",
      ],
      ctaDemo: "Try the demo",
      ctaPhone: "Get the phone app (iOS beta)",
      ctaInstall: "Install it yourself",
      ctaSource: "View the source on GitHub",
      factsLabel: "Key facts",
      facts: ["Free software, AGPL-3.0", "Self-hosted, one container", "No telemetry", "English and French"],
      heroPhone: {
        alt: "HouseCairn on a phone, To do screen: one thing overdue (test the smoke detector, 3 days late) and three tasks this week (clean the ventilation filter, descaling, the boiler yearly service), each with a check button to mark it done. Demo data.",
      },
      product: {
        eyebrow: "The application, today",
        h2: "One place for what the house needs.",
        intro: "Real screenshots of the main branch with demo data. Nothing on this page is drawn or simulated.",
        today: {
          h3: "To do: one list, one tap.",
          text: "Overdue first, then this week, then later. Any member of the household marks a task done in one tap, and the next one is scheduled on its own.",
          ticks: [
            "Repeat on a fixed date, after the last time, or only in a season",
            "Report a problem in two fields, with a photo if you like",
            "Calendar view and an ICS feed for your usual calendar app",
          ],
          shot: { alt: "To do screen in a desktop browser: navigation column on the left with To do, Home, Stock and More, the overdue and this week's tasks with a check button each, and on the right the projects in progress and the rooms. Demo data." },
        },
        projects: {
          h3: "Projects, with the numbers next to them.",
          text: "Quotes and budget lines planned, committed and paid. Compare projects side by side to decide what comes first, within your yearly budget.",
          shot: { alt: "Projects screen on a phone: a yearly budget of €6,000 with €2,670 left, a search box, and two planned projects with the amount left on each, Repaint the living room (€890 left) and Redo the bathroom (planned €4,200, €870 left), above an Add a project button. Demo data." },
        },
        rooms: {
          h3: "Everything about each room.",
          text: "Equipment with its warranty, paint references, wall and floor coverings, photos of what is behind the walls. Print a QR label, scan it, land on the right sheet.",
          shot: { alt: "Home screen on a phone: the tabs Rooms, Equipment, Projects and Costs, then the six rooms, Living room, Kitchen, Bathroom, Hallway, Utility room and Garden, each with its state and its next task. Demo data." },
        },
        alsoLabel: "Also included",
        also: [
          { title: "The whole household", text: "Manager, member and view-only roles, invitations by link or by e-mail." },
          { title: "Stock and supplies", text: "References, suppliers and the last price paid." },
          { title: "Notifications", text: "Through Apprise: ntfy, Gotify, Signal, Matrix, Telegram, e-mail and more." },
          { title: "Your data, open", text: "Full export and restore, CSV import, a REST API described with OpenAPI, tokens limited by right, home and duration." },
          { title: "Sign-in", text: "Passkeys, authenticator app, recovery codes and OpenID Connect single sign-on." },
          { title: "A phone app", text: "iOS in beta, offline first. Use it alone on the phone or with your own server." },
          { title: "Built for the phone", text: "Bottom navigation and large touch targets; the same app on a computer." },
        ],
        note: "These features are on the main branch. Released versions are in beta; the latest final release is still 0.7.0.",
      },
      usage: {
        "eyebrow": "How it's used",
        "h2": "Two examples, start to finish.",
        "intro": "Each feature named here is on the main branch. Real screenshots of the application, with demo data.",
        "a": {
          "h3": "Descaling the espresso machine",
          "steps": [
            "A Descaling task, every three months after the last time.",
            "It belongs to the espresso machine of the kitchen.",
            "It uses one water filter at €7.90, taken from the stock each time you tap Done.",
            "The budget plans it at €31.60 a year.",
            "The stock goes down, and the filter shows as low before you run out."
          ],
          "shot": {
            "alt": "The Descaling task on a phone, down to its schedule and cost: repeated 3 months after the last time, an estimate of €7.90 each time, all of it materials from the stock, €31.60 a year, and nothing paid so far. Demo data."
          },
          "stockShot": {
            "alt": "The stock screen on a phone after the descaling was marked done: the water filter, one unit left in the kitchen, shown as running low and added to the To buy list with a Bought button. Demo data."
          }
        },
        "b": {
          "h3": "Redoing the bathroom",
          "steps": [
            "The project holds its tasks: choose the tiles, remove the old bathtub.",
            "Two plumbers' quotes, compared; the one at €2,850 is accepted on the plumber's budget line.",
            "Inspiration links stay with the project.",
            "A yearly budget: €6,000 for the projects and the upkeep.",
            "Planned €4,200, committed €2,850, paid €480."
          ],
          "shot": {
            "alt": "The budget of the bathroom project on a phone: tiles planned €1,200 with €480 paid, plumber planned €3,000 with €2,850 committed, €870 left in total, then the first quote, €2,850 from Linden Plumbing, accepted. Demo data."
          }
        },
        "tour": {
          "label": "Watch the video tour",
          "text": "Two minutes, narrated in English, with English and French subtitles. The video loads only when you play it.",
          "poster": {
            "alt": "Poster of the video tour: the title Your day, sorted, the labels Overdue, Today and Coming up, and the Today screen of the application on a phone."
          }
        }
      },
      integrations: {
        eyebrow: "Integrations",
        h2: "Works on its own. Connects to what you already run.",
        intro: "Every connector is optional and HouseCairn works fully without them. Data stays where it belongs: documents stay in Paperless-ngx.",
        list: [
          {
            title: "Home Assistant",
            flow: ["Home Assistant", "→", "HouseCairn"],
            flowLabel: "Home Assistant calls HouseCairn",
            text: "An app runs HouseCairn inside Home Assistant (Ingress). A HACS integration shows tasks as sensors and as a to-do list where you mark them done, with a HouseCairn token limited to the homes you choose. HouseCairn never holds a Home Assistant token.",
            state: "ok",
            pill: "Available · beta",
            links: [
              { href: LINKS.haApp, label: "The app" },
              { href: LINKS.haIntegration, label: "The integration" },
            ],
          },
          {
            title: "Paperless-ngx",
            flow: ["HouseCairn", "→", "Paperless-ngx"],
            flowLabel: "HouseCairn links to Paperless-ngx documents",
            text: "A quote keeps the number and the link of its document in Paperless-ngx; the document stays there. HouseCairn does not read from Paperless-ngx.",
            state: "part",
            pill: "Partial",
          },
        ],
      },
      private: {
        eyebrow: "Self-hosted and private",
        h2: "Your home is private. HouseCairn is built to keep it that way.",
        list: [
          { title: "No telemetry, no outside account", text: "No outgoing call unless you configure one." },
          { title: "Least privilege", text: "Each integration and each token gets only the access it needs." },
          { title: "One source of truth", text: "HouseCairn keeps the plan and a reference, never a second copy." },
          { title: "Secure by default", text: "Read-only container, no Linux capability, passkeys, a strict content security policy." },
        ],
        codeTitle: "compose.yaml (excerpt)",
        caption: "One container, amd64 and arm64. SQLite by default, PostgreSQL if you prefer.",
      },
      status: {
        eyebrow: "Project status",
        h2: "Honest about where it stands.",
        intro: "No dates are promised: each step is done when it is ready.",
        states: { done: "Done", now: "In progress", next: "Next" },
        honest: "HouseCairn is in beta, and the latest final release is still 0.7.0. What it stores can still change between versions, so keep a backup. The edge image follows the main branch and is for testing only.",
        roadmapLink: "Read the roadmap",
      },
      open: {
        eyebrow: "Open source",
        h2: "Built in the open.",
        list: [
          { title: "Free software", text: "AGPL-3.0-only. Self-hosting is free for everyone.", link: "Source code on GitHub", href: LINKS.source },
          { title: "AI-assisted, human-reviewed", text: "Developed with an AI agent. Every change is a pull request read and merged by the maintainer.", link: "Documentation", href: LINKS.docs },
          { title: "Security and support", text: "Report a vulnerability privately on GitHub. To help the project move forward, buy the maintainer a coffee.", link: "Support the project", href: LINKS.support },
        ],
      },
    },
    steps: [
      { state: "done", title: "Repository and CI", text: "Licence, checks on every pull request, images with signed provenance." },
      { state: "now", title: "Web MVP", text: "Rooms, tasks, Today, household, stock, projects and budget." },
      { state: "now", title: "Integrations", text: "Home Assistant app and integration to try." },
      { state: "now", title: "Phone app", text: "In progress: iOS and Android, offline first; iPhone beta on TestFlight." },
      { state: "next", title: "Real-world use", text: "Day to day in a real house, to find what is missing." },
      { state: "next", title: "Public v0.x", text: "First releases for self-hosters." },
      { state: "next", title: "v1.0", text: "The planned feature set, complete." },
    ],
    video: {
      "title": "Video tour · HouseCairn",
      "description": "A two-minute tour of HouseCairn: the essentials, then two examples, descaling an espresso machine and redoing a bathroom. Narrated in English, with English and French subtitles.",
      "h1": "Video tour",
      "lead": "The essentials, then the two examples of the home page, in two minutes. Narrated in English, with English and French subtitles. Filmed in the real application, with demo data.",
      "label": "Video tour of HouseCairn, narrated in English, with subtitles",
      "unsupported": "Your browser cannot play this video here.",
      "download": "Download the video (MP4, 24 MB)",
      "subtitles": "Subtitles (WebVTT):",
      "back": "Back to the home page",
      "note": "This video was filmed before the new look of the application: the screens on this site are the current ones."
    },
    roadmap: {
      title: "Roadmap · HouseCairn",
      description: "The milestones of HouseCairn, from the first repository to version 1.0. No dates: each step is done when it is ready.",
      h1: "Roadmap",
      lead: "The milestones, in order. No dates are promised: each step is done when it is ready.",
      laterH2: "Later",
      later: ["Reading amounts from Sure", "An MCP server", "Outgoing webhooks"],
      followCta: "Follow progress on GitHub",
    },
    notFound: { title: "Page not found · HouseCairn", h1: "Page not found", text: "This page does not exist, or not anymore.", back: "Back to the home page" },
    footer: {
      by: "HouseCairn, by Robvred. Free software, AGPL-3.0-only.",
      source: "Source code",
      docs: "Documentation",
      roadmap: "Roadmap",
      security: "Security",
      support: "Support",
      privacy: "Privacy",
      terms: "Terms of use",
      noTracking: "This site uses no cookies, no analytics and no external resources.",
    },
  },

  fr: {
    htmlLang: "fr",
    ogLocale: "fr_FR",
    skip: "Aller au contenu",
    nav: { product: "Produit", usage: "Exemples", integrations: "Intégrations", status: "État", roadmap: "Feuille de route", docs: "Docs", menu: "Navigation principale", home: "HouseCairn, accueil" },
    switchLabel: "English",
    switchShort: "EN",
    switchAria: "Read this page in English",
    home: {
      title: "HouseCairn : l’entretien de votre maison, sans rien avoir à retenir",
      description:
        "L’entretien de votre maison, sans rien avoir à retenir : tâches récurrentes, réparations, projets avec devis, budget. Logiciel libre auto-hébergé.",
      statusTag: "Bêta",
      h1: "L’entretien de votre maison, sans rien avoir à retenir.",
      lead:
        "HouseCairn retient l’entretien récurrent de chaque pièce et de chaque appareil, garde vos réparations et vos projets avec leurs devis et leurs artisans, et montre ce que votre maison vous coûte sur l’année. Logiciel libre que vous hébergez vous-même, relié à Home Assistant si vous l’utilisez.",
      examplesLabel: "Par exemple",
      examples: [
        "Tester le détecteur de fumée tous les six mois, sans retenir la dernière fois.",
        "Nettoyer le filtre de la VMC tous les trois mois, avec une alerte quand les filtres de rechange viennent à manquer.",
        "Prévoir l’entretien annuel de la chaudière, avec son modèle et sa garantie sous la main.",
        "Repeindre le salon, avec ses devis et son budget, prévu, engagé et payé.",
      ],
      ctaDemo: "Essayer la démo",
      ctaPhone: "Appli téléphone (iOS en bêta)",
      ctaInstall: "L’héberger vous-même",
      ctaSource: "Voir le code sur GitHub",
      factsLabel: "En bref",
      facts: ["Logiciel libre, AGPL-3.0", "Auto-hébergé, un seul conteneur", "Aucune télémétrie", "Anglais et français"],
      heroPhone: {
        alt: "HouseCairn sur téléphone, écran À faire : une chose en retard (tester le détecteur de fumée, 3 jours de retard) et trois tâches cette semaine (nettoyer le filtre de la VMC, détartrage, entretien annuel de la chaudière), chacune avec un bouton pour la cocher. Données de démonstration.",
      },
      product: {
        eyebrow: "L’application, aujourd’hui",
        h2: "Un seul endroit pour ce dont la maison a besoin.",
        intro: "De vraies captures de la branche principale, avec des données de démonstration. Rien n’est dessiné ni simulé.",
        today: {
          h3: "À faire : une liste, un geste.",
          text: "D’abord le retard, puis la semaine, puis la suite. Chaque membre du foyer coche une tâche en un geste, et la suivante se planifie seule.",
          ticks: [
            "Répéter à date fixe, après la dernière fois, ou seulement pendant une saison",
            "Signaler un problème en deux champs, avec une photo si besoin",
            "Vue calendrier et flux ICS pour votre agenda habituel",
          ],
          shot: { alt: "Écran À faire dans un navigateur d’ordinateur : colonne de navigation à gauche avec À faire, Maison, Stock et Plus, les tâches en retard et de la semaine avec chacune un bouton pour la cocher, et à droite les projets en cours et les pièces. Données de démonstration." },
        },
        projects: {
          h3: "Les projets, avec les chiffres à côté.",
          text: "Devis et postes prévus, engagés et payés. Comparez les projets côte à côte pour décider par quoi commencer, dans le budget de l’année.",
          shot: { alt: "Écran Projets sur téléphone : un budget annuel de 6 000 € dont 2 670 € restants, une recherche, et deux projets prévus avec le reste de chacun, Repeindre le salon (890 € restants) et Refaire la salle de bain (prévu 4 200 €, 870 € restants), au-dessus d’un bouton Ajouter un projet. Données de démonstration." },
        },
        rooms: {
          h3: "Tout sur chaque pièce.",
          text: "Équipements et leur garantie, références de peinture, revêtements des murs et des sols, photos de ce qu’il y a derrière les murs. Une étiquette QR scannée ouvre la bonne fiche.",
          shot: { alt: "Écran Maison sur téléphone : les onglets Pièces, Équipements, Projets et Coûts, puis les six pièces, Salon, Cuisine, Salle de bain, Entrée, Buanderie et Jardin, chacune avec son état et sa prochaine tâche. Données de démonstration." },
        },
        alsoLabel: "Aussi inclus",
        also: [
          { title: "Tout le foyer", text: "Rôles gestionnaire, membre et consultation, invitations par lien ou par e-mail." },
          { title: "Stock et fournitures", text: "Références, fournisseurs et dernier prix payé." },
          { title: "Notifications", text: "Par Apprise : ntfy, Gotify, Signal, Matrix, Telegram, e-mail et d’autres." },
          { title: "Vos données, ouvertes", text: "Export et restauration complets, import CSV, API REST décrite en OpenAPI, jetons limités par droit, logement et durée." },
          { title: "Connexion", text: "Clés d’accès, application d’authentification, codes de récupération et authentification unique OpenID Connect." },
          { title: "Une appli téléphone", text: "iOS en bêta, hors ligne d’abord. Seul sur le téléphone ou avec votre propre serveur." },
          { title: "Pensée pour le téléphone", text: "Navigation en bas et grandes zones tactiles ; la même application sur ordinateur." },
        ],
        note: "Ces fonctions sont dans la branche principale. Les versions publiées sont en bêta ; la dernière version finale reste la 0.7.0.",
      },
      usage: {
        "eyebrow": "Comment ça s’utilise",
        "h2": "Deux exemples, du début à la fin.",
        "intro": "Chaque fonction citée ici est dans la branche principale. Vraies captures de l’application, avec des données de démonstration.",
        "a": {
          "h3": "Le détartrage de la machine expresso",
          "steps": [
            "Une tâche Détartrage, trois mois après la dernière fois.",
            "Elle est rattachée à la machine expresso de la cuisine.",
            "Elle utilise un filtre à eau à 7,90 €, pris dans le stock à chaque Fait.",
            "Le budget la compte à 31,60 € par an.",
            "Le stock baisse, et le filtre est signalé bas avant d’en manquer."
          ],
          "shot": {
            "alt": "La tâche Détartrage sur un téléphone, jusqu’à son calendrier et son coût : répétée 3 mois après la dernière fois, une estimation de 7,90 € par fois, entièrement en fournitures du stock, 31,60 € par an, et rien de payé jusqu’ici. Données de démonstration."
          },
          "stockShot": {
            "alt": "L’écran Stock sur un téléphone après le détartrage marqué fait : le filtre à eau, une unité restante en cuisine, signalée bientôt épuisée et ajoutée à la liste À racheter avec un bouton Acheté. Données de démonstration."
          }
        },
        "b": {
          "h3": "La rénovation de la salle de bain",
          "steps": [
            "Le projet porte ses tâches : choisir le carrelage, déposer l’ancienne baignoire.",
            "Deux devis de plombier, comparés ; celui à 2 850 € est accepté sur le poste du plombier.",
            "Les liens d’inspiration restent avec le projet.",
            "Un budget de l’année : 6 000 € pour les projets et l’entretien.",
            "Prévu 4 200 €, engagé 2 850 €, payé 480 €."
          ],
          "shot": {
            "alt": "Le budget du projet de salle de bain sur un téléphone : carrelage prévu 1 200 € dont 480 € payés, plombier prévu 3 000 € dont 2 850 € engagés, 870 € restants au total, puis le premier devis, 2 850 € de Plomberie des Tilleuls, accepté. Données de démonstration."
          }
        },
        "tour": {
          "label": "Voir la visite en vidéo",
          "text": "Deux minutes, commentées en anglais, sous-titrées en français et en anglais. La vidéo ne se charge que si vous la lancez.",
          "poster": {
            "alt": "Affiche de la visite en vidéo, en anglais : le titre « Your day, sorted », les étiquettes du jour (en retard, aujourd’hui, à venir) et l’écran Aujourd’hui de l’application sur un téléphone."
          }
        }
      },
      integrations: {
        eyebrow: "Intégrations",
        h2: "Fonctionne seul. Se relie à ce que vous avez déjà.",
        intro: "Chaque connecteur est facultatif et HouseCairn fonctionne entièrement sans eux. Les données restent à leur place : les documents restent dans Paperless-ngx.",
        list: [
          {
            title: "Home Assistant",
            flow: ["Home Assistant", "→", "HouseCairn"],
            flowLabel: "Home Assistant appelle HouseCairn",
            text: "Une application fait tourner HouseCairn dans Home Assistant (Ingress). Une intégration HACS affiche les tâches en capteurs et en liste où on les coche, avec un jeton HouseCairn limité aux logements choisis. HouseCairn ne détient jamais de jeton Home Assistant.",
            state: "ok",
            pill: "Disponible · bêta",
            links: [
              { href: LINKS.haApp, label: "L’application" },
              { href: LINKS.haIntegration, label: "L’intégration" },
            ],
          },
          {
            title: "Paperless-ngx",
            flow: ["HouseCairn", "→", "Paperless-ngx"],
            flowLabel: "HouseCairn renvoie vers les documents de Paperless-ngx",
            text: "Un devis garde le numéro et le lien de son document dans Paperless-ngx ; le document reste là-bas. HouseCairn ne lit rien dans Paperless-ngx.",
            state: "part",
            pill: "Partiel",
          },
        ],
      },
      private: {
        eyebrow: "Auto-hébergé et privé",
        h2: "Votre maison est privée. HouseCairn est conçu pour qu’elle le reste.",
        list: [
          { title: "Aucune télémétrie, aucun compte extérieur", text: "Aucun appel sortant sauf si vous le configurez." },
          { title: "Moindre privilège", text: "Chaque intégration et chaque jeton n’ont que les accès nécessaires." },
          { title: "Une seule source de vérité", text: "HouseCairn garde le prévu et une référence, jamais une seconde copie." },
          { title: "Sûr par défaut", text: "Conteneur en lecture seule, aucune capacité Linux, clés d’accès, politique de sécurité du contenu stricte." },
        ],
        codeTitle: "compose.yaml (extrait)",
        caption: "Un seul conteneur, amd64 et arm64. SQLite par défaut, PostgreSQL si vous préférez.",
      },
      status: {
        eyebrow: "État du projet",
        h2: "Où en est le projet, sans détour.",
        intro: "Aucune date n’est promise : chaque étape est terminée quand elle est prête.",
        states: { done: "Fait", now: "En cours", next: "À venir" },
        honest: "HouseCairn est en bêta, et la dernière version finale reste la 0.7.0. Ce qu’il enregistre peut encore changer d’une version à l’autre, gardez donc une sauvegarde. L’image edge suit la branche principale et ne sert qu’aux tests.",
        roadmapLink: "Lire la feuille de route",
      },
      open: {
        eyebrow: "Open source",
        h2: "Développé au grand jour.",
        list: [
          { title: "Logiciel libre", text: "AGPL-3.0-only. L’auto-hébergement est gratuit pour tout le monde.", link: "Code source sur GitHub", href: LINKS.source },
          { title: "Assisté par IA, relu par un humain", text: "Développé avec un agent d’IA. Chaque modification est une pull request lue et fusionnée par le mainteneur.", link: "Documentation", href: LINKS.docsFr },
          { title: "Sécurité et soutien", text: "Signalez une vulnérabilité en privé sur GitHub. Pour aider le projet à avancer, offrez un café au mainteneur.", link: "Soutenir le projet", href: LINKS.support },
        ],
      },
    },
    steps: [
      { state: "done", title: "Dépôt et intégration continue", text: "Licence, vérifications sur chaque pull request, images à provenance signée." },
      { state: "now", title: "MVP web", text: "Pièces, tâches, Aujourd’hui, foyer, stock, projets et budget." },
      { state: "now", title: "Intégrations", text: "Appli et intégration Home Assistant à essayer." },
      { state: "now", title: "Appli téléphone", text: "En cours : iOS et Android, hors ligne d’abord ; bêta iPhone sur TestFlight." },
      { state: "next", title: "Usage réel", text: "Au quotidien dans une vraie maison, pour trouver ce qui manque." },
      { state: "next", title: "v0.x publique", text: "Premières versions pour l’auto-hébergement." },
      { state: "next", title: "v1.0", text: "L’ensemble des fonctions prévues, complet." },
    ],
    video: {
      "title": "Visite en vidéo · HouseCairn",
      "description": "Une visite de HouseCairn en deux minutes : l’essentiel, puis deux exemples, le détartrage d’une machine expresso et la rénovation d’une salle de bain. Commentée en anglais, sous-titrée en français et en anglais.",
      "h1": "Visite en vidéo",
      "lead": "L’essentiel, puis les deux exemples de l’accueil, en deux minutes. Commentée en anglais, sous-titrée en français et en anglais. Filmée dans la vraie application, avec des données de démonstration.",
      "label": "Visite en vidéo de HouseCairn, commentée en anglais, sous-titrée",
      "unsupported": "Votre navigateur ne peut pas lire cette vidéo ici.",
      "download": "Télécharger la vidéo (MP4, 24 Mo, en anglais)",
      "subtitles": "Sous-titres (WebVTT) :",
      "back": "Retour à l’accueil",
      "note": "Cette vidéo a été filmée avant la nouvelle apparence de l’application : les écrans de ce site sont les écrans actuels."
    },
    roadmap: {
      title: "Feuille de route · HouseCairn",
      description: "Les étapes de HouseCairn, du premier dépôt à la version 1.0. Pas de dates : chaque étape est terminée quand elle est prête.",
      h1: "Feuille de route",
      lead: "Les étapes, dans l’ordre. Aucune date n’est promise : chaque étape est terminée quand elle est prête.",
      laterH2: "Plus tard",
      later: ["Montants lus dans Sure", "Un serveur MCP", "Des webhooks sortants"],
      followCta: "Suivre l’avancement sur GitHub",
    },
    notFound: { title: "Page introuvable · HouseCairn", h1: "Page introuvable", text: "Cette page n’existe pas, ou plus.", back: "Retour à l’accueil" },
    footer: {
      by: "HouseCairn, par Robvred. Logiciel libre, AGPL-3.0-only.",
      source: "Code source",
      docs: "Documentation",
      roadmap: "Feuille de route",
      security: "Sécurité",
      support: "Soutenir",
      privacy: "Confidentialité",
      terms: "Conditions d’utilisation",
      noTracking: "Ce site n’utilise ni cookie, ni mesure d’audience, ni ressource externe.",
    },
  },
};
