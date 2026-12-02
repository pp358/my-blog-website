import type { Metadata } from "next";
import type { CategorySlug } from "@/lib/categories";

export const locales = ["en", "hi"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function withLocale(lang: Locale, path: string) {
  if (/^https?:\/\//.test(path)) return path;
  const [pathname, query] = path.split("?");
  const bare = pathname.replace(/^\/(en|hi)(?=\/|$)/, "") || "/";
  const localized = bare === "/" ? `/${lang}/` : `/${lang}${bare.startsWith("/") ? bare : `/${bare}`}`;
  const href = localized.endsWith("/") ? localized : `${localized}/`;
  return query ? `${href}?${query}` : href;
}

export function swapLocale(pathname: string, lang: Locale) {
  return withLocale(lang, pathname || "/");
}

export function localeFromPath(pathname: string): Locale {
  return pathname === "/hi" || pathname.startsWith("/hi/") ? "hi" : "en";
}

type CategoryCopy = {
  name: string;
  shortName: string;
  description: string;
  intro: string;
  homeHeading: string;
};

type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export type Dictionary = {
  meta: {
    siteName: string;
    defaultTitle: string;
    description: string;
    ogLocale: string;
  };
  skip: string;
  language: string;
  searchLabel: string;
  searchPlaceholder: string;
  heroSearchPlaceholder: string;
  search: string;
  openMenu: string;
  closeMenu: string;
  readArticle: string;
  featured: string;
  startHere: string;
  viewAll: string;
  latestKicker: string;
  latestHeading: string;
  emptyArticles: string;
  heroKicker: string;
  heroTitle: string;
  heroDek: string;
  heroImageAlt: string;
  newsletterKicker: string;
  newsletterTitle: string;
  newsletterNote: string;
  newsletterEmail: string;
  newsletterButton: string;
  newsletterLegend: string;
  footerRead: string;
  footerSite: string;
  footerBlurb: string;
  footerIllustrations: string;
  rights: string;
  published: string;
  updated: string;
  minuteRead: string;
  share: string;
  copyLink: string;
  copied: string;
  email: string;
  related: string;
  onThisPage: string;
  moreIn: string;
  showMore: string;
  home: string;
  categoryKicker: string;
  financeNotice: string;
  aboutAuthor: string;
  searchKicker: string;
  searchTitle: string;
  searchResults: string;
  searchDek: string;
  searchPagePlaceholder: string;
  articleCount: string;
  noResults: string;
  preparingSearch: string;
  notFoundKicker: string;
  notFoundTitle: string;
  notFoundBody: string;
  goHome: string;
  searchArticles: string;
  policyNote: string;
  contactName: string;
  contactEmail: string;
  contactMessage: string;
  contactButton: string;
  contactFormNote: string;
  links: {
    about: string;
    contact: string;
    editorial: string;
    privacy: string;
    terms: string;
    disclaimer: string;
  };
  categories: Record<CategorySlug, CategoryCopy>;
  pages: Record<
    "about" | "contact" | "privacy" | "terms" | "disclaimer" | "editorial",
    { kicker: string; title: string; description: string; blocks: Block[] }
  >;
};

const en: Dictionary = {
  meta: {
    siteName: "Bright Hearth",
    defaultTitle: "Bright Hearth — Money guides, bedtime stories, and everyday learning",
    description:
      "Read original finance guides, bedtime stories, motivational tales, and practical notes on learning in English or Hindi.",
    ogLocale: "en_IN",
  },
  skip: "Skip to content",
  language: "Language",
  searchLabel: "Search articles",
  searchPlaceholder: "Search articles",
  heroSearchPlaceholder: "Search for a budget, a story, a habit",
  search: "Search",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  readArticle: "Read article",
  featured: "Featured",
  startHere: "Start here",
  viewAll: "View all",
  latestKicker: "Just published",
  latestHeading: "Latest articles",
  emptyArticles: "No articles yet. Add an MDX file under the content folder to publish the first one.",
  heroKicker: "A reading room for ordinary days",
  heroTitle: "Clear money guides, gentle stories, and ideas you can use this week.",
  heroDek:
    "Bright Hearth is an independent editorial site. Read the same pieces in English or Hindi: household finances, original bedtime stories, short motivational tales, and notes on learning.",
  heroImageAlt:
    "An illustration of a quiet reading corner with an open book, a leafy plant, a window, and a small jar of coins.",
  newsletterKicker: "Newsletter",
  newsletterTitle: "A letter, when we are ready",
  newsletterNote:
    "We may one day send a short note when new guides and stories are published. Signup is not open. This form does not collect or store an email address.",
  newsletterEmail: "Email address",
  newsletterButton: "Not open yet",
  newsletterLegend: "Newsletter signup is not available",
  footerRead: "Read",
  footerSite: "The site",
  footerBlurb:
    "Money guides, bedtime stories, and everyday learning, in English and Hindi. Finance writing on this site is educational information only. It is not individualized financial, investment, tax, or legal advice.",
  footerIllustrations: "Illustrations on this site were drawn for Bright Hearth.",
  rights: "All rights reserved.",
  published: "Published",
  updated: "Updated",
  minuteRead: "{n} min read",
  share: "Share",
  copyLink: "Copy link",
  copied: "Copied",
  email: "Email",
  related: "Related articles",
  onThisPage: "On this page",
  moreIn: "More in {name}",
  showMore: "Show more articles",
  home: "Home",
  categoryKicker: "Category",
  financeNotice:
    "Educational information only. This article is not individualized financial, investment, tax, or legal advice. Examples use invented numbers so the method is easier to follow.",
  aboutAuthor: "About the editorial team",
  searchKicker: "Search",
  searchTitle: "Find an article",
  searchResults: "Results for “{query}”",
  searchDek:
    "Search looks through titles, descriptions, categories, and tags in your browser, in the language you are reading. Bright Hearth does not run a separate search service.",
  searchPagePlaceholder: "Try budget, bedtime, or morning",
  articleCount: "{n} articles",
  noResults: "Nothing matches that search. Try a shorter word, or browse a category from the menu.",
  preparingSearch: "Preparing the article list.",
  notFoundKicker: "404",
  notFoundTitle: "This page is not on the shelf.",
  notFoundBody: "The address may be mistyped, or the article may have moved. Try a search, or return to the homepage.",
  goHome: "Go home",
  searchArticles: "Search articles",
  policyNote:
    "Starter text for this website. Replace the placeholder contact details before you publish, and ask a qualified person to review the policies if you need them to cover a real business.",
  contactName: "Name",
  contactEmail: "Email",
  contactMessage: "Message",
  contactButton: "Not available",
  contactFormNote: "The form is switched off. It does not collect what you type.",
  links: {
    about: "About",
    contact: "Contact",
    editorial: "Editorial policy",
    privacy: "Privacy policy",
    terms: "Terms and conditions",
    disclaimer: "Disclaimer",
  },
  categories: {
    finance: {
      name: "Finance",
      shortName: "Finance",
      description:
        "Plain-language guides to household budgets, deposits, and loans, written as education rather than personal advice.",
      intro:
        "Everyday money, explained calmly. These guides use clearly invented examples so you can follow the arithmetic. They are not a plan for your own finances.",
      homeHeading: "Household money, without the fog",
    },
    "bedtime-stories": {
      name: "Bedtime Stories",
      shortName: "Bedtime",
      description:
        "Original bedtime stories about animals, night skies, and small acts of kindness, written to be read aloud.",
      intro:
        "Short original stories for the last few minutes of the day. The rabbits, elephants, and stars in these pages were created for Bright Hearth.",
      homeHeading: "Stories for the last light",
    },
    "motivational-stories": {
      name: "Motivational Stories",
      shortName: "Motivation",
      description:
        "Original fictional stories about patience, practice, and beginning again, told without promises of success.",
      intro:
        "Fictional stories about keeping going. They are meant to encourage a reader, not to guarantee an outcome.",
      homeHeading: "Tales about keeping going",
    },
    "life-and-learning": {
      name: "Life and Learning",
      shortName: "Learning",
      description:
        "Practical notes on time, reading, and daily routines that you can adapt to your own household.",
      intro:
        "Ideas for ordinary days: how to look after your hours, your reading, and the start of the morning. Keep what fits and leave the rest.",
      homeHeading: "Habits for ordinary days",
    },
  },
  pages: {
    about: {
      kicker: "About",
      title: "About us",
      description: "What Bright Hearth is, who writes it, and what the site does not claim to be.",
      blocks: [
        { type: "p", text: "Bright Hearth is a reading site with four sections: finance guides, children's bedtime stories, motivational stories, and articles on life and learning. Every article is available in English and Hindi. The aim is to publish clear, original writing that people can read slowly, in the language they prefer." },
        { type: "p", text: "Articles are credited to the Bright Hearth Editorial Team. That name is a byline for whoever edits this site. It is not a registered company, and it is not a claim of a financial licence, teaching qualification, medical qualification, or other credential." },
        { type: "p", text: "A legal name, postal address, and company registration are not published here yet. The contact email shown on the site is a placeholder: hello@example.com. Replace it with an inbox you control before you invite readers to write to you." },
        { type: "p", text: "The stories are fiction. The finance and learning articles are general education. None of them are personal advice. Illustrations are original drawings made for this website." },
      ],
    },
    contact: {
      kicker: "Contact",
      title: "Contact us",
      description: "How to reach the people who publish Bright Hearth, including the placeholder email address.",
      blocks: [
        { type: "p", text: "Placeholder email: hello@example.com. Replace it with an address you actually read. This template does not include a phone number, street address, or company number, because those details should come from you and should not be invented." },
        { type: "h2", text: "What you can write about" },
        { type: "ul", items: ["A correction to an article", "A broken page or a missing image", "A question about reusing an illustration or article", "A privacy request once you are actually collecting information"] },
        { type: "h2", text: "This page does not send messages" },
        { type: "p", text: "There is no contact form that stores or delivers a message. The fields below are a visual placeholder. Nothing you type is submitted." },
      ],
    },
    privacy: {
      kicker: "Privacy",
      title: "Privacy policy",
      description: "What this static version of Bright Hearth does and does not collect about visitors.",
      blocks: [
        { type: "p", text: "Template prepared in December 2026. It has not been reviewed by a lawyer. This describes the first version of the site. Update it if you add analytics, email signup, ads, or a contact form that actually sends." },
        { type: "h2", text: "What this version collects" },
        { type: "p", text: "The site is a collection of static pages in English and Hindi. There are no accounts, no comments, and no newsletter list. The newsletter box and the contact form are switched off." },
        { type: "p", text: "Search runs in your browser. The words you type are placed in the page address. Our code does not send that search to a separate service. The company that hosts the site may still record the address in ordinary server logs." },
        { type: "h2", text: "Children" },
        { type: "p", text: "Some stories are written for children to hear. The site is not set up to collect personal information from children. Do not send a child's name, photo, or contact details to the placeholder email." },
        { type: "h2", text: "Contact" },
        { type: "p", text: "Privacy questions can be sent to hello@example.com only after you replace it with a real inbox. Until then, that address is not a working privacy contact." },
      ],
    },
    terms: {
      kicker: "Terms",
      title: "Terms and conditions",
      description: "The terms for reading Bright Hearth, including what you may do with the articles and illustrations.",
      blocks: [
        { type: "p", text: "Template prepared in December 2026. It has not been reviewed by a lawyer." },
        { type: "h2", text: "Using the site" },
        { type: "p", text: "You may read the pages in English or Hindi, share links to them, and print a copy for your own use. You may not copy the articles or illustrations onto another site, sell them, or present them as your own work without permission." },
        { type: "h2", text: "The writing" },
        { type: "p", text: "Stories are fiction. Finance articles and life articles are general information. They are not a promise that a method will work for you, and they are not a contract for advice." },
        { type: "h2", text: "Liability" },
        { type: "p", text: "The pages are provided as they are. Nothing here limits a right you have under law that cannot be limited." },
      ],
    },
    disclaimer: {
      kicker: "Disclaimer",
      title: "Disclaimer",
      description: "Important limits on Bright Hearth articles, including the finance disclaimer.",
      blocks: [
        { type: "p", text: "Template prepared in December 2026. It has not been reviewed by a lawyer." },
        { type: "h2", text: "Finance" },
        { type: "p", text: "Finance articles are educational information only. They are not individualized financial, investment, tax, or legal advice. They are not a recommendation to buy, sell, or hold any product." },
        { type: "p", text: "Numbers in those articles are invented so a method is easier to follow. Interest rates, fees, tax rules, and loan terms change. Check the current documents from your own provider before you act." },
        { type: "h2", text: "Stories" },
        { type: "p", text: "Bedtime stories and motivational stories are fiction. A character's choice is not instruction, and a story is not evidence that the same result will happen in life." },
        { type: "h2", text: "Life and learning" },
        { type: "p", text: "Articles about time, reading, and routines are general ideas. They are not medical, psychological, or educational advice." },
      ],
    },
    editorial: {
      kicker: "Editorial",
      title: "Editorial policy",
      description: "How Bright Hearth writes, labels examples, chooses images, and handles corrections.",
      blocks: [
        { type: "h2", text: "Two languages, one article" },
        { type: "p", text: "Each article is published in English and Hindi from two files that share a slug. The Hindi page is a translation of the same piece, not a different story. Headings, examples, and cautions should match in meaning." },
        { type: "h2", text: "Examples" },
        { type: "p", text: "When a finance or learning article needs numbers or a sample household, those details are illustrative and marked in the article. The sample articles do not invent statistics, credentials, or quotations from real people." },
        { type: "h2", text: "Images" },
        { type: "p", text: "Illustrations are original drawings created for this website. Alt text should describe the picture in the language of the page." },
        { type: "h2", text: "Corrections" },
        { type: "p", text: "If an article is updated, change updatedAt in both language files when the meaning changes. A meaningful factual correction should be visible in both languages." },
      ],
    },
  },
};

const hi: Dictionary = {
  meta: {
    siteName: "ब्राइट हार्थ",
    defaultTitle: "ब्राइट हार्थ — पैसे की बात, सोते समय की कहानियाँ, और रोज़ का सीखना",
    description:
      "वित्त की सरल बातें, बच्चों की कहानियाँ, प्रेरणादायक कथाएँ और सीखने के लेख अंग्रेज़ी और हिन्दी दोनों में पढ़ें।",
    ogLocale: "hi_IN",
  },
  skip: "सामग्री पर जाएँ",
  language: "भाषा",
  searchLabel: "लेख खोजें",
  searchPlaceholder: "लेख खोजें",
  heroSearchPlaceholder: "बजट, कहानी या आदत खोजें",
  search: "खोजें",
  openMenu: "मेनू खोलें",
  closeMenu: "मेनू बंद करें",
  readArticle: "लेख पढ़ें",
  featured: "चयनित",
  startHere: "यहीं से पढ़ें",
  viewAll: "सभी देखें",
  latestKicker: "हाल में प्रकाशित",
  latestHeading: "नए लेख",
  emptyArticles: "अभी कोई लेख नहीं है। पहला लेख प्रकाशित करने के लिए content फ़ोल्डर में एक MDX फ़ाइल जोड़ें।",
  heroKicker: "साधारण दिनों के लिए एक वाचनालय",
  heroTitle: "पैसे की साफ़ बात, कोमल कहानियाँ, और विचार जो इस हफ़्ते काम आएँ।",
  heroDek:
    "ब्राइट हार्थ एक स्वतंत्र पठन-साइट है। वही लेख अंग्रेज़ी और हिन्दी में पढ़ें: घर का वित्त, मौलिक बाल कहानियाँ, छोटी प्रेरणा कथाएँ, और सीखने की बातें।",
  heroImageAlt:
    "एक शांत पढ़ने के कोने का चित्र, जिसमें खुली किताब, पौधा, खिड़की और सिक्कों का छोटा जार है।",
  newsletterKicker: "पत्र",
  newsletterTitle: "जब हम तैयार हों, एक पत्र",
  newsletterNote:
    "नए लेख छपने पर हम कभी एक छोटा पत्र भेज सकते हैं। साइनअप अभी खुला नहीं है। यह फ़ॉर्म ईमेल पता इकट्ठा या सहेजता नहीं है।",
  newsletterEmail: "ईमेल पता",
  newsletterButton: "अभी उपलब्ध नहीं",
  newsletterLegend: "पत्र की सदस्यता अभी उपलब्ध नहीं है",
  footerRead: "पढ़ें",
  footerSite: "साइट",
  footerBlurb:
    "पैसे की बात, सोते समय की कहानियाँ और रोज़ का सीखना, अंग्रेज़ी और हिन्दी में। यहाँ का वित्त लेख केवल शिक्षा है। यह आपकी व्यक्तिगत वित्तीय, निवेश, कर या कानूनी सलाह नहीं है।",
  footerIllustrations: "इस साइट के चित्र ब्राइट हार्थ के लिए बनाए गए हैं।",
  rights: "सर्वाधिकार सुरक्षित।",
  published: "प्रकाशित",
  updated: "अद्यतन",
  minuteRead: "{n} मिनट का पठन",
  share: "साझा करें",
  copyLink: "लिंक कॉपी करें",
  copied: "कॉपी हो गया",
  email: "ईमेल",
  related: "संबंधित लेख",
  onThisPage: "इस पृष्ठ पर",
  moreIn: "{name} में और",
  showMore: "और लेख दिखाएँ",
  home: "मुखपृष्ठ",
  categoryKicker: "श्रेणी",
  financeNotice:
    "यह केवल शैक्षिक जानकारी है। यह लेख आपकी व्यक्तिगत वित्तीय, निवेश, कर या कानूनी सलाह नहीं है। उदाहरणों के आँकड़े काल्पनिक हैं, ताकि तरीका समझना आसान हो।",
  aboutAuthor: "संपादकीय टीम के बारे में",
  searchKicker: "खोज",
  searchTitle: "लेख खोजें",
  searchResults: "“{query}” के परिणाम",
  searchDek:
    "खोज आपके ब्राउज़र में उसी भाषा के शीर्षक, विवरण, श्रेणी और टैग देखती है जिस भाषा में आप पढ़ रहे हैं। ब्राइट हार्थ कोई अलग खोज सेवा नहीं चलाता।",
  searchPagePlaceholder: "बजट, कहानी या सुबह आज़माएँ",
  articleCount: "{n} लेख",
  noResults: "इस खोज से कुछ नहीं मिला। छोटा शब्द आज़माएँ, या मेनू से कोई श्रेणी खोलें।",
  preparingSearch: "लेखों की सूची तैयार हो रही है।",
  notFoundKicker: "404",
  notFoundTitle: "यह पृष्ठ शेल्फ पर नहीं है।",
  notFoundBody: "पता गलत हो सकता है, या लेख कहीं और चला गया हो। खोजें, या मुखपृष्ठ पर लौटें।",
  goHome: "मुखपृष्ठ",
  searchArticles: "लेख खोजें",
  policyNote:
    "यह इस वेबसाइट का प्रारंभिक पाठ है। प्रकाशन से पहले प्लेसहोल्डर संपर्क विवरण बदलें। यदि ये नीतियाँ किसी वास्तविक व्यवसाय पर लागू करनी हों, तो किसी योग्य व्यक्ति से समीक्षा कराएँ।",
  contactName: "नाम",
  contactEmail: "ईमेल",
  contactMessage: "संदेश",
  contactButton: "उपलब्ध नहीं",
  contactFormNote: "फ़ॉर्म बंद है। आप जो लिखते हैं, वह कहीं नहीं जाता।",
  links: {
    about: "हमारे बारे में",
    contact: "संपर्क",
    editorial: "संपादकीय नीति",
    privacy: "गोपनीयता नीति",
    terms: "नियम और शर्तें",
    disclaimer: "अस्वीकरण",
  },
  categories: {
    finance: {
      name: "वित्त",
      shortName: "वित्त",
      description:
        "घर के बजट, जमा और ऋण की सरल बातें। ये लेख शिक्षा हैं, व्यक्तिगत सलाह नहीं।",
      intro:
        "रोज़ के पैसे, शांत भाषा में। इन लेखों के उदाहरण काल्पनिक हैं, ताकि हिसाब दिख सके। ये आपके अपने वित्त की योजना नहीं हैं।",
      homeHeading: "घर के पैसे, बिना कोहरे के",
    },
    "bedtime-stories": {
      name: "सोते समय की कहानियाँ",
      shortName: "कहानियाँ",
      description:
        "जानवरों, रात के आकाश और छोटी दयालुता की मौलिक कहानियाँ, ज़ोर से पढ़ने के लिए।",
      intro:
        "दिन के आखिरी मिनटों के लिए छोटी मौलिक कहानियाँ। इनमें खरगोश, हाथी और तारे इसी साइट के लिए रचे गए हैं।",
      homeHeading: "आखिरी रोशनी की कहानियाँ",
    },
    "motivational-stories": {
      name: "प्रेरणादायक कहानियाँ",
      shortName: "प्रेरणा",
      description:
        "धैर्य, अभ्यास और फिर से शुरू करने की काल्पनिक कहानियाँ, बिना सफलता के वादे के।",
      intro:
        "डटे रहने की काल्पनिक कहानियाँ। ये हौसला देने के लिए हैं, किसी नतीजे की गारंटी नहीं।",
      homeHeading: "डटे रहने की कथाएँ",
    },
    "life-and-learning": {
      name: "जीवन और सीखना",
      shortName: "सीखना",
      description:
        "समय, पढ़ने और रोज़ की दिनचर्या पर व्यावहारिक बातें, जिन्हें आप अपने घर के हिसाब से बदल सकते हैं।",
      intro:
        "साधारण दिनों के लिए विचार: अपने घंटों, पढ़ने और सुबह की शुरुआत का ख्याल। जो जँचे रखें, बाकी छोड़ दें।",
      homeHeading: "साधारण दिनों की आदतें",
    },
  },
  pages: {
    about: {
      kicker: "परिचय",
      title: "हमारे बारे में",
      description: "ब्राइट हार्थ क्या है, कौन लिखता है, और यह साइट किस बात का दावा नहीं करती।",
      blocks: [
        { type: "p", text: "ब्राइट हार्थ एक पठन-साइट है। इसमें चार भाग हैं: वित्त, बच्चों की सोते समय की कहानियाँ, प्रेरणादायक कहानियाँ, और जीवन व सीखने के लेख। हर लेख अंग्रेज़ी और हिन्दी दोनों में है। मकसद साफ़, मौलिक लेखन है, जिसे लोग अपनी भाषा में धीरे पढ़ सकें।" },
        { type: "p", text: "लेखों पर ब्राइट हार्थ संपादकीय टीम का नाम है। यह इस साइट के संपादकों का लेखकीय नाम है। यह कोई पंजीकृत कंपनी नहीं है, और न ही वित्तीय लाइसेंस, अध्यापन योग्यता, चिकित्सा योग्यता या किसी अन्य प्रमाण का दावा है।" },
        { type: "p", text: "कानूनी नाम, डाक पता और कंपनी पंजीकरण यहाँ अभी नहीं दिए गए हैं। साइट पर दिखा ईमेल hello@example.com एक प्लेसहोल्डर है। पाठकों को लिखने के लिए बुलाने से पहले इसे अपने असली पते से बदलें।" },
        { type: "p", text: "कहानियाँ कल्पना हैं। वित्त और सीखने के लेख सामान्य शिक्षा हैं। इनमें से कोई व्यक्तिगत सलाह नहीं है। चित्र इस वेबसाइट के लिए बनाए गए मौलिक चित्र हैं।" },
      ],
    },
    contact: {
      kicker: "संपर्क",
      title: "संपर्क करें",
      description: "ब्राइट हार्थ के प्रकाशकों तक पहुँचने का तरीका, प्लेसहोल्डर ईमेल के साथ।",
      blocks: [
        { type: "p", text: "प्लेसहोल्डर ईमेल: hello@example.com। इसे उस पते से बदलें जिसे आप सच में पढ़ते हैं। इस टेम्पलेट में फ़ोन नंबर, सड़क का पता या कंपनी नंबर नहीं है, क्योंकि ये विवरण आपसे आने चाहिए और इन्हें गढ़ा नहीं जाना चाहिए।" },
        { type: "h2", text: "आप किस बारे में लिख सकते हैं" },
        { type: "ul", items: ["किसी लेख में सुधार", "टूटा पृष्ठ या गायब चित्र", "किसी लेख या चित्र के उपयोग की अनुमति", "जब आप सच में जानकारी इकट्ठा करने लगें, तब गोपनीयता का अनुरोध"] },
        { type: "h2", text: "यह पृष्ठ संदेश नहीं भेजता" },
        { type: "p", text: "कोई ऐसा फ़ॉर्म नहीं है जो संदेश सहेजे या पहुँचाए। नीचे के खाने केवल दिखावे के लिए हैं। आप जो लिखेंगे, वह कहीं जमा नहीं होगा।" },
      ],
    },
    privacy: {
      kicker: "गोपनीयता",
      title: "गोपनीयता नीति",
      description: "ब्राइट हार्थ का यह स्थिर संस्करण आगंतुकों के बारे में क्या इकट्ठा करता है और क्या नहीं।",
      blocks: [
        { type: "p", text: "यह टेम्पलेट दिसंबर 2026 में तैयार हुआ है। किसी वकील ने इसकी समीक्षा नहीं की है। यदि आप बाद में विश्लेषण, ईमेल सूची, विज्ञापन या सच में भेजने वाला फ़ॉर्म जोड़ें, तो इस पृष्ठ को पहले बदलें।" },
        { type: "h2", text: "यह संस्करण क्या इकट्ठा करता है" },
        { type: "p", text: "साइट अंग्रेज़ी और हिन्दी के स्थिर पृष्ठ हैं। कोई खाता, टिप्पणी या पत्र-सूची नहीं है। पत्र का डिब्बा और संपर्क फ़ॉर्म बंद हैं।" },
        { type: "p", text: "खोज आपके ब्राउज़र में चलती है। जो शब्द आप लिखते हैं, वे पृष्ठ के पते में आ जाते हैं। हमारा कोड उसे किसी अलग सेवा पर नहीं भेजता। होस्ट करने वाली कंपनी साधारण सर्वर लॉग में वह पता दर्ज कर सकती है।" },
        { type: "h2", text: "बच्चे" },
        { type: "p", text: "कुछ कहानियाँ बच्चों को सुनाने के लिए हैं। यह साइट बच्चों से व्यक्तिगत जानकारी लेने के लिए नहीं बनी। प्लेसहोल्डर ईमेल पर बच्चे का नाम, फ़ोटो या संपर्क न भेजें।" },
        { type: "h2", text: "संपर्क" },
        { type: "p", text: "गोपनीयता के प्रश्न hello@example.com पर तभी भेजें जब आप उसे असली इनबॉक्स से बदल चुके हों। तब तक वह पता काम करने वाला गोपनीयता संपर्क नहीं है।" },
      ],
    },
    terms: {
      kicker: "नियम",
      title: "नियम और शर्तें",
      description: "ब्राइट हार्थ पढ़ने के नियम, और लेखों तथा चित्रों के साथ आप क्या कर सकते हैं।",
      blocks: [
        { type: "p", text: "यह टेम्पलेट दिसंबर 2026 में तैयार हुआ है। किसी वकील ने इसकी समीक्षा नहीं की है।" },
        { type: "h2", text: "साइट का उपयोग" },
        { type: "p", text: "आप पृष्ठ अंग्रेज़ी या हिन्दी में पढ़ सकते हैं, उनके लिंक बाँट सकते हैं, और अपने उपयोग के लिए छाप सकते हैं। बिना अनुमति लेख या चित्र किसी दूसरी साइट पर न चिपकाएँ, न बेचें, और न अपना काम बताएँ।" },
        { type: "h2", text: "लेखन" },
        { type: "p", text: "कहानियाँ कल्पना हैं। वित्त और जीवन के लेख सामान्य जानकारी हैं। ये इस बात का वादा नहीं कि कोई तरीका आप पर काम करेगा, और न ही सलाह का कोई अनुबंध हैं।" },
        { type: "h2", text: "दायित्व" },
        { type: "p", text: "पृष्ठ जैसे हैं वैसे दिए गए हैं। यहाँ कुछ भी उस कानूनी अधिकार को कम नहीं करता जिसे कानून कम होने नहीं देता।" },
      ],
    },
    disclaimer: {
      kicker: "अस्वीकरण",
      title: "अस्वीकरण",
      description: "ब्राइट हार्थ के लेखों की सीमाएँ, जिसमें वित्त का अस्वीकरण भी है।",
      blocks: [
        { type: "p", text: "यह टेम्पलेट दिसंबर 2026 में तैयार हुआ है। किसी वकील ने इसकी समीक्षा नहीं की है।" },
        { type: "h2", text: "वित्त" },
        { type: "p", text: "वित्त लेख केवल शैक्षिक जानकारी हैं। ये आपकी व्यक्तिगत वित्तीय, निवेश, कर या कानूनी सलाह नहीं हैं। ये किसी उत्पाद को खरीदने, बेचने या रखने की सिफ़ारिश नहीं हैं।" },
        { type: "p", text: "उन लेखों की संख्याएँ काल्पनिक हैं, ताकि तरीका समझ आए। ब्याज दर, शुल्क, कर नियम और ऋण की शर्तें बदलती हैं। कदम उठाने से पहले अपने प्रदाता के वर्तमान दस्तावेज़ देखें।" },
        { type: "h2", text: "कहानियाँ" },
        { type: "p", text: "सोते समय की कहानियाँ और प्रेरणादायक कहानियाँ कल्पना हैं। किसी पात्र का चुनाव निर्देश नहीं है, और कहानी इस बात का प्रमाण नहीं कि जीवन में वही परिणाम होगा।" },
        { type: "h2", text: "जीवन और सीखना" },
        { type: "p", text: "समय, पढ़ने और दिनचर्या के लेख सामान्य विचार हैं। ये चिकित्सा, मनोवैज्ञानिक या शैक्षिक सलाह नहीं हैं।" },
      ],
    },
    editorial: {
      kicker: "संपादकीय",
      title: "संपादकीय नीति",
      description: "ब्राइट हार्थ कैसे लिखता है, उदाहरण कैसे चिह्नित करता है, चित्र कैसे चुनता है, और सुधार कैसे करता है।",
      blocks: [
        { type: "h2", text: "दो भाषाएँ, एक लेख" },
        { type: "p", text: "हर लेख अंग्रेज़ी और हिन्दी में छपता है, दो फ़ाइलों से, एक ही स्लग के साथ। हिन्दी पृष्ठ उसी लेख का अनुवाद है, कोई दूसरी कहानी नहीं। शीर्षक, उदाहरण और सावधानियाँ अर्थ में मेल खानी चाहिए।" },
        { type: "h2", text: "उदाहरण" },
        { type: "p", text: "जब वित्त या सीखने के लेख में संख्याएँ या एक नमूना परिवार चाहिए, तो वे विवरण काल्पनिक होते हैं और लेख में ऐसे चिह्नित होते हैं। नमूना लेख आँकड़े, योग्यताएँ या वास्तविक लोगों के उद्धरण गढ़ते नहीं हैं।" },
        { type: "h2", text: "चित्र" },
        { type: "p", text: "चित्र इस वेबसाइट के लिए बनाए गए मौलिक चित्र हैं। ऑल्ट पाठ चित्र को उस भाषा में बताए जिसमें पृष्ठ है।" },
        { type: "h2", text: "सुधार" },
        { type: "p", text: "यदि लेख बदले, और अर्थ बदले, तो दोनों भाषाओं की फ़ाइलों में updatedAt बदलें। कोई महत्वपूर्ण तथ्यात्मक सुधार दोनों भाषाओं में दिखाई देना चाहिए।" },
      ],
    },
  },
};

const dictionaries: Record<Locale, Dictionary> = { en, hi };

export function getDict(lang: Locale) {
  return dictionaries[lang];
}

export function pageMetadata(lang: Locale, path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: withLocale(lang, path),
      languages: {
        en: withLocale("en", path),
        hi: withLocale("hi", path),
        "x-default": withLocale("en", path),
      },
    },
    openGraph: {
      title,
      description,
      url: withLocale(lang, path),
      locale: lang === "hi" ? "hi_IN" : "en_IN",
    },
  };
}

export function fill(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));
}

export type PolicyBlock = Block;
