// Privacy policy and terms of use of the mobile app and of the hosted relay (family sync),
// English (source) and French, same structure. Every statement is taken from the main branch
// of HouseCairn/housecairn-mobile (docs/threat-model.md, docs/protocol.md, docs/adr/) and
// HouseCairn/housecairn-relay (docs/subscription.md, the code); check there before changing one.

import { LINKS, type Lang } from "./ui";

/**
 * The identity of the controller, the contact address and the hosting provider are never
 * written in the repository: the build reads them from its environment, LEGAL_CONTROLLER_NAME,
 * LEGAL_CONTACT_EMAIL and LEGAL_HOSTING_PROVIDER (repository variables of GitHub Actions,
 * passed by the Pages workflow). When one is missing, the pages show its placeholder, so that
 * a local build or the CI of a pull request still works; with LEGAL_REQUIRED=1 (the Pages
 * workflow) the build stops instead, so that a placeholder is never published.
 * Astro escapes every value in text and attributes; the e-mail address is also checked and
 * percent-encoded in its mailto: link.
 */
const missing: string[] = [];

function fromEnv(name: string, placeholder: string): string {
  const value = (process.env[name] ?? "").trim();
  if (!value) {
    missing.push(name);
    return placeholder;
  }
  if (/[\u0000-\u001f\u007f]/.test(value)) throw new Error(`Legal pages: ${name} contains a control character.`);
  return value;
}

const controller = fromEnv("LEGAL_CONTROLLER_NAME", "[CONTROLLER_NAME]");
const contact = fromEnv("LEGAL_CONTACT_EMAIL", "[CONTACT_EMAIL]");
const host = fromEnv("LEGAL_HOSTING_PROVIDER", "[HOSTING_PROVIDER]");

if (process.env.LEGAL_REQUIRED === "1" && missing.length) {
  throw new Error(
    `Legal pages: ${missing.join(", ")} not set. Set them as repository variables of GitHub Actions ` +
      "(Settings, Secrets and variables, Actions, Variables): the privacy policy and the terms are " +
      "never published with a placeholder.",
  );
}

const EMAIL = /^[A-Za-z0-9.!#$&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)+$/;
if (!missing.includes("LEGAL_CONTACT_EMAIL") && !EMAIL.test(contact)) {
  throw new Error("Legal pages: LEGAL_CONTACT_EMAIL is not an e-mail address.");
}

/** mailto: link of the contact address; the placeholder keeps a link so the pages look the same. */
function mailto(address: string): string {
  const at = address.lastIndexOf("@");
  if (at < 0) return `mailto:${encodeURIComponent(address)}`;
  return `mailto:${encodeURIComponent(address.slice(0, at))}@${address.slice(at + 1).toLowerCase()}`;
}

/** The one place for the identity of the controller and the provider, read at build time. */
export const LEGAL = {
  controller,
  contact,
  host,
  /** Date of the last change of either page, YYYY-MM-DD. */
  updated: "2026-12-27",
} as const;

const L = {
  mobile: "https://github.com/HouseCairn/housecairn-mobile",
  relay: "https://github.com/HouseCairn/housecairn-relay",
  threatModel: "https://github.com/HouseCairn/housecairn-mobile/blob/main/docs/threat-model.md",
  subscription: "https://github.com/HouseCairn/housecairn-relay/blob/main/docs/subscription.md",
  selfHosting: "https://github.com/HouseCairn/housecairn-relay/blob/main/docs/self-hosting.md",
  apple: "https://www.apple.com/legal/privacy/",
  google: "https://policies.google.com/privacy",
  googleTransfers: "https://policies.google.com/privacy/frameworks",
  github: "https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement",
  cnil: "https://www.cnil.fr/",
  opf: "https://world.openproductsfacts.org/",
  off: "https://world.openfoodfacts.org/",
} as const;

type Link = { href: string; label: string };
/** A paragraph, a list, or a paragraph followed by links. */
export type Block = string | { list: string[] } | { p: string; links: Link[] };
export type Section = { h: string; body: Block[] };
export interface LegalDoc { title: string; description: string; h1: string; lead: string; sections: Section[] }
export interface LegalDict { updated: string; privacy: LegalDoc; terms: LegalDoc; seeAlso: { privacy: string; terms: string } }

const mail: Link = { href: mailto(LEGAL.contact), label: LEGAL.contact };

export const legal: Record<Lang, LegalDict> = {
  en: {
    updated: "Last updated:",
    seeAlso: { privacy: "Privacy policy", terms: "Terms of use" },
    privacy: {
      title: "Privacy policy · HouseCairn",
      description: "What the HouseCairn mobile app and the hosted relay of family sync do with your data: no account, no telemetry, content encrypted end to end.",
      h1: "Privacy policy",
      lead: "This policy covers the HouseCairn mobile app and the hosted relay, the server of the paid family sync. In short: the app has no account and no telemetry, your homes stay on your phone, and what family sync sends is encrypted before it leaves the phone, so the relay cannot read it.",
      sections: [
        {
          h: "Who is responsible",
          body: [
            `The controller of the data processed by the hosted relay is ${LEGAL.controller}, the maintainer of HouseCairn, acting as an individual.`,
            { p: "For any question or request about your data:", links: [mail] },
          ],
        },
        {
          h: "What the app never does",
          body: [
            { list: [
              "No account: you do not give a name, an e-mail address or a phone number to use the app or family sync.",
              "No telemetry, no analytics, no crash reporting, no remote configuration, no advertising and no tracker.",
              "The app talks only to the relay or the HouseCairn server you chose, to the store and to the push service of your phone, and, if you allow it, to the open product databases described below. Nothing else.",
            ] },
          ],
        },
        {
          h: "The three ways to use the app",
          body: [
            { list: [
              "Alone: your homes stay on your phone. Nothing is sent to the maintainer. If the system backup of an Android phone is on, Android can include the app's database in your Google backup, which the app does not encrypt; the encrypted export of the app is the backup it controls.",
              "With a relay or a HouseCairn server you run, or that someone else runs: the data goes to the address you typed, and whoever runs that server is responsible for it, not the maintainer. A HouseCairn server holds your homes in clear; the app says so before anything is sent.",
              "Family sync on the hosted relay, run by the maintainer: described in the rest of this policy.",
            ] },
          ],
        },
        {
          h: "What the hosted relay receives",
          body: [
            "Your phones encrypt everything before it leaves them, with keys that only the phones of your family hold. The relay stores what they send and gives it back; it holds no key and cannot read the content: rooms, items, tasks, notes, budgets, photos, names of homes and of members.",
            "What the relay does see, because it needs it to work:",
            { list: [
              "the number of phones of a family space, their public keys, and when phones are added or removed (the membership log; member names stay encrypted);",
              "the sizes of what is sent, rounded up (to 1 KiB for changes and 64 KiB for photos), the times of every upload and download, and the total volume stored;",
              "the IP address of the phones;",
              "the push token of each phone, used to wake it when another phone of the family changed something;",
              "the state of the subscription of the space: the store (Apple or Google), a SHA-256 hash of the purchase identifier, the product, the expiry date, the state (active, grace, expired, refunded) and the time of the latest information from the store.",
            ] },
            "The relay never keeps a name, an e-mail address, a store account, a price, a currency, a country, a receipt or a purchase token: the proof of purchase is checked with the store, then dropped. The stores never learn which family space a purchase pays for. The relay itself writes no access log, and never writes push tokens to its logs.",
            "In front of the relay, the reverse proxy of the hosted service logs every request: the IP address, the date and time, the host name, the route, the status, the size and the user agent. Authentication headers are masked and never written.",
            { p: "The full list, with what the relay can and cannot do, is in the threat model of the app:", links: [{ href: L.threatModel, label: "Threat model" }] },
          ],
        },
        {
          h: "Why, and on what legal basis",
          body: [
            { list: [
              "Storing and passing on the encrypted data of your family, waking your phones and checking your subscription with the store: these are needed to provide family sync, which you subscribe to (performance of a contract, article 6(1)(b) of the GDPR).",
              "Counting requests per IP address on the routes used without a token, to limit their rate and protect the service against abuse: the legitimate interest of keeping the service secure and available (article 6(1)(f) of the GDPR).",
              "Looking up a scanned barcode in Open Products Facts and Open Food Facts, from your phone: your consent, asked at your first scan (article 6(1)(a) of the GDPR). You withdraw it at any time in the settings of the app, with Online lookup of barcodes; nothing is looked up after that.",
              "Logging the requests at the reverse proxy, for security and to diagnose faults: the legitimate interest of keeping the service secure and working (article 6(1)(f) of the GDPR).",
            ] },
          ],
        },
        {
          h: "How long",
          body: [
            { list: [
              "Encrypted data: as long as the family space exists. Within it, the relay keeps the two latest snapshots of the space and drops older changes 30 days after a newer snapshot covers them; the file of a deleted photo is deleted 30 days later.",
              "Membership log and subscription state: as long as the family space exists.",
              "Push token: until the phone removes it (when it leaves the family), until the push service reports it is no longer valid, or until the space is deleted.",
              "IP addresses in the relay: kept only as counts of requests, per hour, and deleted by the daily clean-up of the relay once the hour is over.",
              "Request log of the reverse proxy: 90 days.",
              "When a subscription ends (expiry or refund), the space stays readable for 30 days, then the relay deletes it with its files. A space that is never paid for is deleted 30 days after its creation. The app warns you 7 days and 1 day before. The data on your phones is never touched.",
              "Backups of the hosted relay: kept for 7 days. A deleted family space, and what is deleted from a space, also disappears from the backups at most 7 days later.",
            ] },
          ],
        },
        {
          h: "Who else receives data",
          body: [
            `Hosting: the hosted relay, its data, its backups and the push gateway of the project are hosted in the European Union by ${LEGAL.host}, which acts as a processor.`,
            "Apple and Google sell the subscription and process its payment and your store account under their own privacy policies; the maintainer never sees them. The relay sends them the proof of purchase to check it, and receives the state of the subscription. To wake your phones, the relay sends a push token to Apple (APNs) or Google (Firebase Cloud Messaging), directly or through the push gateway of the project; the message carries no content. Apple and Google may process these data outside the European Union, in the United States in particular. Apple bases these transfers on the standard contractual clauses of the European Commission. Google relies on the adequacy decisions of the Commission, among them the EU-U.S. Data Privacy Framework, under which it is certified, and on the standard contractual clauses where no adequacy decision applies.",
            { p: "Their policies:", links: [{ href: L.apple, label: "Apple" }, { href: L.google, label: "Google" }, { href: L.googleTransfers, label: "Google, data transfers" }] },
            "On Android with a UnifiedPush distributor, the relay sends the wake-up, encrypted and empty, to the address of the distributor you chose.",
            "Barcodes: only if you allow it at your first scan, the phone sends the scanned barcode to Open Products Facts, then Open Food Facts, to fill in the product. They see the code and the IP address of the phone; no name, home, account or identifier of the phone. This goes from your phone to them, not through the maintainer.",
            { p: "The databases:", links: [{ href: L.opf, label: "Open Products Facts" }, { href: L.off, label: "Open Food Facts" }] },
            "A relay you host yourself may use the push gateway of the project to wake phones. The gateway then receives the push token and the address of the calling relay, and keeps only hourly counts of wake-ups, under a SHA-256 hash of the token and under the address of the relay, to limit their rate; the daily clean-up deletes them once the hour is over. Your data is never sold, and never used for advertising.",
          ],
        },
        {
          h: "Your rights",
          body: [
            "Under the GDPR you have the right to access your data, to have it corrected or erased, to restrict or object to its processing, and to receive it in a portable format. Write to the contact address above.",
            "The relay knows no name and no e-mail address, so a request alone may not be enough to find your family space (article 11 of the GDPR): the reply will tell you what is needed. You will never be asked for your recovery code or your keys.",
            "You also act on your data yourself: each phone can leave the family, an admin phone can remove other phones, and the app exports every home to an encrypted file. If you cancel the subscription in the store, it runs until the end of the period already paid; then the space is read-only for 30 days, and deleted.",
            { p: "You may lodge a complaint with the French data protection authority, the CNIL, or with the authority of the country where you live:", links: [{ href: L.cnil, label: "cnil.fr" }] },
          ],
        },
        {
          h: "This website",
          body: [
            "housecairn.app uses no cookies, no analytics and no external resources. It is served by GitHub Pages, and GitHub processes the connection data, such as the IP address, under its own privacy statement. GitHub may process them in the United States: it is certified under the EU-U.S. Data Privacy Framework, covered by an adequacy decision of the European Commission, and also relies on the standard contractual clauses of the Commission.",
            { p: "GitHub's statement:", links: [{ href: L.github, label: "GitHub General Privacy Statement" }] },
          ],
        },
        {
          h: "Changes",
          body: ["When this policy changes, the date at the top of the page changes with it."],
        },
      ],
    },
    terms: {
      title: "Terms of use · HouseCairn",
      description: "The terms of the HouseCairn mobile app and of family sync on the hosted relay: the subscription, its end, self-hosting and the licence.",
      h1: "Terms of use",
      lead: "These terms cover the HouseCairn mobile app and family sync on the hosted relay, the optional paid service that keeps the phones of a family in sync. The app itself is free.",
      sections: [
        {
          h: "Who provides the service",
          body: [
            `Family sync on the hosted relay is provided by ${LEGAL.controller}, the maintainer of HouseCairn, acting as an individual.`,
            { p: "Contact:", links: [mail] },
          ],
        },
        {
          h: "The subscription",
          body: [
            { list: [
              "Family sync is an auto-renewable subscription, monthly or yearly, bought in the App Store or in Google Play.",
              "Its price is €0.99 a month or €9.99 a year. The price that applies is the one the store shows before you buy, in your currency.",
              "A free trial of 14 days is offered through the store, to people the store finds eligible.",
              "One subscription covers one family space: every home and every phone of the family, within the storage limit the relay announces.",
            ] },
          ],
        },
        {
          h: "Payment, cancellation and refunds",
          body: [
            "The store sells the subscription and handles its payment, its renewal, its cancellation and refunds, under its own terms. The maintainer receives no payment details and cannot cancel or refund a purchase. To cancel, use the subscription settings of your Apple account or of Google Play; the app links to the page of the store.",
          ],
        },
        {
          h: "When the subscription ends",
          body: [
            "When a subscription ends, by expiry or refund, the family space becomes read-only for 30 days: the phones can still download, but not send. The app tells you 7 days and 1 day before the deletion. Then the relay deletes the space and its files, which leave its backups at most 7 days later. A space that is never paid for has 30 days from its creation to subscribe.",
            "The data on your phones is never deleted, whatever the state of the subscription. What a phone could not send waits on it, and goes once the space is paid again.",
          ],
        },
        {
          h: "Self-hosting, at no cost",
          body: [
            "The relay is free software. You can run your own and type its address in the settings of the app, at no cost and without any purchase.",
            { p: "How to host the relay:", links: [{ href: L.selfHosting, label: "Self-hosting the relay" }] },
          ],
        },
        {
          h: "Your responsibilities",
          body: [
            "Keep the recovery code of your family in a safe place. The relay holds no key: neither the relay nor the maintainer can open your data or give it back if every phone and the recovery code are lost. Keep an export of your homes as a backup.",
            "Do not use the service to harm it or others, for example by trying to get around its limits. The relay limits the number of requests and the storage of each family space.",
          ],
        },
        {
          h: "Availability and liability",
          body: [
            "HouseCairn is in development and its current version is in beta; the latest final version is 0.7.0. The hosted relay is provided without a guarantee of availability; it may be interrupted, for example for maintenance.",
            "The liability of the maintainer is limited to what French law allows. Nothing in these terms limits the rights that consumers have under French and European Union law.",
          ],
        },
        {
          h: "Free software",
          body: [
            "The app, the relay and the web application are free software under the GNU Affero General Public License, version 3 only (AGPL-3.0-only). These terms cover the hosted service; the licence covers the software.",
            { p: "The licence and the source code:", links: [{ href: LINKS.license, label: "AGPL-3.0-only" }, { href: L.mobile, label: "The app" }, { href: L.relay, label: "The relay" }] },
          ],
        },
        {
          h: "Personal data",
          body: ["What the app and the relay process, and your rights, are described in the privacy policy."],
        },
        {
          h: "Law",
          body: [
            "These terms are governed by French law. If you are a consumer, you also keep the protection of the law of the country where you live, and you may go to the courts of that country.",
            "When these terms change, the date at the top of the page changes with them.",
          ],
        },
      ],
    },
  },

  fr: {
    updated: "Dernière mise à jour :",
    seeAlso: { privacy: "Politique de confidentialité", terms: "Conditions d’utilisation" },
    privacy: {
      title: "Politique de confidentialité · HouseCairn",
      description: "Ce que l’application mobile HouseCairn et le relais hébergé de la synchronisation familiale font de vos données : aucun compte, aucune télémétrie, contenu chiffré de bout en bout.",
      h1: "Politique de confidentialité",
      lead: "Cette politique couvre l’application mobile HouseCairn et le relais hébergé, le serveur de la synchronisation familiale payante. En bref : l’application n’a ni compte ni télémétrie, vos logements restent sur votre téléphone, et ce que la synchronisation familiale envoie est chiffré avant de quitter le téléphone, si bien que le relais ne peut pas le lire.",
      sections: [
        {
          h: "Le responsable",
          body: [
            `Le responsable du traitement des données traitées par le relais hébergé est ${LEGAL.controller}, mainteneur de HouseCairn, en tant que personne physique.`,
            { p: "Pour toute question ou demande sur vos données :", links: [mail] },
          ],
        },
        {
          h: "Ce que l’application ne fait jamais",
          body: [
            { list: [
              "Aucun compte : vous ne donnez ni nom, ni adresse e-mail, ni numéro de téléphone pour utiliser l’application ou la synchronisation familiale.",
              "Aucune télémétrie, aucune mesure d’audience, aucun rapport de plantage, aucune configuration à distance, aucune publicité et aucun traceur.",
              "L’application ne parle qu’au relais ou au serveur HouseCairn que vous avez choisi, au store et au service de notifications de votre téléphone, et, si vous l’autorisez, aux bases de produits ouvertes décrites plus bas. Rien d’autre.",
            ] },
          ],
        },
        {
          h: "Les trois façons d’utiliser l’application",
          body: [
            { list: [
              "Seul : vos logements restent sur votre téléphone. Rien n’est envoyé au mainteneur. Si la sauvegarde système d’un téléphone Android est activée, Android peut inclure la base de l’application dans votre sauvegarde Google, que l’application ne chiffre pas ; l’export chiffré de l’application est la sauvegarde qu’elle maîtrise.",
              "Avec un relais ou un serveur HouseCairn que vous hébergez, ou qu’un tiers héberge : les données vont à l’adresse que vous avez saisie, et c’est l’exploitant de ce serveur qui en répond, pas le mainteneur. Un serveur HouseCairn garde vos logements en clair ; l’application le dit avant tout envoi.",
              "La synchronisation familiale sur le relais hébergé par le mainteneur : décrite dans la suite de cette politique.",
            ] },
          ],
        },
        {
          h: "Ce que reçoit le relais hébergé",
          body: [
            "Vos téléphones chiffrent tout avant envoi, avec des clés que seuls les téléphones de votre famille détiennent. Le relais garde ce qu’ils envoient et le leur rend ; il ne détient aucune clé et ne peut pas lire le contenu : pièces, équipements, tâches, notes, budgets, photos, noms des logements et des membres.",
            "Ce que le relais voit, parce qu’il en a besoin pour fonctionner :",
            { list: [
              "le nombre de téléphones d’un espace familial, leurs clés publiques, et quand des téléphones sont ajoutés ou retirés (le journal des membres ; les noms des membres restent chiffrés) ;",
              "la taille de ce qui est envoyé, arrondie (à 1 Kio pour les modifications et 64 Kio pour les photos), l’heure de chaque envoi et de chaque téléchargement, et le volume total stocké ;",
              "l’adresse IP des téléphones ;",
              "le jeton de notification de chaque téléphone, qui sert à le réveiller quand un autre téléphone de la famille a modifié quelque chose ;",
              "l’état de l’abonnement de l’espace : le store (Apple ou Google), une empreinte SHA-256 de l’identifiant de l’achat, le produit, la date d’expiration, l’état (actif, période de grâce, expiré, remboursé) et l’heure de la dernière information reçue du store.",
            ] },
            "Le relais ne garde jamais de nom, d’adresse e-mail, de compte de store, de prix, de devise, de pays, de reçu ni de jeton d’achat : la preuve d’achat est vérifiée auprès du store, puis écartée. Les stores ne savent jamais quel espace familial un achat paie. Le relais lui-même n’écrit aucun journal d’accès, et n’écrit jamais les jetons de notification dans ses journaux.",
            "Devant le relais, le proxy inverse du service hébergé journalise chaque requête : l’adresse IP, la date et l’heure, le nom d’hôte, la route, le statut, la taille et l’agent utilisateur. Les en-têtes d’authentification sont masqués et jamais écrits.",
            { p: "La liste complète, avec ce que le relais peut faire et ne peut pas faire, est dans le modèle de menace de l’application (en anglais) :", links: [{ href: L.threatModel, label: "Modèle de menace" }] },
          ],
        },
        {
          h: "Pourquoi, et sur quelle base légale",
          body: [
            { list: [
              "Garder et transmettre les données chiffrées de votre famille, réveiller vos téléphones et vérifier votre abonnement auprès du store : c’est nécessaire pour fournir la synchronisation familiale à laquelle vous vous abonnez (exécution d’un contrat, article 6, paragraphe 1, b) du RGPD).",
              "Compter les requêtes par adresse IP sur les routes utilisées sans jeton, pour en limiter le débit et protéger le service des abus : l’intérêt légitime de garder le service sûr et disponible (article 6, paragraphe 1, f) du RGPD).",
              "Rechercher un code-barres scanné dans Open Products Facts et Open Food Facts, depuis votre téléphone : votre consentement, demandé à votre premier scan (article 6, paragraphe 1, a) du RGPD). Vous le retirez à tout moment dans les réglages de l’application, par Recherche en ligne des codes-barres ; plus rien n’est recherché ensuite.",
              "Journaliser les requêtes au proxy inverse, pour la sécurité et le diagnostic des pannes : l’intérêt légitime de garder le service sûr et en état de marche (article 6, paragraphe 1, f) du RGPD).",
            ] },
          ],
        },
        {
          h: "Combien de temps",
          body: [
            { list: [
              "Données chiffrées : tant que l’espace familial existe. Le relais y garde les deux derniers instantanés de l’espace et supprime les modifications plus anciennes 30 jours après qu’un instantané plus récent les couvre ; le fichier d’une photo supprimée est effacé 30 jours plus tard.",
              "Journal des membres et état de l’abonnement : tant que l’espace familial existe.",
              "Jeton de notification : jusqu’à ce que le téléphone le retire (quand il quitte la famille), que le service de notifications le déclare invalide, ou que l’espace soit supprimé.",
              "Adresses IP dans le relais : gardées seulement sous forme de compteurs de requêtes, par heure, et effacées par le nettoyage quotidien du relais une fois l’heure passée.",
              "Journal des requêtes du proxy inverse : 90 jours.",
              "Quand un abonnement prend fin (expiration ou remboursement), l’espace reste lisible 30 jours, puis le relais le supprime avec ses fichiers. Un espace jamais payé est supprimé 30 jours après sa création. L’application vous prévient 7 jours et 1 jour avant. Les données de vos téléphones ne sont jamais touchées.",
              "Sauvegardes du relais hébergé : gardées 7 jours. Un espace familial supprimé, et ce qui est supprimé d’un espace, disparaissent aussi des sauvegardes au plus tard 7 jours après.",
            ] },
          ],
        },
        {
          h: "Qui d’autre reçoit des données",
          body: [
            `Hébergement : le relais hébergé, ses données, ses sauvegardes et la passerelle de notifications du projet sont hébergés dans l’Union européenne par ${LEGAL.host}, sous-traitant.`,
            "Apple et Google vendent l’abonnement et traitent son paiement et votre compte de store selon leurs propres politiques de confidentialité ; le mainteneur ne les voit jamais. Le relais leur envoie la preuve d’achat pour la vérifier, et reçoit l’état de l’abonnement. Pour réveiller vos téléphones, le relais envoie un jeton de notification à Apple (APNs) ou à Google (Firebase Cloud Messaging), directement ou par la passerelle de notifications du projet ; le message ne contient rien. Apple et Google peuvent traiter ces données hors de l’Union européenne, notamment aux États-Unis. Apple fonde ces transferts sur les clauses contractuelles types de la Commission européenne. Google s’appuie sur les décisions d’adéquation de la Commission, dont celle du cadre de protection des données UE-États-Unis (Data Privacy Framework), auquel il est certifié, et sur les clauses contractuelles types là où aucune décision d’adéquation ne s’applique.",
            { p: "Leurs politiques :", links: [{ href: L.apple, label: "Apple" }, { href: L.google, label: "Google" }, { href: L.googleTransfers, label: "Google, transferts de données" }] },
            "Sur Android avec un distributeur UnifiedPush, le relais envoie le réveil, chiffré et vide, à l’adresse du distributeur que vous avez choisi.",
            "Codes-barres : seulement si vous l’autorisez à votre premier scan, le téléphone envoie le code-barres scanné à Open Products Facts, puis à Open Food Facts, pour remplir la fiche du produit. Ils voient le code et l’adresse IP du téléphone ; aucun nom, logement, compte ni identifiant du téléphone. Cela va de votre téléphone à eux, sans passer par le mainteneur.",
            { p: "Les bases :", links: [{ href: L.opf, label: "Open Products Facts" }, { href: L.off, label: "Open Food Facts" }] },
            "Un relais que vous hébergez peut utiliser la passerelle de notifications du projet pour réveiller les téléphones. La passerelle reçoit alors le jeton de notification et l’adresse du relais appelant, et ne garde que des compteurs horaires de réveils, sous une empreinte SHA-256 du jeton et sous l’adresse du relais, pour en limiter le débit ; le nettoyage quotidien les efface une fois l’heure passée. Vos données ne sont jamais vendues, ni utilisées pour de la publicité.",
          ],
        },
        {
          h: "Vos droits",
          body: [
            "Le RGPD vous donne le droit d’accéder à vos données, de les faire rectifier ou effacer, d’en limiter le traitement ou de vous y opposer, et de les recevoir dans un format portable. Écrivez à l’adresse de contact ci-dessus.",
            "Le relais ne connaît ni nom ni adresse e-mail : une demande seule peut donc ne pas suffire à retrouver votre espace familial (article 11 du RGPD) ; la réponse vous dira ce qu’il faut. On ne vous demandera jamais votre code de récupération ni vos clés.",
            "Vous agissez aussi vous-même sur vos données : chaque téléphone peut quitter la famille, un téléphone administrateur peut retirer les autres, et l’application exporte chaque logement dans un fichier chiffré. Si vous résiliez l’abonnement dans le store, il court jusqu’à la fin de la période déjà payée ; l’espace passe ensuite 30 jours en lecture seule, puis il est supprimé.",
            { p: "Vous pouvez adresser une réclamation à la CNIL, ou à l’autorité du pays où vous vivez :", links: [{ href: L.cnil, label: "cnil.fr" }] },
          ],
        },
        {
          h: "Ce site",
          body: [
            "housecairn.app n’utilise ni cookie, ni mesure d’audience, ni ressource externe. Il est servi par GitHub Pages, et GitHub traite les données de connexion, comme l’adresse IP, selon sa propre déclaration de confidentialité. GitHub peut les traiter aux États-Unis : il est certifié au cadre de protection des données UE-États-Unis (Data Privacy Framework), couvert par une décision d’adéquation de la Commission européenne, et s’appuie aussi sur les clauses contractuelles types de la Commission.",
            { p: "La déclaration de GitHub (en anglais) :", links: [{ href: L.github, label: "GitHub General Privacy Statement" }] },
          ],
        },
        {
          h: "Modifications",
          body: ["Quand cette politique change, la date en haut de la page change avec elle."],
        },
      ],
    },
    terms: {
      title: "Conditions d’utilisation · HouseCairn",
      description: "Les conditions de l’application mobile HouseCairn et de la synchronisation familiale sur le relais hébergé : l’abonnement, sa fin, l’auto-hébergement et la licence.",
      h1: "Conditions d’utilisation",
      lead: "Ces conditions couvrent l’application mobile HouseCairn et la synchronisation familiale sur le relais hébergé, le service payant et facultatif qui garde les téléphones d’une famille synchronisés. L’application elle-même est gratuite.",
      sections: [
        {
          h: "Qui fournit le service",
          body: [
            `La synchronisation familiale sur le relais hébergé est fournie par ${LEGAL.controller}, mainteneur de HouseCairn, en tant que personne physique.`,
            { p: "Contact :", links: [mail] },
          ],
        },
        {
          h: "L’abonnement",
          body: [
            { list: [
              "La synchronisation familiale est un abonnement à renouvellement automatique, mensuel ou annuel, acheté dans l’App Store ou dans Google Play.",
              "Son prix est de 0,99\u00a0€ par mois ou 9,99\u00a0€ par an. Le prix qui s’applique est celui que le store affiche avant l’achat, dans votre devise.",
              "Un essai gratuit de 14 jours est proposé par le store, aux personnes que le store juge éligibles.",
              "Un abonnement couvre un espace familial : tous les logements et tous les téléphones de la famille, dans la limite de stockage annoncée par le relais.",
            ] },
          ],
        },
        {
          h: "Paiement, résiliation et remboursement",
          body: [
            "Le store vend l’abonnement et en gère le paiement, le renouvellement, la résiliation et le remboursement, selon ses propres conditions. Le mainteneur ne reçoit aucune donnée de paiement et ne peut ni résilier ni rembourser un achat. Pour résilier, passez par les réglages d’abonnement de votre compte Apple ou de Google Play ; l’application renvoie vers la page du store.",
          ],
        },
        {
          h: "À la fin de l’abonnement",
          body: [
            "Quand un abonnement prend fin, par expiration ou remboursement, l’espace familial passe en lecture seule pendant 30 jours : les téléphones peuvent encore télécharger, mais plus envoyer. L’application vous prévient 7 jours et 1 jour avant la suppression. Le relais supprime ensuite l’espace et ses fichiers, qui quittent ses sauvegardes au plus tard 7 jours après. Un espace jamais payé a 30 jours à partir de sa création pour s’abonner.",
            "Les données de vos téléphones ne sont jamais supprimées, quel que soit l’état de l’abonnement. Ce qu’un téléphone n’a pas pu envoyer y attend, et part dès que l’espace est de nouveau payé.",
          ],
        },
        {
          h: "Auto-hébergement, gratuit",
          body: [
            "Le relais est un logiciel libre. Vous pouvez héberger le vôtre et saisir son adresse dans les réglages de l’application, gratuitement et sans aucun achat.",
            { p: "Héberger le relais (en anglais) :", links: [{ href: L.selfHosting, label: "Self-hosting the relay" }] },
          ],
        },
        {
          h: "Vos responsabilités",
          body: [
            "Gardez le code de récupération de votre famille en lieu sûr. Le relais ne détient aucune clé : ni le relais ni le mainteneur ne peuvent ouvrir vos données ni vous les rendre si tous les téléphones et le code de récupération sont perdus. Gardez un export de vos logements comme sauvegarde.",
            "N’utilisez pas le service pour lui nuire ou nuire à d’autres, par exemple en cherchant à contourner ses limites. Le relais limite le nombre de requêtes et le stockage de chaque espace familial.",
          ],
        },
        {
          h: "Disponibilité et responsabilité",
          body: [
            "HouseCairn est en développement et sa version actuelle est en bêta ; la dernière version finale est la 0.7.0. Le relais hébergé est fourni sans garantie de disponibilité ; il peut être interrompu, par exemple pour maintenance.",
            "La responsabilité du mainteneur est limitée dans la mesure permise par le droit français. Rien dans ces conditions ne limite les droits que les consommateurs tiennent du droit français et du droit de l’Union européenne.",
          ],
        },
        {
          h: "Logiciel libre",
          body: [
            "L’application, le relais et l’application web sont des logiciels libres sous licence publique générale GNU Affero, version 3 seulement (AGPL-3.0-only). Ces conditions couvrent le service hébergé ; la licence couvre le logiciel.",
            { p: "La licence et le code source :", links: [{ href: LINKS.license, label: "AGPL-3.0-only" }, { href: L.mobile, label: "L’application" }, { href: L.relay, label: "Le relais" }] },
          ],
        },
        {
          h: "Données personnelles",
          body: ["Ce que l’application et le relais traitent, et vos droits, sont décrits dans la politique de confidentialité."],
        },
        {
          h: "Droit applicable",
          body: [
            "Ces conditions sont régies par le droit français. Si vous êtes consommateur, vous gardez aussi la protection de la loi du pays où vous vivez, et pouvez saisir les tribunaux de ce pays.",
            "Quand ces conditions changent, la date en haut de la page change avec elles.",
          ],
        },
      ],
    },
  },
};
