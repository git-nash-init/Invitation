import { cache } from "react";
import { createClient } from "@/lib/supabase/server";

export type Template = {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  highlights: string;
  cover_path: string;
  bullets: string[];
  category_slug: string | null;
};

/**
 * Bundled catalogue fallback (no prices) used when Supabase env vars are not configured locally
 * or if newly added templates have not yet been migrated into the database.
 */
export const BUNDLED_TEMPLATES: Template[] = [
  {
    slug: "chameli",
    name: "Chameli",
    tagline: "A gold-sealed ivory envelope bursts open in golden light and petals, onto a jasmine-and-lantern card above the Himalayas.",
    category: "Wedding",
    highlights: "Wax seal, scratch card, jasmine frame",
    cover_path: "/previews/chameli/cover.webp",
    bullets: ["Gold wax seal with your initials", "Scratch-to-reveal wedding date", "Fixed jasmine-and-lantern frame"],
    category_slug: "floral-pastel",
  },
  {
    slug: "gaurishankar",
    name: "Gauri Shankar",
    tagline: "Shiv's open palm receives Parvati's foot across a dawn sky, then the two of them sit together on Kailash above your names.",
    category: "Wedding",
    highlights: "Dawn sky reveal, Kailash backdrop",
    cover_path: "/previews/gaurishankar/cover.webp",
    bullets: ["Shiv and Parvati seated on Kailash", "Flower-shaped ceremony cards", "Drifting petals, countdown & RSVP"],
    category_slug: "royal-palace",
  },
  {
    slug: "marathi",
    name: "Antarpat",
    tagline: "The silk antarpat draws up in golden light to reveal the bride and groom under a gold mandap in a storybook Marathi wedding.",
    category: "Wedding",
    highlights: "Silk antarpat reveal, gold mandap",
    cover_path: "/previews/marathi/cover.webp",
    bullets: ["Antarpat drawn up in golden light", "Pull tassel to reveal the muhurta", "Arched gold function cards & RSVP"],
    category_slug: "royal-palace",
  },
  {
    slug: "shivshakti",
    name: "Shiv Shakti",
    tagline: "Shiva and Parvati walk hand in hand into the Himalayan sunrise on a beige, gold and maroon card trimmed in silk.",
    category: "Wedding",
    highlights: "Himalayan sunrise, stacking silk cards",
    cover_path: "/previews/shivshakti/cover.webp",
    bullets: ["Himalayan sunrise opening reveal", "Stacking maroon silk function cards", "Scratch date, countdown & photo album"],
    category_slug: "royal-palace",
  },
  {
    slug: "kankotri",
    name: "Kankotri",
    tagline: "A Gujarati palace garden through a carved marble arch: diyas light up the night, the sun rises and peacocks take flight.",
    category: "Wedding",
    highlights: "Lighting diyas, flying peacocks, wheel",
    cover_path: "/previews/kankotri/cover.webp",
    bullets: ["Diyas light up to sunrise palace", "Spin the marble wheel for the date", "Gold ceremony timeline & photo album"],
    category_slug: "royal-palace",
  },
  {
    slug: "sarovar",
    name: "Sarovar",
    tagline: "A gold solitaire opens onto the couple at a Gurudwara sarovar at sunset, with the Four Laavan and every function painted.",
    category: "Sikh Wedding",
    highlights: "Solitaire opening, Four Laavan",
    cover_path: "/previews/sarovar/cover.webp",
    bullets: ["Gold solitaire ring opening", "Gurbani shabad & Four Laavan", "Painted ceremony cards & RSVP"],
    category_slug: "royal-palace",
  },
  {
    slug: "haveli",
    name: "Haveli",
    tagline: "The couple arrives on painted elephants before the gatefold opens onto carved thrones beneath an ivory jaali arch.",
    category: "Wedding",
    highlights: "Elephant arrival, palace gatefold",
    cover_path: "/previews/haveli/cover.webp",
    bullets: ["Painted elephant arrival scene", "Gatefold opening onto carved thrones", "Jharokha musicians & lotus garden"],
    category_slug: "royal-palace",
  },
  {
    slug: "mandir",
    name: "Mandir",
    tagline: "Carved temple doors swing open onto a temple at sunrise, with your names in the sky under hanging brass bells.",
    category: "Wedding",
    highlights: "Carved temple doors, sunrise path",
    cover_path: "/previews/mandir/cover.webp",
    bullets: ["Carved temple doors opening", "Temple-arch frame & polaroid photos", "Scratch-to-reveal date & RSVP"],
    category_slug: "royal-palace",
  },
  {
    slug: "khat",
    name: "Khat",
    tagline: "A wax-sealed letter in a golden-hour meadow opens onto soft watercolour florals and the couple walking into the sunset.",
    category: "Wedding",
    highlights: "Wax-seal letter, watercolour florals",
    cover_path: "/previews/khat/cover.webp",
    bullets: ["Wax-sealed envelope in wildflowers", "Golden-hour meadow scene", "Watercolour floral ceremony cards"],
    category_slug: "floral-pastel",
  },
  {
    slug: "bagh",
    name: "Bagh",
    tagline: "A lattice garden gate swings open onto the couple beside a lotus pool, white marble chhatris and peacocks.",
    category: "Wedding",
    highlights: "Garden gate, lotus pool & chhatris",
    cover_path: "/previews/bagh/cover.webp",
    bullets: ["Glass garden gate opening", "Lotus pool, chhatris & peacocks", "Palace-wall cards & elephant border"],
    category_slug: "floral-pastel",
  },
  {
    slug: "gulmohar",
    name: "Gulmohar",
    tagline: "A wax-sealed blush envelope opens in a shower of drifting petals onto hand-drawn blossoms and pastel ceremony cards.",
    category: "Wedding",
    highlights: "Blush envelope, drifting petals",
    cover_path: "/previews/gulmohar/cover.webp",
    bullets: ["Wax-seal envelope with initials", "Falling petals & blush-sage wash", "Hand-drawn floral schedule & RSVP"],
    category_slug: "floral-pastel",
  },
  {
    slug: "rajwada",
    name: "Rajwada",
    tagline: "Carved maroon-and-gold palace doors swing open beneath a swaying marigold toran and rotating gold mandala.",
    category: "Wedding",
    highlights: "Palace doors, marigold toran",
    cover_path: "/previews/rajwada/cover.webp",
    bullets: ["Carved maroon-and-gold doors", "Swaying marigold toran & diyas", "Rotating mandala & function cards"],
    category_slug: "royal-palace",
  },
  {
    slug: "mahal",
    name: "Mahal",
    tagline: "Painted palace doors swing open onto a golden-hour Rajasthani lake palace with peacocks and floral ceremony cards.",
    category: "Wedding",
    highlights: "Lake palace art, painted doors",
    cover_path: "/previews/mahal/cover.webp",
    bullets: ["Painted maroon-and-gold doors", "Golden-hour lake-palace scene", "Floral cards, scratch date & RSVP"],
    category_slug: "royal-palace",
  },
  {
    slug: "gopuram",
    name: "Gopuram",
    tagline: "Teak temple doors open at dawn onto a painted gopuram, jasmine strings, brass lamps and Kanjeevaram silk borders.",
    category: "South Indian Wedding",
    highlights: "Temple doors, gopuram, jasmine",
    cover_path: "/previews/gopuram/cover.webp",
    bullets: ["Carved teak temple doors", "Painted gopuram & banana leaves", "Silk-bordered muhurtham cards"],
    category_slug: "royal-palace",
  },
  {
    slug: "agni",
    name: "Agni",
    tagline: "Seven circles for seven vows: a quiet, editorial ivory-and-terracotta invitation drawn around the sacred fire.",
    category: "Wedding",
    highlights: "Editorial type, seven phera rings",
    cover_path: "/previews/agni/cover.webp",
    bullets: ["Circle-reveal opening animation", "Line-art sacred fire & seven rings", "Numbered editorial schedule & RSVP"],
    category_slug: "papercut-art",
  },
  {
    slug: "noor-nikah",
    name: "Noor",
    tagline: "A carved geometric jaali slides open under a crescent moon and swinging lanterns in deep emerald and antique gold.",
    category: "Nikah",
    highlights: "Sliding jaali, swinging lanterns",
    cover_path: "/previews/noor-nikah/cover.webp",
    bullets: ["Sliding geometric jaali screen", "Swinging lanterns & calligraphy", "Arched Nikah & Walima cards"],
    category_slug: "royal-palace",
  },
  {
    slug: "phulkari",
    name: "Phulkari",
    tagline: "Hot pink, saffron and mustard Punjabi embroidery stitches itself open from a folded dupatta for Anand Karaj & Jaggo.",
    category: "Punjabi Wedding",
    highlights: "Stitched dupatta, folk brights",
    cover_path: "/previews/phulkari/cover.webp",
    bullets: ["Stitch-open embroidered dupatta", "Jaggo lamp pot & folk lettering", "Bright colour-blocked ceremony cards"],
    category_slug: "royal-palace",
  },
  {
    slug: "kolam",
    name: "Kolam",
    tagline: "A rice-flour kolam draws itself dot by dot before Kanjeevaram silk borders unroll in magenta, gold and parrot green.",
    category: "South Indian Wedding",
    highlights: "Self-drawing kolam, silk border",
    cover_path: "/previews/kolam/cover.webp",
    bullets: ["Self-drawing kolam opening", "Kanjeevaram silk & brass lamp", "Clear muhurtham schedule & RSVP"],
    category_slug: "royal-palace",
  },
  {
    slug: "chamelisagai",
    name: "Chameli Sagai",
    tagline: "A gold-sealed ivory envelope opens in golden light and petals onto a jasmine-and-lantern engagement card above the hills.",
    category: "Engagement",
    highlights: "Wax seal, jasmine & lantern frame",
    cover_path: "/previews/chamelisagai/cover.webp",
    bullets: ["Gold wax seal with your initials", "Golden light & jasmine petal burst", "Engagement schedule, countdown & RSVP"],
    category_slug: "engagement",
  },
  {
    slug: "chandni",
    name: "Chandni",
    tagline: "Fairy-lit marble palace doors swing open under a twilight sky onto a lakeside terrace and floral arch.",
    category: "Engagement",
    highlights: "Fairy-lit marble doors, twilight",
    cover_path: "/previews/chandni/cover.webp",
    bullets: ["Fairy-lit marble doors opening", "Twilight terrace & floral arch", "Countdown, photos & instant RSVP"],
    category_slug: "engagement",
  },
  {
    slug: "angoothi",
    name: "Angoothi",
    tagline: "A velvet ring box tied with gold ribbon opens onto mehndi-painted hands exchanging rings among marigolds and diyas.",
    category: "Engagement",
    highlights: "Velvet ring box, marigold thali",
    cover_path: "/previews/angoothi/cover.webp",
    bullets: ["Sealed red velvet ring box", "Marigold-and-jasmine paper frame", "Ring ceremony countdown & RSVP"],
    category_slug: "engagement",
  },
  {
    slug: "roka",
    name: "Roka",
    tagline: "A zari-bordered red shagun envelope opens onto the Roka thali with mithai, chunri-wrapped coconut and bangles.",
    category: "Engagement",
    highlights: "Shagun envelope, Roka thali",
    cover_path: "/previews/roka/cover.webp",
    bullets: ["Sealed crimson shagun envelope", "Illustrated Roka thali & chunri", "Ceremony timings, maps & RSVP"],
    category_slug: "engagement",
  },
  {
    slug: "vachan",
    name: "Vachan",
    tagline: "Carved temple doors open at sunrise onto a floral-arched temple for your ring ceremony, with polaroid photos and countdown.",
    category: "Engagement",
    highlights: "Temple doors, sunrise, polaroids",
    cover_path: "/previews/vachan/cover.webp",
    bullets: ["Carved temple doors opening", "Scratch-to-reveal engagement date", "Polaroid photo strip & RSVP"],
    category_slug: "engagement",
  },
  {
    slug: "mudrika",
    name: "Mudrika",
    tagline: "A wax-sealed letter in a golden-hour wildflower meadow opens onto watercolour florals for your ring ceremony.",
    category: "Engagement",
    highlights: "Meadow envelope, watercolour art",
    cover_path: "/previews/mudrika/cover.webp",
    bullets: ["Wax-seal letter in wildflowers", "Watercolour floral ceremony cards", "Countdown, photo gallery & RSVP"],
    category_slug: "engagement",
  },
  // Existing Pratham templates
  {
    slug: "royale",
    name: "The Royale Gate",
    tagline: "Maroon and gold double doors swing open on touch, revealing a dusk mandap, the sacred invocation and arched ceremony cards.",
    category: "Royal palace",
    highlights: "6 ceremonies, mandap video",
    cover_path: "/previews/royale/cover.webp",
    bullets: ["Double palace doors swing open", "Mandap video backdrop", "Six arched ceremony cards & RSVP"],
    category_slug: "royal-palace",
  },
  {
    slug: "papercut-magenta",
    name: "The Magenta Lotus",
    tagline: "Layered papercut with a rolling date reveal and a string-pull polaroid gallery.",
    category: "Artisan papercut",
    highlights: "Rolling dials, string pull",
    cover_path: "/previews/papercut-magenta/cover.webp",
    bullets: ["Layered magenta papercut", "Rolling date dials", "String-pull polaroid gallery"],
    category_slug: "papercut-art",
  },
  {
    slug: "rose-invitation",
    name: "The Rose Pavilion",
    tagline: "Ornate floral doors, a draggable rose-petal date reveal and a hanging vine gallery.",
    category: "Floral",
    highlights: "Draggable petals, vine deck",
    cover_path: "/previews/rose-invitation/cover.webp",
    bullets: ["Ornate floral pavilion doors", "Draggable rose-petal date reveal", "Hanging vine photo gallery"],
    category_slug: "floral-pastel",
  },
  {
    slug: "noor",
    name: "The Noor Solarium",
    tagline: "Blush pink and brushed gold arches over an evening palace video, with an RSVP form.",
    category: "Blush and gold",
    highlights: "Gilded arches, RSVP form",
    cover_path: "/previews/noor/cover.webp",
    bullets: ["Blush and brushed gold arches", "Evening palace video backdrop", "Built-in RSVP & guest links"],
    category_slug: "floral-pastel",
  },
  {
    slug: "papercut",
    name: "The Sage Lotus",
    tagline: "Sage green and ivory paper cutouts with traditional motifs and a keepsake note.",
    category: "Botanical sage",
    highlights: "Sage and ivory, keepsake note",
    cover_path: "/previews/papercut/cover.webp",
    bullets: ["Sage and ivory paper cutouts", "Rolling date reveal", "Keepsake note & photo gallery"],
    category_slug: "papercut-art",
  },
  {
    slug: "destination-resort",
    name: "The Grand Resort",
    tagline: "Opulent palace resort celebration with royal countdown, ceremony maps, and keepsake memories.",
    category: "Royal palace",
    highlights: "Countdown timer, ceremony maps",
    cover_path: "/previews/destination-resort/cover.webp",
    bullets: ["Royal palace card opening", "Live wedding countdown timer", "Multi-ceremony maps & RSVP"],
    category_slug: "royal-palace",
  },
  {
    slug: "sage-envelope",
    name: "The Sage Envelope",
    tagline: "Handcrafted sage watercolor envelope with wax seal reveal, event flow cards, and couple journey.",
    category: "Botanical sage",
    highlights: "Wax seal reveal, itinerary cards",
    cover_path: "/previews/sage-envelope/cover.webp",
    bullets: ["Sage watercolor envelope with wax seal", "Event itinerary cards with map links", "Our journey timeline with built-in RSVP"],
    category_slug: "floral-pastel",
  },
  {
    slug: "crimson-monogram",
    name: "The Crimson Monogram",
    tagline: "Deep royal crimson stationery with gold monogram crest, torn-paper dividers, and palace travel guide.",
    category: "Royal palace",
    highlights: "Gold monogram, destination guide",
    cover_path: "/previews/crimson-monogram/cover.webp",
    bullets: ["Royal crimson cover with gold monogram", "Torn-paper ceremony cards with maps", "Udaipur destination guide & RSVP"],
    category_slug: "royal-palace",
  },
  {
    slug: "birthday-arcade",
    name: "Level Up",
    tagline: "A neon arcade birthday: press start, the level loads, and the countdown runs like a high score.",
    category: "Birthday",
    highlights: "Arcade start screen, neon countdown",
    cover_path: "/previews/birthday-arcade/cover.webp",
    bullets: ["Press-start opening with a loading bar", "Four neon colour themes", "Countdown, plan, photos, map and RSVP"],
    category_slug: "birthday",
  },
  {
    slug: "birthday-confetti",
    name: "Confetti Pop",
    tagline: "Pop the balloon to open a bright, bold birthday with confetti all the way down.",
    category: "Birthday",
    highlights: "Balloon pop opening, confetti",
    cover_path: "/previews/birthday-confetti/cover.webp",
    bullets: ["Tap the balloon and it pops", "Bold cards in four colour themes", "Countdown, plan, photos, map and RSVP"],
    category_slug: "birthday",
  },
  {
    slug: "birthday-polaroid",
    name: "Polaroid Party",
    tagline: "A scrapbook birthday: flip the taped polaroid and scroll through your own photos and handwritten notes.",
    category: "Birthday",
    highlights: "Polaroid flip, scrapbook photos",
    cover_path: "/previews/birthday-polaroid/cover.webp",
    bullets: ["A polaroid cover with your photo", "Sticky notes and a photo scrapbook", "Countdown, plan, map and RSVP"],
    category_slug: "birthday",
  },
  {
    slug: "baby-cloud",
    name: "Cloud Nine",
    tagline: "A pastel sky baby shower: the clouds part, the moon rises and the day unfolds.",
    category: "Baby shower",
    highlights: "Clouds part, moon rises",
    cover_path: "/previews/baby-cloud/cover.webp",
    bullets: ["Clouds part to open the invitation", "Soft themes for a boy, a girl or a surprise", "Countdown, plan, photos, map and RSVP"],
    category_slug: "baby-naming",
  },
  {
    slug: "baby-jungle",
    name: "Little Jungle",
    tagline: "A safari baby shower: the leaves swing apart and a lion cub peeks out.",
    category: "Baby shower",
    highlights: "Leaf curtain, peeking lion cub",
    cover_path: "/previews/baby-jungle/cover.webp",
    bullets: ["Leaves swing aside to reveal the day", "Four jungle colour themes", "Countdown, plan, photos, map and RSVP"],
    category_slug: "baby-naming",
  },
  {
    slug: "baby-namkaran",
    name: "Namkaran",
    tagline: "A naming ceremony with a swinging cradle. The name stays veiled until each guest taps to reveal it.",
    category: "Naming ceremony",
    highlights: "Name reveal, swinging cradle",
    cover_path: "/previews/baby-namkaran/cover.webp",
    bullets: ["Guests tap to reveal the name", "Marigold toran, cradle and diyas", "Muhurat, ceremony plan, map and RSVP"],
    category_slug: "baby-naming",
  },
  {
    slug: "home-griha",
    name: "Griha Pravesh",
    tagline: "Open the carved front door of your new home: toran above, rangoli at the step and the puja timings inside.",
    category: "Housewarming",
    highlights: "Doors swing open, rangoli",
    cover_path: "/previews/home-griha/cover.webp",
    bullets: ["Carved doors swing open", "Puja timings, lunch and directions", "Photos of the new home and RSVP"],
    category_slug: "housewarming-festive",
  },
  {
    slug: "home-keys",
    name: "New Keys",
    tagline: "A modern housewarming: a key turns in the lock, the wall slides open and the new address is one tap away.",
    category: "Housewarming",
    highlights: "Key and lock opening, bold type",
    cover_path: "/previews/home-keys/cover.webp",
    bullets: ["A key turns to unlock the invitation", "Big editorial type in four themes", "House tour photos, map and RSVP"],
    category_slug: "housewarming-festive",
  },
  {
    slug: "festive-lights",
    name: "Festival of Lights",
    tagline: "A Diwali or festive party: the screen is dark until the guest lights the diya, then the lights come on.",
    category: "Festive party",
    highlights: "Light the diya, fireworks",
    cover_path: "/previews/festive-lights/cover.webp",
    bullets: ["Guests light the diya to begin", "String lights and fireworks", "Evening plan, photos, map and RSVP"],
    category_slug: "housewarming-festive",
  },
];

// The price is deliberately not part of the public template: it is shown only on the publish page
// and on the unlinked /pricing page (see getPricedTemplates).
const COLUMNS = "slug, name, tagline, category, highlights, cover_path, bullets, category_slug";

const hasSupabase = () =>
  Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);

// cache(): a page that asks for the same thing twice (for example its metadata and its body) pays once.
export const getTemplates = cache(async (): Promise<Template[]> => {
  if (!hasSupabase()) return BUNDLED_TEMPLATES;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("templates")
    .select(COLUMNS)
    .order("sort", { ascending: true });
  if (error || !data || data.length === 0) return BUNDLED_TEMPLATES;
  // Include any bundled templates not yet present in DB so newly added templates remain discoverable
  const seen = new Set(data.map((t) => t.slug));
  const extra = BUNDLED_TEMPLATES.filter((t) => !seen.has(t.slug));
  return [...(data as Template[]), ...extra];
});

export const getTemplate = cache(async (slug: string): Promise<Template | null> => {
  if (!hasSupabase()) return BUNDLED_TEMPLATES.find((t) => t.slug === slug) ?? null;
  const supabase = await createClient();
  const { data } = await supabase.from("templates").select(COLUMNS).eq("slug", slug).maybeSingle();
  return (data as Template | null) ?? BUNDLED_TEMPLATES.find((t) => t.slug === slug) ?? null;
});

export type PricedTemplate = Template & { price: number; list_price: number | null };

/** For the publish page only: the template with its price. */
export async function getPricedTemplate(slug: string): Promise<PricedTemplate | null> {
  if (!hasSupabase()) return null;
  const supabase = await createClient();
  const { data } = await supabase
    .from("templates")
    .select(`${COLUMNS}, price, list_price`)
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();
  return (data as PricedTemplate | null) ?? null;
}

export type Category = { slug: string; name: string; emoji: string | null; blurb: string | null };

/** For the /pricing page only: every active design with its price, and the categories they sit in. */
export async function getPricedTemplates(): Promise<{ templates: PricedTemplate[]; categories: Category[] }> {
  if (!hasSupabase()) return { templates: [], categories: [] };
  const supabase = await createClient();
  const [t, c] = await Promise.all([
    supabase.from("templates").select(`${COLUMNS}, price, list_price`).eq("is_active", true).order("sort", { ascending: true }),
    supabase.from("categories").select("slug, name, emoji, blurb").eq("is_active", true).order("sort", { ascending: true }),
  ]);
  return { templates: (t.data ?? []) as PricedTemplate[], categories: (c.data ?? []) as Category[] };
}
