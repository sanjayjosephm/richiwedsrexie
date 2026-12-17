// Everything the site says lives here, so wording changes never touch components.

export const couple = {
  groom: {
    short: "Richie",
    name: "Richard Rex.J",
    degree: "B.E. (Mechanical)",
    degreeIcon: { symbol: "⚙️", label: "Mechanical engineering" },
    role: "Sr. AIOps Consultant",
    org: "Aptos India GCC, Bengaluru",
    parents: "Son of (Late) Mr. P.L. John Antony & Mrs. J. Roselin",
    home: "Christianpet, Vellore",
  },
  bride: {
    short: "Rexie",
    name: "A. Rexiline Reshma",
    degree: "B.Sc., M.Sc. (Cardiac)",
    degreeIcon: { symbol: "🫀", label: "Cardiac care" },
    role: "Assistant Professor",
    org: "VELS University, Chennai",
    parents: "Daughter of Mr. J. Anthony Raj & Mrs. A. Siriyapushpam",
    home: "Dharkast, Chennai",
  },
};

export const verse = {
  text: "This is from the Lord, and it is marvelous in our eyes.",
  ref: "Psalm 118:23",
};

export const weddingStart = "2027-01-31T15:15:00+05:30";
export const rsvpDeadline = "10 January 2027";

export const inMemory = [
  { side: "Groom's grandparents", names: "Mr. P.T. Lazar & Mrs. L. Rojammal" },
  { side: "Groom's father", names: "Mr. P.L. John Antony" },
  { side: "Bride's grandfather", names: "Mr. Mathichetty Joseph" },
];

export const blessingsOf = [{ side: "Bride's grandmother", names: "Mrs. Jaya" }];

export type Venue = {
  name: string;
  area: string;
  query: string; // what Google Maps searches for
  link?: string; // exact share link, when we have one
};

export type WeddingEvent = {
  slug: "panthakal" | "engagement" | "wedding" | "reception";
  name: string;
  subtitle: string;
  blurb: string;
  dateLabel: string;
  timeLabel?: string;
  start: string; // ISO, IST
  end?: string; // for all-day events: the last day, inclusive
  allDay?: boolean;
  venue?: Venue;
};

const engagementVenue: Venue = {
  name: "Engagement Venue",
  area: "Chennai",
  query: "12.9404519,80.0703958",
  link: "https://maps.app.goo.gl/va19sJxCe2qdr9Gc7",
};

export const events: WeddingEvent[] = [
  {
    slug: "panthakal",
    name: "Panthakal",
    subtitle: "Pandal Post Ceremony & Nalungu",
    blurb:
      "The first pandal post is raised and blessed on Thursday at the groom's home, followed by the Nalungu celebrations on Thursday and Friday.",
    dateLabel: "Thursday 28 & Friday 29 January 2027",
    timeLabel: "Panthakal on the 28th · Nalungu on the 28th & 29th",
    start: "2027-01-28",
    end: "2027-01-29", // all-day: last day, inclusive
    allDay: true,
    venue: {
      name: "Groom's Residence",
      area: "Christianpet, Katpadi, Vellore",
      query: "Christianpet, Katpadi, Vellore, Tamil Nadu",
    },
  },
  {
    slug: "engagement",
    name: "Engagement",
    subtitle: "The Betrothal",
    blurb: "Two families exchange their blessings and the couple are formally betrothed.",
    dateLabel: "Sunday, 31 January 2027",
    timeLabel: "10:00 AM",
    start: "2027-01-31T10:00:00+05:30",
    end: "2027-01-31T12:00:00+05:30",
    venue: engagementVenue,
  },
  {
    slug: "wedding",
    name: "Holy Matrimony",
    subtitle: "Concelebrated High Mass",
    blurb: "Richard and Rexiline exchange their vows before God, family and friends.",
    dateLabel: "Sunday, 31 January 2027",
    timeLabel: "3:15 PM – 4:30 PM",
    start: "2027-01-31T15:15:00+05:30",
    end: "2027-01-31T16:30:00+05:30",
    venue: {
      name: "Our Lady of Assumption Church",
      area: "Dharkast, Chennai",
      query: "Our Lady of Assumption Church, Dharkas, Chennai",
    },
  },
  {
    slug: "reception",
    name: "Reception",
    subtitle: "Dinner & Celebration",
    blurb: "An evening of dinner, music and good company to celebrate the newlyweds.",
    dateLabel: "Sunday, 31 January 2027",
    timeLabel: "6:30 PM onwards",
    start: "2027-01-31T18:30:00+05:30",
    end: "2027-01-31T22:00:00+05:30",
    venue: {
      name: "Kishkinta Garden",
      area: "Panchavati, Kishkintha Main Rd, Varadharajapuram, Chennai",
      query: "Panchavati Kishkinta, 82, Kishkintha Main Rd, Darkas, Varadharajapuram, Chennai, Tamil Nadu 600132",
      link: "https://maps.app.goo.gl/cxTeTJXwobGZomYg9",
    },
  },
];

export const celebrants = [
  { name: "Rev. Fr. N.T. Irudayaraj", role: "Parish Priest, Christianpet" },
  { name: "Rev. Fr. Leo Dominic", role: "Parish Priest, Dharkast" },
  { name: "Rev. Fr. A. Michael Raj", role: "Parish Priest, Urapakkam" },
  { name: "Rev. Fr. D. Arul Anand", role: "Financial Administrator, Diocese of Chingleput" },
  { name: "Rev. Fr. Arokiya Sundar", role: "Parish Priest, Thirumanur" },
  { name: "Rev. Fr. Lithin", role: "Vincentian Congregation" },
  { name: "Rev. Fr. Peter Raja", role: "The Society of Pilar" },
  { name: "Rev. Fr. George", role: "MMI" },
];

export const compliments = [
  "J. Kiran Thomas Meshine",
  "N. Sasi Kumar",
  "Josphine Freeda",
  "A. Edward Aakash",
];

export const contact = {
  name: "J. Roselin John",
  place: "Christianpet, Vellore",
  phone: "+91 99435 05611",
  tel: "+919943505611",
};

const prodHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  // Vercel sets this to the custom domain once attached, otherwise the .vercel.app address
  url: prodHost ? `https://${prodHost}` : "http://localhost:3000",
};

export const brideVerse = {
  text: "So they are no longer two, but one flesh. What therefore God has joined together, let not man separate.",
  ref: "Matthew 19:6",
};

export const brideCelebrants = [
  { name: "Rev. Fr. Leo Dominic", role: "Parish Priest, Dharkast" },
  { name: "Rev. Fr. A. Michael Raj", role: "Parish Priest, Urapakkam" },
  { name: "Rev. Fr. Immanuel Dasan", role: "Parish Priest, Idaikattur" },
  { name: "Rev. Fr. D. Arul Anand", role: "Financial Administrator, Diocese of Chingleput" },
  { name: "Rev. Fr. Arokiya Sundar", role: "Parish Priest, Thirumanur" },
  { name: "Rev. Fr. Lithin", role: "Vincentian Congregation" },
  { name: "Rev. Fr. Antony Peter Raja", role: "The Society of Pilar" },
  { name: "Rev. Fr. George", role: "MMI" },
];

export type Compliment = { name: string; note?: string };

const brideCompliments: Compliment[] = [
  { name: "Mrs. Roselin John Antony" },
  { name: "Mr. Kiran Thomas – Meshni" },
  { name: "Mr. J. Anthonyraj – A. Siriyapushpam", note: "Ward Councillor" },
  { name: "Mr. M.D. Arulraj – Jesintha Banu", note: "God Parents" },
  { name: "Mr. N. Sasi Kumar – Josephine Freeda", note: "Hyundai" },
  { name: "Mr. A. Edward Akash, B.E., ECE.", note: "Brother" },
];

export type Contact = { name: string; place: string; note?: string; phones: { label: string; tel: string }[] };

// ---- The two invitations: groom's family (/) and bride's family (/bride) ----

export type Side = "groom" | "bride";

type Person = (typeof couple)["groom"];

export type SideConfig = {
  side: Side;
  url: string; // where this version is shared from
  first: { who: string; p: Person };
  second: { who: string; p: Person };
  heroNames: [string, string];
  shortPair: string; // envelope script
  pairName: string; // "Richard & Rexiline"
  footerLine: string;
  title: string;
  description: string;
  events: WeddingEvent[];
  inMemory: typeof inMemory;
  verse: { text: string; ref: string };
  celebrants: { name: string; role: string }[];
  compliments: Compliment[] | null;
  contact: Contact;
};

export const sides: Record<Side, SideConfig> = {
  groom: {
    side: "groom",
    url: site.url,
    first: { who: "The Groom", p: couple.groom },
    second: { who: "The Bride", p: couple.bride },
    heroNames: ["Richard Rex.J", "A. Rexiline Reshma"],
    shortPair: "Richie & Rexie",
    pairName: "Richard & Rexiline",
    footerLine: "Richie weds Rexie",
    title: "Richard & Rexiline · 31 January 2027",
    description:
      "Together with their families, Richard and Rexiline invite you to celebrate their wedding on Sunday, 31 January 2027 in Chennai.",
    events,
    inMemory,
    verse,
    celebrants,
    compliments: compliments.map((name) => ({ name })),
    contact: { name: contact.name, place: contact.place, phones: [{ label: contact.phone, tel: contact.tel }] },
  },
  bride: {
    side: "bride",
    url: prodHost ? "https://rexiewedsrichie.vercel.app" : "http://localhost:3000/bride",
    first: { who: "The Bride", p: couple.bride },
    second: { who: "The Groom", p: couple.groom },
    heroNames: ["A. Rexiline Reshma", "Richard Rex.J"],
    shortPair: "Rexie & Richie",
    pairName: "Rexiline & Richard",
    footerLine: "Rexie weds Richie",
    title: "Rexiline & Richard · 31 January 2027",
    description:
      "Together with their families, Rexiline and Richard invite you to celebrate their wedding on Sunday, 31 January 2027 in Chennai.",
    events: events.map((e) =>
      e.slug === "panthakal"
        ? { ...e, blurb: "The first pandal post is raised and blessed on Thursday, followed by the Nalungu celebrations on Thursday and Friday.", venue: engagementVenue }
        : e.slug === "wedding"
          ? { ...e, blurb: "Rexiline and Richard exchange their vows before God, family and friends." }
          : e,
    ),
    // bride's family first
    inMemory: [...inMemory].sort((a, b) => Number(b.side.startsWith("Bride")) - Number(a.side.startsWith("Bride"))),
    verse: brideVerse,
    celebrants: brideCelebrants,
    compliments: brideCompliments,
    contact: {
      name: "Mr. J. Anthony Raj & Mrs. A. Siriyapushpam",
      note: "Ward Councillor",
      place: "Naduveerapattu, Dharkast, Chennai",
      phones: [
        { label: "+91 97105 65499", tel: "+919710565499" },
        { label: "+91 89391 51766", tel: "+918939151766" },
      ],
    },
  },
};

/** All-day range as calendar dates (YYYYMMDD); the end is exclusive, as calendars expect. */
export function allDayRange(e: WeddingEvent): [string, string] {
  const last = new Date(`${e.end ?? e.start}T00:00:00Z`);
  const after = new Date(last.getTime() + 86400000).toISOString().slice(0, 10);
  return [e.start.replace(/-/g, ""), after.replace(/-/g, "")];
}

export function mapsSearchUrl(v: Venue) {
  if (v.link) return v.link;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.query)}`;
}
export function mapsDirectionsUrl(v: Venue) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(v.query)}`;
}
export function mapsEmbedUrl(v: Venue, zoom = 15) {
  return `https://maps.google.com/maps?q=${encodeURIComponent(v.query)}&z=${zoom}&hl=en&output=embed`;
}
