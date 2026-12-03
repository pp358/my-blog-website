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
  tileAlt: string;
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
  categoriesHeading: string;
  newsletterKicker: string;
  newsletterTitle: string;
  newsletterNote: string;
  ages: string;
  ageLabel: string;
  readAloud: string;
  publishedBy: string;
  contactUnset: string;
  footerRead: string;
  footerSite: string;
  footerBlurb: string;
  footerIllustrations: string;
  rights: string;
  published: string;
  updated: string;
  minuteRead: string;
  readingTime: string;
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
  categoriesHeading: "Start with a subject",
  newsletterKicker: "New writing",
  newsletterTitle: "New pieces are published on the site",
  newsletterNote:
    "There is no email list. When a guide or a story is ready, it appears here in English and Hindi. You do not need to sign up.",
  ages: "Ages {min}–{max}",
  ageLabel: "Suggested age",
  readAloud: "About {n} min to read aloud",
  publishedBy: "Published by {name}.",
  contactUnset:
    "A public email address has not been set. The publisher can add NEXT_PUBLIC_CONTACT_EMAIL and rebuild when readers should be able to write.",
  footerRead: "Read",
  footerSite: "The site",
  footerBlurb:
    "Money guides, bedtime stories, and everyday learning, in English and Hindi. Finance writing on this site is educational information only. It is not individualized financial, investment, tax, or legal advice.",
  footerIllustrations: "Illustrations on this site were drawn for Bright Hearth.",
  rights: "All rights reserved.",
  published: "Published",
  updated: "Updated",
  minuteRead: "{n} min read",
  readingTime: "Reading time",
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
    "These pages describe this version of Bright Hearth. They have not been reviewed by a lawyer, and they are not a substitute for legal advice.",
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
      tileAlt: "An illustration of a notebook, stacked coins, and a savings jar on a warm wooden table.",
    },
    "bedtime-stories": {
      name: "Bedtime Stories",
      shortName: "Bedtime",
      description:
        "Original bedtime stories about animals, night skies, and small acts of kindness, written to be read aloud.",
      intro:
        "Short original stories for the last few minutes of the day. The rabbits, elephants, and stars in these pages were created for Bright Hearth.",
      homeHeading: "Stories for the last light",
      tileAlt: "An illustration of a small rabbit on a hill, looking at a pale moon above dark trees.",
    },
    "motivational-stories": {
      name: "Motivational Stories",
      shortName: "Motivation",
      description:
        "Original fictional stories about patience, practice, and beginning again, told without promises of success.",
      intro:
        "Fictional stories about keeping going. They are meant to encourage a reader, not to guarantee an outcome.",
      homeHeading: "Tales about keeping going",
      tileAlt: "An illustration of stepping stones climbing a quiet hill toward a warm evening sky.",
    },
    "life-and-learning": {
      name: "Life and Learning",
      shortName: "Learning",
      description:
        "Practical notes on time, reading, and daily routines that you can adapt to your own household.",
      intro:
        "Ideas for ordinary days: how to look after your hours, your reading, and the start of the morning. Keep what fits and leave the rest.",
      homeHeading: "Habits for ordinary days",
      tileAlt: "An illustration of a chair, a stack of books, and a window letting in soft morning light.",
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
        { type: "h2", text: "Who is responsible" },
        { type: "p", text: "Bright Hearth is edited and published independently. The public name of the publisher is shown below. A postal address and a company registration number are not published, because none has been supplied for this site. Nothing here should be read as a financial licence, a teaching qualification, or a medical credential." },
        { type: "p", text: "The stories are original fiction. The finance and learning articles are general education, with invented examples labelled as such. Illustrations are original drawings made for this website. The same article is maintained in English and Hindi." },
      ],
    },
    contact: {
      kicker: "Contact",
      title: "Contact us",
      description: "How to reach the people who publish Bright Hearth.",
      blocks: [
        { type: "p", text: "There is no contact form on this site, and nothing you type into a page is sent to the publisher. If a public email is configured, it is shown below and in the footer. No phone number, street address, or company number is published." },
        { type: "h2", text: "What you can write about" },
        { type: "ul", items: ["A correction to an article, in either language", "A broken page or a missing image", "A question about reusing an illustration or article", "A privacy question about this static site"] },
      ],
    },
    privacy: {
      kicker: "Privacy",
      title: "Privacy policy",
      description: "What this static version of Bright Hearth does and does not collect about visitors.",
      blocks: [
        { type: "p", text: "This describes the site as published in December 2026. It has not been reviewed by a lawyer. If analytics, advertising, an email list, or a working contact form are added later, this page should be updated first." },
        { type: "h2", text: "What this version collects" },
        { type: "p", text: "The site is a collection of static pages in English and Hindi. There are no accounts, no comments, and no email list. There is no newsletter box and no contact form." },
        { type: "p", text: "Search runs in your browser. The words you type are placed in the page address. Our code does not send that search to a separate service. The company that hosts the site may still record the address in ordinary server logs." },
        { type: "h2", text: "Children" },
        { type: "p", text: "Some stories are written for children to hear. The site is not set up to collect personal information from children. Please do not send a child's name, photo, or contact details." },
        { type: "h2", text: "Contact" },
        { type: "p", text: "If a public email is configured, it is shown on the contact page. Use that address for a privacy question about this site. If no email is shown, a public privacy contact has not been published yet." },
      ],
    },
    terms: {
      kicker: "Terms",
      title: "Terms and conditions",
      description: "The terms for reading Bright Hearth, including what you may do with the articles and illustrations.",
      blocks: [
        { type: "p", text: "These terms describe the site as published in December 2026. They have not been reviewed by a lawyer." },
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
        { type: "p", text: "This disclaimer describes the site as published in December 2026. It has not been reviewed by a lawyer." },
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
        { type: "h2", text: "Ownership" },
        { type: "p", text: "Bright Hearth is an independent editorial project. One editor is responsible for what is published. The byline on articles is the Bright Hearth Editorial Team. That name is not a newsroom, a bank, a school, or a licensed advisory firm. The public publisher name and email, when an email has been configured, are on the contact page." },
        { type: "h2", text: "Two languages, one article" },
        { type: "p", text: "Each article is published in English and Hindi from two files that share a web address. The Hindi page is a translation of the same piece, not a different story. Headings, numbers, age labels, cautions, and sources should match in meaning. A correction in one language is published in the other before the page is treated as finished." },
        { type: "h2", text: "Finance" },
        { type: "p", text: "Finance articles are education. Household names and rupee amounts inside an example are invented and labelled. A rate, a tax threshold, or an insurance limit is not copied in as if it will stay true. Where a current rule matters, the article points to the public office that publishes it, such as the Reserve Bank of India, the Deposit Insurance and Credit Guarantee Corporation, or the Income Tax Department. Readers still need their own bank's documents." },
        { type: "h2", text: "Stories" },
        { type: "p", text: "Bedtime stories and motivational stories are original fiction. An age range on a bedtime story is a guide for the adult who is reading aloud. It is not a developmental assessment. Reading time is an estimate from the length of the text." },
        { type: "h2", text: "Images" },
        { type: "p", text: "Illustrations are original drawings created for this website. Alt text describes the picture in the language of the page." },
        { type: "h2", text: "Independence" },
        { type: "p", text: "Articles on this site are not paid placements. If that ever changes, the article itself will say who paid and what was agreed. There is no affiliate programme in this version." },
        { type: "h2", text: "Corrections" },
        { type: "p", text: "When the meaning of an article changes, the updated date changes in both languages. A reader who finds a factual mistake can write to the contact email when one is published. The correction should be visible in English and Hindi." },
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
  categoriesHeading: "किसी विषय से शुरू करें",
  newsletterKicker: "नया लेखन",
  newsletterTitle: "नए लेख इसी साइट पर छपते हैं",
  newsletterNote:
    "कोई ईमेल सूची नहीं है। जब कोई लेख तैयार होता है, वह यहीं अंग्रेज़ी और हिन्दी में दिखता है। साइनअप की ज़रूरत नहीं।",
  ages: "आयु {min}–{max}",
  ageLabel: "सुझाई आयु",
  readAloud: "लगभग {n} मिनट में सुनाएँ",
  publishedBy: "प्रकाशक: {name}.",
  contactUnset:
    "सार्वजनिक ईमेल अभी सेट नहीं है। जब पाठक लिख सकें, तब प्रकाशक NEXT_PUBLIC_CONTACT_EMAIL जोड़कर साइट फिर बना सकता है।",
  footerRead: "पढ़ें",
  footerSite: "साइट",
  footerBlurb:
    "पैसे की बात, सोते समय की कहानियाँ और रोज़ का सीखना, अंग्रेज़ी और हिन्दी में। यहाँ का वित्त लेख केवल शिक्षा है। यह आपकी व्यक्तिगत वित्तीय, निवेश, कर या कानूनी सलाह नहीं है।",
  footerIllustrations: "इस साइट के चित्र ब्राइट हार्थ के लिए बनाए गए हैं।",
  rights: "सर्वाधिकार सुरक्षित।",
  published: "प्रकाशित",
  updated: "अद्यतन",
  minuteRead: "{n} मिनट का पठन",
  readingTime: "पढ़ने का समय",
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
    "ये पृष्ठ ब्राइट हार्थ के इस संस्करण का वर्णन करते हैं। किसी वकील ने इनकी समीक्षा नहीं की है, और ये कानूनी सलाह का विकल्प नहीं हैं।",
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
      tileAlt: "एक कॉपी, सिक्कों के ढेर और बचत के जार का चित्र, गर्म लकड़ी की मेज़ पर।",
    },
    "bedtime-stories": {
      name: "सोते समय की कहानियाँ",
      shortName: "कहानियाँ",
      description:
        "जानवरों, रात के आकाश और छोटी दयालुता की मौलिक कहानियाँ, ज़ोर से पढ़ने के लिए।",
      intro:
        "दिन के आखिरी मिनटों के लिए छोटी मौलिक कहानियाँ। इनमें खरगोश, हाथी और तारे इसी साइट के लिए रचे गए हैं।",
      homeHeading: "आखिरी रोशनी की कहानियाँ",
      tileAlt: "पहाड़ी पर एक छोटे खरगोश का चित्र, जो काले पेड़ों के ऊपर हल्के चाँद को देख रहा है।",
    },
    "motivational-stories": {
      name: "प्रेरणादायक कहानियाँ",
      shortName: "प्रेरणा",
      description:
        "धैर्य, अभ्यास और फिर से शुरू करने की काल्पनिक कहानियाँ, बिना सफलता के वादे के।",
      intro:
        "डटे रहने की काल्पनिक कहानियाँ। ये हौसला देने के लिए हैं, किसी नतीजे की गारंटी नहीं।",
      homeHeading: "डटे रहने की कथाएँ",
      tileAlt: "शांत पहाड़ी पर चढ़ते पत्थर के कदमों का चित्र, गर्म शाम के आसमान की ओर।",
    },
    "life-and-learning": {
      name: "जीवन और सीखना",
      shortName: "सीखना",
      description:
        "समय, पढ़ने और रोज़ की दिनचर्या पर व्यावहारिक बातें, जिन्हें आप अपने घर के हिसाब से बदल सकते हैं।",
      intro:
        "साधारण दिनों के लिए विचार: अपने घंटों, पढ़ने और सुबह की शुरुआत का ख्याल। जो जँचे रखें, बाकी छोड़ दें।",
      homeHeading: "साधारण दिनों की आदतें",
      tileAlt: "कुर्सी, किताबों के ढेर और नरम सुबह की रोशनी देती खिड़की का चित्र।",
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
        { type: "h2", text: "ज़िम्मेदारी किसकी है" },
        { type: "p", text: "ब्राइट हार्थ स्वतंत्र रूप से संपादित और प्रकाशित होता है। प्रकाशक का सार्वजनिक नाम नीचे दिया है। डाक पता और कंपनी पंजीकरण संख्या नहीं दी गई है, क्योंकि इस साइट के लिए वे विवरण नहीं दिए गए। इसे वित्तीय लाइसेंस, अध्यापन योग्यता या चिकित्सा प्रमाण न पढ़ें।" },
        { type: "p", text: "कहानियाँ मौलिक कल्पना हैं। वित्त और सीखने के लेख सामान्य शिक्षा हैं, और उनके उदाहरण काल्पनिक बताकर लिखे गए हैं। चित्र इस वेबसाइट के लिए बनाए गए हैं। वही लेख अंग्रेज़ी और हिन्दी दोनों में रखा जाता है।" },
      ],
    },
    contact: {
      kicker: "संपर्क",
      title: "संपर्क करें",
      description: "ब्राइट हार्थ के प्रकाशक तक पहुँचने का तरीका।",
      blocks: [
        { type: "p", text: "इस साइट पर कोई संपर्क फ़ॉर्म नहीं है, और किसी पृष्ठ पर लिखा गया शब्द प्रकाशक तक नहीं जाता। यदि सार्वजनिक ईमेल सेट है, वह नीचे और फ़ुटर में दिखेगा। फ़ोन नंबर, सड़क का पता या कंपनी नंबर प्रकाशित नहीं है।" },
        { type: "h2", text: "आप किस बारे में लिख सकते हैं" },
        { type: "ul", items: ["किसी भी भाषा के लेख में सुधार", "टूटा पृष्ठ या गायब चित्र", "किसी लेख या चित्र के उपयोग की अनुमति", "इस स्थिर साइट के बारे में गोपनीयता का प्रश्न"] },
      ],
    },
    privacy: {
      kicker: "गोपनीयता",
      title: "गोपनीयता नीति",
      description: "ब्राइट हार्थ का यह स्थिर संस्करण आगंतुकों के बारे में क्या इकट्ठा करता है और क्या नहीं।",
      blocks: [
        { type: "p", text: "यह दिसंबर 2026 में प्रकाशित साइट का वर्णन है। किसी वकील ने इसकी समीक्षा नहीं की है। यदि बाद में विश्लेषण, विज्ञापन, ईमेल सूची या काम करने वाला संपर्क फ़ॉर्म जोड़ा जाए, तो यह पृष्ठ पहले बदलना चाहिए।" },
        { type: "h2", text: "यह संस्करण क्या इकट्ठा करता है" },
        { type: "p", text: "साइट अंग्रेज़ी और हिन्दी के स्थिर पृष्ठ हैं। कोई खाता, टिप्पणी या ईमेल सूची नहीं है। न कोई पत्र का डिब्बा है, न संपर्क फ़ॉर्म।" },
        { type: "p", text: "खोज आपके ब्राउज़र में चलती है। जो शब्द आप लिखते हैं, वे पृष्ठ के पते में आ जाते हैं। हमारा कोड उसे किसी अलग सेवा पर नहीं भेजता। होस्ट करने वाली कंपनी साधारण सर्वर लॉग में वह पता दर्ज कर सकती है।" },
        { type: "h2", text: "बच्चे" },
        { type: "p", text: "कुछ कहानियाँ बच्चों को सुनाने के लिए हैं। यह साइट बच्चों से व्यक्तिगत जानकारी लेने के लिए नहीं बनी। कृपया बच्चे का नाम, फ़ोटो या संपर्क न भेजें।" },
        { type: "h2", text: "संपर्क" },
        { type: "p", text: "यदि सार्वजनिक ईमेल सेट है, वह संपर्क पृष्ठ पर दिखेगा। इस साइट के बारे में गोपनीयता का प्रश्न उसी पते पर लिखें। यदि ईमेल नहीं दिखता, तो सार्वजनिक गोपनीयता संपर्क अभी प्रकाशित नहीं है।" },
      ],
    },
    terms: {
      kicker: "नियम",
      title: "नियम और शर्तें",
      description: "ब्राइट हार्थ पढ़ने के नियम, और लेखों तथा चित्रों के साथ आप क्या कर सकते हैं।",
      blocks: [
        { type: "p", text: "ये नियम दिसंबर 2026 में प्रकाशित साइट का वर्णन करते हैं। किसी वकील ने इनकी समीक्षा नहीं की है।" },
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
        { type: "p", text: "यह अस्वीकरण दिसंबर 2026 में प्रकाशित साइट का वर्णन करता है। किसी वकील ने इसकी समीक्षा नहीं की है।" },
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
        { type: "h2", text: "स्वामित्व" },
        { type: "p", text: "ब्राइट हार्थ एक स्वतंत्र संपादकीय परियोजना है। जो प्रकाशित होता है, उसकी ज़िम्मेदारी एक संपादक की है। लेखों पर ब्राइट हार्थ संपादकीय टीम का नाम है। यह नाम किसी समाचार-कक्ष, बैंक, विद्यालय या लाइसेंसशुदा सलाह फ़र्म का नहीं है। प्रकाशक का सार्वजनिक नाम और ईमेल, जब ईमेल सेट हो, संपर्क पृष्ठ पर हैं।" },
        { type: "h2", text: "दो भाषाएँ, एक लेख" },
        { type: "p", text: "हर लेख अंग्रेज़ी और हिन्दी में छपता है, एक ही पते के साथ। हिन्दी पृष्ठ उसी लेख का अनुवाद है, कोई दूसरी कहानी नहीं। शीर्षक, संख्याएँ, आयु, सावधानियाँ और स्रोत अर्थ में मेल खाने चाहिए। एक भाषा में सुधार दूसरी भाषा में भी छपता है, तभी पृष्ठ पूरा माना जाता है।" },
        { type: "h2", text: "वित्त" },
        { type: "p", text: "वित्त लेख शिक्षा हैं। उदाहरण में घर के नाम और रुपये गढ़े हुए हैं और ऐसे चिह्नित हैं। कोई दर, कर की सीमा या बीमा की सीमा इस तरह नहीं लिखी जाती जैसे वह हमेशा सच रहेगी। जहाँ वर्तमान नियम मायने रखता है, लेख उस सार्वजनिक कार्यालय की ओर इशारा करता है जो उसे छापता है, जैसे भारतीय रिज़र्व बैंक, निक्षेप बीमा और प्रत्यय गारंटी निगम, या आयकर विभाग। पाठक को फिर भी अपने बैंक के दस्तावेज़ चाहिए।" },
        { type: "h2", text: "कहानियाँ" },
        { type: "p", text: "सोते समय की कहानियाँ और प्रेरणादायक कहानियाँ मौलिक कल्पना हैं। सोते समय की कहानी पर आयु सीमा उसे ज़ोर से पढ़ने वाले वयस्क के लिए संकेत है। यह विकास का आकलन नहीं है। पढ़ने का समय पाठ की लंबाई से लगाया गया अनुमान है।" },
        { type: "h2", text: "चित्र" },
        { type: "p", text: "चित्र इस वेबसाइट के लिए बनाए गए मौलिक चित्र हैं। ऑल्ट पाठ चित्र को उस भाषा में बताता है जिसमें पृष्ठ है।" },
        { type: "h2", text: "स्वतंत्रता" },
        { type: "p", text: "इस साइट के लेख सशुल्क स्थान नहीं हैं। यदि कभी ऐसा हो, लेख खुद बताएगा कि किसने भुगतान किया और क्या तय हुआ। इस संस्करण में कोई सहबद्ध कार्यक्रम नहीं है।" },
        { type: "h2", text: "सुधार" },
        { type: "p", text: "जब लेख का अर्थ बदले, दोनों भाषाओं में अद्यतन तिथि बदलती है। जो पाठक तथ्यात्मक गलती पाए, वह प्रकाशित संपर्क ईमेल पर लिख सकता है। सुधार अंग्रेज़ी और हिन्दी दोनों में दिखना चाहिए।" },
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
