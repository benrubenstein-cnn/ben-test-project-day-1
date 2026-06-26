// Content model for the article-editing view.
// Headline / byline / summary mirror the Figma frame structure.
// Long-form body uses neutral placeholder copy (the source article text
// is not reproduced here).

export const article = {
  kicker: "Politics",
  readTime: "4 min read",
  headline:
    "Trump says law enforcement crackdown will \u2018go on to other places\u2019 during appearance at police facility in DC",
  authors: [
    { name: "Kristen Holmes", initials: "KH" },
    { name: "Samantha Waldenberg", initials: "SW" },
    { name: "Adam Cancryn", initials: "AC" },
  ],
  timestamp: "Updated 9:41 AM EDT, Fri June 26, 2026",
  status: "in review",
  page: "Unpublished Changes",
  environment: "Non Production",
};

export const tabs = [
  { id: "content", label: "Content" },
  { id: "distribution", label: "Distribution" },
  { id: "settings", label: "Settings" },
  { id: "planning", label: "Planning" },
  { id: "notes", label: "Notes" },
];

export const statusOptions = ["draft", "in review", "approved", "published"];

export const summary = {
  generated: "Generated 10:26 AM EDT, Fri May 8, 2026",
  reviewedNote: "AI-generated summary was reviewed by a CNN editor.",
  bullets: [
    "The president said he plans to expand the law-enforcement and National Guard operation beyond the capital to other jurisdictions.",
    "He made the remarks at a US Park Police facility while meeting law-enforcement agents and National Guard members.",
    "A recent poll indicates a majority of district residents oppose the federal takeover of local policing and military patrols.",
  ],
};

export const heroCaption =
  "Fans pack the stadium during a FIFA World Cup 2026 match. (Photo: Unsplash)";

export const videoPlaylist = {
  title: "Video Playlist",
  items: [
    { id: 1, title: "Makes joke in front of foreign prime minister", duration: "0:59" },
    { id: 2, title: "Official: It takes resources to do the job", duration: "0:36" },
    { id: 3, title: "Report: Unidentified drones fly over military base", duration: "0:35" },
    { id: 4, title: "Rising star wins state Senate primary", duration: "5:24" },
    { id: 5, title: "Leader warns against retaliation after strike", duration: "3:58" },
    { id: 6, title: "Former negotiator warns the strategy is backfiring", duration: "5:22" },
    { id: 7, title: "Lawmaker criticizes handling of the conflict", duration: "6:18" },
    { id: 8, title: "Chief Justice: hostility toward judges must stop", duration: "1:47" },
    { id: 9, title: "Official reacts to a high-profile resignation", duration: "0:38" },
    { id: 10, title: "Long lines at airports during partial shutdown", duration: "0:43" },
  ],
};

// Neutral placeholder body — not the source article's text.
export const body = [
  "The administration signaled on Thursday that an expanded public-safety initiative could extend to additional cities in the coming weeks, framing the effort as a response to concerns raised by local officials and residents.",
  "Officials gathered at a federal facility to brief reporters on the scope of the program, which they described as a coordinated effort between several agencies and supporting personnel.",
  "Supporters argue the approach will improve response times and visibility in high-traffic districts. Critics counter that the measures duplicate existing local resources and raise questions about oversight and accountability.",
  "A spokesperson said the program would be evaluated on a rolling basis, with metrics published for public review. The timeline for any expansion, they added, would depend on coordination with state and municipal partners.",
  "Community organizations have requested additional detail on how the initiative will be funded and how long the deployment is expected to last. Several have asked for a formal comment period before any changes take effect.",
  "Polling released this month suggests residents remain divided, with a sizable share expressing concern about the footprint of federal personnel in their neighborhoods.",
  "Analysts note that similar programs in other jurisdictions have produced mixed results, and that outcomes often depend on close collaboration with local leadership and clear communication with the public.",
  "The story will be updated as additional details become available.",
];

export const embeddedVideo = {
  title: "Officials face loud protests during a visit",
  meta: "0:24 \u2022 Source: CNN",
};

// Mega-footer navigation (condensed from the frame's site map).
export const footerNav = [
  {
    title: "World",
    items: ["Africa", "Americas", "Asia", "Australia", "China", "Europe", "India", "Middle East", "United Kingdom"],
  },
  {
    title: "US Politics",
    items: ["Trump", "Facts First", "CNN Polls", "Elections 2026", "Redistricting Tracker", "Epstein Files"],
  },
  { title: "Business", items: ["Tech", "Media", "Calculators", "Videos"] },
  { title: "Markets", items: ["Pre-markets", "After-Hours", "Fear & Greed", "Investing"] },
  {
    title: "Health",
    items: ["Life, But Better", "Fitness", "Food", "Sleep", "Mindfulness", "Relationships"],
  },
  { title: "Entertainment", items: ["Movies", "Television", "Celebrity"] },
  { title: "Tech", items: ["Innovate"] },
  {
    title: "Style",
    items: ["Arts", "Design", "Fashion", "Architecture", "Luxury", "Beauty", "Video"],
  },
  { title: "Travel", items: ["Destinations", "Food & Drink", "Stay", "News", "Videos"] },
  {
    title: "Sports",
    items: ["Football", "Tennis", "Golf", "Motorsport", "US Sports", "Olympics"],
  },
  { title: "Science", items: ["Space", "Life", "Unearthed"] },
  { title: "Climate", items: ["Solutions", "Weather"] },
  { title: "Weather", items: ["Video", "Climate"] },
  { title: "World Cup 2026", items: [] },
];
