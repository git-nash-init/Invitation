/** Selling copy for each template, keyed by slug. The facts (name, bullets) come from the database. */
export const SHOWCASE: Record<string, { useCase: string; feel: string }> = {
  royale: {
    feel: "Grand, regal, unforgettable",
    useCase:
      "A big family wedding or sangeet for 300 guests: send each family a link with their own name on the gate, and watch the RSVPs arrive.",
  },
  noor: {
    feel: "Soft, blush and golden",
    useCase:
      "A poolside or garden ceremony. Guests open the arches, hear the music and reply right on the invitation.",
  },
  "rose-invitation": {
    feel: "Romantic, floral, hand-painted",
    useCase:
      "A romantic day wedding. Guests drag the rose petals to reveal the date, a small moment they will talk about.",
  },
  "papercut-magenta": {
    feel: "Bold, festive, layered paper",
    useCase:
      "A mehendi, haldi or full multi-day celebration, with a card for every function and its own time and venue.",
  },
  papercut: {
    feel: "Calm, botanical, modern",
    useCase:
      "An intimate wedding with a modern taste. Clean ceremony cards, a keepsake note and a photo for each function.",
  },
  "destination-resort": {
    feel: "Opulent, celebratory, majestic",
    useCase:
      "A destination wedding or multi-day resort celebration. Guests track the live countdown, view each ceremony venue on maps, and confirm attendance.",
  },
  "sage-envelope": {
    feel: "Handcrafted, botanical, intimate",
    useCase:
      "An elegant floral or garden wedding. Guests unseal the watercolor envelope to reveal the day's itinerary, couple journey, and RSVP form.",
  },
  "crimson-monogram": {
    feel: "Regal, bespoke, timeless",
    useCase:
      "A grand palace wedding. Guests open the gold-embossed crimson monogram card to discover ceremony rituals, destination travel guides, and photo memories.",
  },
  chameli: {
    feel: "Ivory, jasmine and the hills",
    useCase:
      "A heritage or hill-station wedding: guests break the gold wax seal to scatter jasmine petals, scratch the date foil, and browse every function.",
  },
  gaurishankar: {
    feel: "Written by destiny, blessed by Mahadev",
    useCase:
      "A devotional Hindu wedding: Shiv and Parvati's blessings open over the dawn sky above Kailash, followed by flower-shaped ceremony cards and RSVP.",
  },
  marathi: {
    feel: "Storybook, hand-drawn Marathi lagna",
    useCase:
      "A traditional Marathi wedding: the silk antarpat draws up in golden light, guests pull the tassel for the muhurta, and every function sits under a gold mandap.",
  },
  shivshakti: {
    feel: "Sacred, hand-painted, Himalayan dawn",
    useCase:
      "A temple or riverside celebration: Shiva and Parvati walk into the sunrise before silk-trimmed function cards stack as guests scroll.",
  },
  kankotri: {
    feel: "Grand, Gujarati palace garden",
    useCase:
      "A destination palace wedding: diyas light the night pond, peacocks take flight from a carved marble arch, and guests spin the marble wheel to reveal the date.",
  },
  sarovar: {
    feel: "Anand Karaj, ivory, crimson and gold",
    useCase:
      "A Gurudwara Anand Karaj celebration with a gold solitaire opening, Gurbani and the Four Laavan, painted ceremony cards, and rose petals.",
  },
  haveli: {
    feel: "Royal Rajput palace gatefold",
    useCase:
      "A palace or heritage wedding: decorated elephants arrive at the courtyard before the gatefold opens onto carved thrones and a lotus garden.",
  },
  mandir: {
    feel: "Carved temple doors at sunrise",
    useCase:
      "A traditional temple or heritage wedding: brass bells and carved doors open onto a lamp-lined path, polaroid memories, and a scratch-to-reveal date.",
  },
  khat: {
    feel: "Romantic love letter in a meadow",
    useCase:
      "An intimate day or garden wedding: a wax-sealed envelope in wildflowers opens onto soft watercolor florals and every ceremony detail.",
  },
  bagh: {
    feel: "Painted palace garden & lotus pool",
    useCase:
      "A lake or garden wedding: a lattice gate opens onto white marble chhatris, peacocks, and a palace-wall itinerary with elephant processions.",
  },
  gulmohar: {
    feel: "Soft, floral blush & sage",
    useCase:
      "A mehndi-first or garden celebration: breaking the wax seal showers petals across hand-drawn blossoms and pastel ceremony cards.",
  },
  rajwada: {
    feel: "Maroon, gold and marigold grandeur",
    useCase:
      "A grand multi-day palace wedding: carved doors part beneath a swaying marigold toran and rotating gold mandala.",
  },
  mahal: {
    feel: "Rajasthani miniature lake palace",
    useCase:
      "A lake-palace celebration: maroon-and-gold doors swing open to reveal a golden-hour palace scene, scratch-card date, and floral cards.",
  },
  gopuram: {
    feel: "South Indian temple dawn & silk",
    useCase:
      "A Tamil, Telugu or Kannada temple wedding: teak doors open onto a painted gopuram, jasmine strings, and Kanjeevaram-bordered muhurtham cards.",
  },
  agni: {
    feel: "Clean, editorial ivory & terracotta",
    useCase:
      "A modern city or court wedding: fine line-art of the sacred fire and seven phera rings frame a crisp, numbered ceremony schedule.",
  },
  "noor-nikah": {
    feel: "Emerald night, crescent & lanterns",
    useCase:
      "An evening Nikah and Walima: a carved geometric jaali slides open under swinging lanterns and gold calligraphy.",
  },
  phulkari: {
    feel: "Bright, embroidered Punjabi folk",
    useCase:
      "A lively Anand Karaj or Jaggo celebration: stitched dupatta flaps part to reveal vibrant rani-pink, saffron, and mustard ceremony blocks.",
  },
  kolam: {
    feel: "Rice-flour kolam, silk & brass",
    useCase:
      "An early-morning South Indian muhurtham: a kolam draws itself dot by dot before Kanjeevaram silk borders unroll.",
  },
  chamelisagai: {
    feel: "Ivory, jasmine and the hills (Sagai)",
    useCase:
      "An engagement or ring ceremony in the hills: a gold-sealed ivory envelope bursts with jasmine petals onto a framed celebration card.",
  },
  chandni: {
    feel: "Twilight terrace & fairy lights",
    useCase:
      "An evening engagement or cocktail party: fairy-lit marble doors swing open onto a lavender lake terrace.",
  },
  angoothi: {
    feel: "Velvet ring box & marigolds",
    useCase:
      "A traditional ring ceremony or Sagai: a sealed velvet ring box opens onto mehndi hands exchanging rings among marigolds and diyas.",
  },
  roka: {
    feel: "Crimson shagun envelope & chunri",
    useCase:
      "A festive Punjabi or North Indian Roka: a zari shagun envelope opens onto the Roka thali, mithai, and ceremony countdown.",
  },
  vachan: {
    feel: "Temple sunrise engagement promise",
    useCase:
      "A traditional Sagai or Roka: carved temple doors swing open at dawn with arch-shaped schedule cards and swipeable polaroids.",
  },
  mudrika: {
    feel: "Golden-hour meadow ring ceremony",
    useCase:
      "A daytime or garden engagement: a wax-sealed letter in wildflowers zooms open onto watercolor florals and a live countdown.",
  },
  "birthday-arcade": {
    feel: "Neon, loud, retro arcade",
    useCase:
      "An 18th, a 21st or any birthday with a dance floor. Guests press start, the level loads, and the countdown runs like a high score.",
  },
  "birthday-confetti": {
    feel: "Bright, bold, full of confetti",
    useCase:
      "A birthday for anyone who loves colour. Guests pop the balloon to open it and confetti fills the screen.",
  },
  "birthday-polaroid": {
    feel: "Scrapbook, handwritten, nostalgic",
    useCase:
      "A milestone birthday told in photos. Guests flip a taped polaroid and scroll through a scrapbook of your pictures.",
  },
  "baby-cloud": {
    feel: "Soft, dreamy, pastel sky",
    useCase:
      "A baby shower in gentle colours. The clouds part, the moon rises, and guests find the day, the place and the reply form.",
  },
  "baby-jungle": {
    feel: "Playful, leafy, safari",
    useCase:
      "A jungle-themed baby shower. Big leaves swing aside and a lion cub peeks out before the plan for the day appears.",
  },
  "baby-namkaran": {
    feel: "Traditional, warm, marigold",
    useCase:
      "A naming ceremony. The name stays veiled above a swinging cradle until each guest taps to reveal it.",
  },
  "home-griha": {
    feel: "Traditional, carved wood, auspicious",
    useCase:
      "A Griha Pravesh. Guests open the carved front door of your new home to find the puja timings, lunch and directions.",
  },
  "home-keys": {
    feel: "Modern, minimal, editorial",
    useCase:
      "A housewarming party for a first flat. A key turns in the lock, the wall slides open, and the new address is one tap from Maps.",
  },
  "festive-lights": {
    feel: "Glowing, festive, night sky",
    useCase:
      "A Diwali party or any festive evening. The screen is dark until the guest lights the diya, then the lights come on.",
  },
};

/** Designs for occasions other than weddings. The home page's wedding sections leave these out. */
export const CELEBRATION_SLUGS = [
  "chamelisagai",
  "chandni",
  "angoothi",
  "roka",
  "vachan",
  "mudrika",
  "birthday-arcade",
  "birthday-confetti",
  "birthday-polaroid",
  "baby-cloud",
  "baby-jungle",
  "baby-namkaran",
  "home-griha",
  "home-keys",
  "festive-lights",
] as const;
export const isCelebration = (slug: string) => (CELEBRATION_SLUGS as readonly string[]).includes(slug);

export const FALLBACK_SLIDES = [
  { slug: "chameli", name: "Chameli" },
  { slug: "kankotri", name: "Kankotri" },
  { slug: "marathi", name: "Antarpat" },
  { slug: "sarovar", name: "Sarovar" },
  { slug: "royale", name: "The Royale Gate" },
  { slug: "noor", name: "The Noor Solarium" },
  { slug: "rose-invitation", name: "The Rose Pavilion" },
  { slug: "papercut-magenta", name: "The Magenta Lotus" },
];

export const previewVideo = (slug: string) => `/previews/${slug}/preview.mp4`;
export const previewCover = (slug: string) => `/previews/${slug}/cover.webp`;
export const previewStill = (slug: string, n: number) => `/previews/${slug}/still-${n}.webp`;
/** First frame of the preview video. Used as the poster so the video never "jumps" when it starts. */
export const previewPoster = (slug: string) => `/previews/${slug}/poster.webp`;

/**
 * Style groups the visitor can filter by. A design can sit in more than one group.
 * Unknown slugs (templates added later) fall into "All" only until they are listed here.
 */
export const FILTERS = [
  { id: "royal", label: "Royal & grand" },
  { id: "floral", label: "Floral & romantic" },
  { id: "papercut", label: "Papercut & modern" },
  { id: "festive", label: "Festive & devotional" },
  { id: "engagement", label: "Engagement & Sagai" },
  { id: "birthday", label: "Birthdays" },
  { id: "baby", label: "Baby showers & naming" },
  { id: "home", label: "Housewarming & festive" },
] as const;

export const TEMPLATE_GROUPS: Record<string, string[]> = {
  royale: ["royal"],
  noor: ["royal", "floral"],
  "rose-invitation": ["floral"],
  "papercut-magenta": ["papercut", "festive"],
  papercut: ["papercut", "floral"],
  "destination-resort": ["royal", "festive"],
  "sage-envelope": ["floral", "papercut"],
  "crimson-monogram": ["royal", "festive"],
  chameli: ["floral", "royal"],
  gaurishankar: ["festive", "floral"],
  marathi: ["festive", "royal"],
  shivshakti: ["festive", "royal"],
  kankotri: ["royal", "festive"],
  sarovar: ["royal", "festive"],
  haveli: ["royal"],
  mandir: ["festive"],
  khat: ["floral"],
  bagh: ["royal", "floral"],
  gulmohar: ["floral"],
  rajwada: ["royal", "festive"],
  mahal: ["royal"],
  gopuram: ["festive", "royal"],
  agni: ["papercut"],
  "noor-nikah": ["royal", "festive"],
  phulkari: ["festive"],
  kolam: ["festive"],
  chamelisagai: ["engagement", "floral"],
  chandni: ["engagement", "royal"],
  angoothi: ["engagement", "festive"],
  roka: ["engagement", "festive"],
  vachan: ["engagement", "festive"],
  mudrika: ["engagement", "floral"],
  "birthday-arcade": ["birthday"],
  "birthday-confetti": ["birthday"],
  "birthday-polaroid": ["birthday"],
  "baby-cloud": ["baby"],
  "baby-jungle": ["baby"],
  "baby-namkaran": ["baby"],
  "home-griha": ["home"],
  "home-keys": ["home"],
  "festive-lights": ["home"],
};
