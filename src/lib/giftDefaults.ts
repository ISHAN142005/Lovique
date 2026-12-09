import { nanoid } from "nanoid";
import type {
  BouquetConfig,
  GiftProject,
  OccasionId,
  PublicGiftPayload,
  RelationshipId,
} from "@/types/gift";

export interface OccasionOption {
  id: OccasionId;
  label: string;
  tagline: string;
  suggestedGreeting: string;
}

export const OCCASION_OPTIONS: OccasionOption[] = [
  {
    id: "birthday",
    label: "Birthday",
    tagline: "Celebrate another luminous year",
    suggestedGreeting: "Wishing you the softest, happiest birthday filled with little moments that make you smile.",
  },
  {
    id: "anniversary",
    label: "Anniversary",
    tagline: "Honor every chapter together",
    suggestedGreeting: "Here is a little keepsake celebrating every laugh, quiet evening, and memory we share.",
  },
  {
    id: "valentines",
    label: "Valentine's Day",
    tagline: "Timeless romance & devotion",
    suggestedGreeting: "A hand-arranged bouquet and a few quiet words to remind you how deeply you are adored.",
  },
  {
    id: "friendship",
    label: "Friendship",
    tagline: "For your favorite confidante",
    suggestedGreeting: "Thank you for being my safe harbor, favorite storyteller, and brightest cheerleader.",
  },
  {
    id: "proposal",
    label: "Proposal",
    tagline: "A question wrapped in magic",
    suggestedGreeting: "Every memory in this little world led me right here—to asking you one unforgettable question.",
  },
  {
    id: "apology",
    label: "Apology",
    tagline: "A sincere olive branch",
    suggestedGreeting: "I made this quietly from the heart because you mean the world to me and I am truly sorry.",
  },
  {
    id: "just-because",
    label: "Just Because",
    tagline: "No holiday needed",
    suggestedGreeting: "No special date on the calendar—just a little reminder today of how wonderful you are.",
  },
  {
    id: "long-distance",
    label: "Long-Distance Surprise",
    tagline: "Close the miles in a heartbeat",
    suggestedGreeting: "Even with miles between us, I wanted to send you a little world you can hold in your hands.",
  },
  {
    id: "congratulations",
    label: "Congratulations",
    tagline: "Toast a proud milestone",
    suggestedGreeting: "So endlessly proud of everything you worked for—here is a celebration crafted just for you.",
  },
  {
    id: "custom",
    label: "Custom Occasion",
    tagline: "Name your own special moment",
    suggestedGreeting: "Someone made a little world filled with blooms, notes, and memories just for you.",
  },
];

export interface RelationshipOption {
  id: RelationshipId;
  label: string;
  vibe: string;
}

export const RELATIONSHIP_OPTIONS: RelationshipOption[] = [
  { id: "girlfriend", label: "Girlfriend", vibe: "Romantic, tender & dreamy" },
  { id: "boyfriend", label: "Boyfriend", vibe: "Warm, thoughtful & personal" },
  { id: "crush", label: "Crush", vibe: "Sweet, charming & unforgettable" },
  { id: "best-friend", label: "Best Friend", vibe: "Joyful, nostalgic & heartfelt" },
  { id: "partner", label: "Partner", vibe: "Deep, timeless & devoted" },
  { id: "sister", label: "Sister", vibe: "Playful, cherished & close" },
  { id: "mother", label: "Mother", vibe: "Grateful, graceful & loving" },
  { id: "other", label: "Someone Dear", vibe: "Warm, sincere & bespoke" },
];

export const BOUQUET_PRESETS: Record<string, Partial<BouquetConfig>> = {
  "blush-atelier": {
    size: "classic",
    wrapping: "blush-silk",
    ribbon: "rosewood-satin",
    foliage: "eucalyptus",
    background: "blush-cloud",
    flowers: [
      { id: "f1", type: "rose-blush", count: 4 },
      { id: "f2", type: "peony-rose", count: 3 },
      { id: "f3", type: "rose-ivory", count: 3 },
      { id: "f4", type: "babys-breath", count: 2 },
    ],
  },
  "golden-meadow": {
    size: "classic",
    wrapping: "warm-kraft",
    ribbon: "champagne-gold",
    foliage: "olive-sprig",
    background: "champagne-glow",
    flowers: [
      { id: "f1", type: "sunflower", count: 3 },
      { id: "f2", type: "tulip-cream", count: 4 },
      { id: "f3", type: "daisy", count: 3 },
    ],
  },
  "lavender-moon": {
    size: "lush",
    wrapping: "lavender-mist",
    ribbon: "soft-lavender",
    foliage: "eucalyptus",
    background: "lavender-dream",
    flowers: [
      { id: "f1", type: "orchid-lavender", count: 4 },
      { id: "f2", type: "cherry-blossom", count: 4 },
      { id: "f3", type: "lavender-sprig", count: 3 },
      { id: "f4", type: "babys-breath", count: 3 },
    ],
  },
  "crimson-velvet": {
    size: "lush",
    wrapping: "rosewood-velvet",
    ribbon: "deep-berry",
    foliage: "golden-leaves",
    background: "midnight-velvet",
    flowers: [
      { id: "f1", type: "rose-crimson", count: 6 },
      { id: "f2", type: "rose-blush", count: 4 },
      { id: "f3", type: "lily-white", count: 3 },
      { id: "f4", type: "babys-breath", count: 2 },
    ],
  },
};

export function createDefaultGift(bouquetPresetKey?: string): GiftProject {
  const now = new Date().toISOString();
  const preset = bouquetPresetKey ? BOUQUET_PRESETS[bouquetPresetKey] : undefined;

  return {
    id: `gift_${nanoid(12)}`,
    slug: nanoid(16),
    creatorId: "local",
    status: "draft",
    occasion: "birthday",
    relationship: "girlfriend",
    recipient: {
      name: "",
      nickname: "",
      senderName: "",
      greeting: OCCASION_OPTIONS[0].suggestedGreeting,
      occasionDate: new Date().toISOString().slice(0, 10),
      closingMessage: "Thank you for being such a bright, irreplaceable part of my world.",
      closingSignature: "Always with love",
    },
    theme: {
      preset: "dreamy-pink",
      decorations: "petals",
      transitionStyle: "graceful",
      cardRadius: "soft",
    },
    bouquet: {
      enabled: true,
      size: preset?.size ?? "classic",
      flowers: preset?.flowers ?? [
        { id: "f1", type: "rose-blush", count: 4 },
        { id: "f2", type: "tulip-pink", count: 3 },
        { id: "f3", type: "rose-ivory", count: 3 },
        { id: "f4", type: "babys-breath", count: 2 },
      ],
      wrapping: preset?.wrapping ?? "blush-silk",
      ribbon: preset?.ribbon ?? "rosewood-satin",
      foliage: preset?.foliage ?? "eucalyptus",
      background: preset?.background ?? "ivory-atelier",
      cardMessage: "Picked every bloom thinking of you.",
      cardSignature: "With love",
    },
    gallery: {
      enabled: true,
      title: "Moments I Keep Close",
      subtitle: "A few snapshots that always bring back a smile.",
      layout: "polaroid",
      frameStyle: "classic-polaroid",
      photos: [],
    },
    letter: {
      enabled: true,
      stationery: "warm-ivory-cotton",
      envelope: "rosewood-liner",
      waxSeal: "lq-monogram",
      waxColor: "#A34F72",
      font: "allura",
      salutation: "Dearest,",
      body: "I wanted to pause everything for a moment and create something quiet, thoughtful, and entirely yours.\n\nThank you for the warmth you bring into ordinary days, for the conversations we never want to end, and for simply being who you are.",
      closing: "With all my heart,",
      signature: "",
    },
    giftBoxes: [
      {
        id: "box-1",
        title: "A Little Compliment",
        revealType: "compliment",
        boxColor: "blush",
        ribbonColor: "rosewood-satin",
        contentHeading: "Something you should hear more often",
        contentBody: "You make every room softer, brighter, and genuinely happier just by walking into it.",
        order: 0,
      },
      {
        id: "box-2",
        title: "A Favorite Memory",
        revealType: "memory",
        boxColor: "champagne",
        ribbonColor: "deep-berry",
        contentHeading: "One moment I replay often",
        contentBody: "That laugh we couldn't stop sharing—still one of my absolute favorite memories.",
        order: 1,
      },
      {
        id: "box-3",
        title: "A Secret Promise",
        revealType: "secret-message",
        boxColor: "lavender",
        ribbonColor: "rosewood-satin",
        contentHeading: "Saved just for us",
        contentBody: "Next time we celebrate, dessert and coffee are completely on me—your pick of place.",
        order: 2,
      },
    ],
    timeline: [
      {
        id: "mem-1",
        date: "The Beginning",
        category: "first-meeting",
        heading: "Where our story started",
        description: "The day an ordinary moment quietly turned into one of my favorite chapters.",
        order: 0,
      },
      {
        id: "mem-2",
        date: "Favorite Memory",
        category: "favorite-memory",
        heading: "Hours that felt like minutes",
        description: "Talking about everything and nothing while the afternoon slipped by.",
        order: 1,
      },
    ],
    audio: {
      enabled: true,
      ambientTrack: "music-box-lullaby",
      defaultVolume: 0.45,
    },
    surprises: {
      complimentJar: {
        enabled: true,
        title: "A Jar of Little Compliments",
        compliments: [
          "Your kindness shows up in the smallest, most thoughtful ways.",
          "You have the warmest laugh I know.",
          "Being around you feels like exhaling after a long day.",
          "Your taste in music, stories, and little details is unmatched.",
          "You make ordinary days feel worth remembering.",
        ],
      },
      openWhenLetters: {
        enabled: true,
        items: [
          {
            id: "ow-1",
            prompt: "Open when you miss me",
            message: "Close your eyes for five seconds, take a deep breath, and remember I am always only a message away—cheering for you.",
          },
          {
            id: "ow-2",
            prompt: "Open when you need a gentle reminder",
            message: "You are doing far better than you think. Be gentle with yourself today—you are deeply appreciated.",
          },
        ],
      },
      dailySurprise: {
        enabled: false,
        heading: "Today's Little Note",
        notes: [
          "Treat yourself to your favorite drink today.",
          "You are somebody's absolute favorite person.",
          "Something lovely is waiting right around the corner.",
        ],
      },
      countdown: {
        enabled: false,
        label: "Until our next celebration",
        targetDate: new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10),
        completedMessage: "The special day is finally here!",
      },
      heartSecret: {
        enabled: true,
        prompt: "Tap the silk heart to unlock a secret note",
        secretMessage: "No matter how busy life gets, you will always be one of my favorite thoughts.",
      },
      scratchReveal: {
        enabled: true,
        prompt: "Scratch gently across the champagne foil",
        hiddenMessage: "Redeemable anytime for a cozy dinner, flowers, and an uninterrupted evening together.",
      },
      fortuneCookie: {
        enabled: false,
        fortunes: [
          "A spontaneous adventure and a very good cup of coffee are in your near future.",
          "Someone who adores you is thinking of you right this second.",
          "Your brightest chapter yet is quietly unfolding.",
        ],
      },
      memoryQuiz: {
        enabled: false,
        title: "How Well Do You Remember Us?",
        questions: [
          {
            id: "q-1",
            question: "What's the guaranteed way to make an ordinary evening magical?",
            options: ["Warm pastries & late-night talks", "A quiet sunset walk", "Our favorite playlist on repeat", "All of the above"],
            correctIndex: 3,
            revealNote: "Honestly, every single one of these is our signature.",
          },
        ],
      },
      reasonsList: {
        enabled: true,
        title: "Reasons You're So Appreciated",
        reasons: [
          "The way you notice little details everyone else rushes past.",
          "How effortlessly you turn quiet moments into warm memories.",
          "Your honesty, gentleness, and unmistakable spark.",
          "The comfort of simply sharing the same space with you.",
        ],
      },
      wishWall: {
        enabled: false,
        title: "Our Little Wish Wall",
        initialWishes: [
          "A weekend getaway by the sea",
          "Midnight stargazing with warm blankets",
          "Trying that tiny bakery across town",
        ],
      },
      starrySky: {
        enabled: false,
        constellationName: "Constellation of Us",
        starMessages: [
          "For every late-night conversation",
          "For every quiet smile across the room",
          "For every dream we haven't lived yet",
          "For always feeling like home",
        ],
      },
      bloomingGarden: {
        enabled: false,
        gardenMessage: "Tap each seed to watch a flower bloom with a wish",
        flowerNotes: [
          "May your mornings always start softly.",
          "May joy find you in unexpected places.",
          "May you always know how cherished you are.",
          "May every wish you hold quietly come true.",
        ],
      },
      butterflyRelease: {
        enabled: false,
        whisperMessage: "Tap to release pastel butterflies carrying a wish your way.",
      },
      surprisePhotoReveal: {
        enabled: false,
        teaser: "Tap to unveil a hidden keepsake snapshot",
        caption: "Saved just for this surprise.",
      },
      scavengerHunt: {
        enabled: false,
        title: "A Tiny Scavenger Hunt",
        steps: [
          {
            id: "sh-1",
            clue: "What blooms in this gift and never wilts?",
            answerHint: "Starts with B",
            secretReveal: "Your custom LOVIQUE bouquet—arranged stem by stem for you!",
          },
          {
            id: "sh-2",
            clue: "What keeps a letter sealed in wax until you open it?",
            answerHint: "Initials L & Q",
            secretReveal: "Our keepsake wax seal—and one final hidden surprise awaits below.",
          },
        ],
        finalReward: "You unlocked every clue! Claim a surprise coffee & handwritten postcard next time we meet.",
      },
    },
    delights: {
      enabled: ["virtual-chocolates", "greeting-card"],
      greetingCardFront: "A Little Keepsake, Just For You",
      greetingCardInside: "Wishing you beauty, gentleness, and joy—today and every day after.",
      chocolateNote: "Hand-picked digital pralines—zero calories, infinite sweetness.",
      teddyName: "Mochi",
      cakeWishText: "Make a wish and blow out the candles!",
    },
    sectionOrder: [
      "bouquet",
      "photos",
      "letter",
      "gift-boxes",
      "timeline",
      "surprises",
      "delights",
    ],
    privacy: {
      passwordProtected: false,
      recipientNameLock: false,
      expiresAt: null,
      hideFromSearchEngines: true,
    },
    openingStyle: "envelope",
    createdAt: now,
    updatedAt: now,
    publishedAt: null,
  };
}

/** Curated live recipient demo experience for `/demo`. */
export const CURATED_DEMO_GIFT: PublicGiftPayload = {
  id: "demo-clara-atelier",
  slug: "demo",
  status: "published",
  occasion: "anniversary",
  relationship: "girlfriend",
  recipient: {
    name: "Clara",
    nickname: "My Sunshine",
    senderName: "Julian",
    greeting:
      "I gathered your favorite blooms, a few quiet words, and pieces of our favorite year into a little world made exclusively for you.",
    occasionDate: "2026-12-09",
    closingMessage:
      "Thank you for making every ordinary day feel like something worth framing. Here's to every chapter still ahead of us.",
    closingSignature: "Forever yours, Julian",
  },
  theme: {
    preset: "coquette-romance",
    decorations: "petals",
    transitionStyle: "dreamy",
    cardRadius: "soft",
  },
  bouquet: {
    enabled: true,
    size: "lush",
    flowers: [
      { id: "d1", type: "rose-blush", count: 4 },
      { id: "d2", type: "peony-rose", count: 3 },
      { id: "d3", type: "orchid-lavender", count: 2 },
      { id: "d4", type: "tulip-cream", count: 3 },
      { id: "d5", type: "babys-breath", count: 2 },
    ],
    wrapping: "blush-silk",
    ribbon: "rosewood-satin",
    foliage: "eucalyptus",
    background: "blush-cloud",
    cardMessage: "Twelve blooms for twelve unforgettable months with you.",
    cardSignature: "Love always, Julian",
  },
  gallery: {
    enabled: true,
    title: "Our Little Scrapbook",
    subtitle: "Illustrative demo keepsake cards — creators can upload their own private photographs.",
    layout: "polaroid",
    frameStyle: "classic-polaroid",
    photos: [
      {
        id: "demo-p1",
        url: "/demo-cards/golden-hour.svg",
        fileName: "golden-hour.svg",
        mimeType: "image/svg+xml",
        sizeBytes: 2400,
        caption: "Golden hour along the harbor",
        date: "October 14",
        memoryNote: "When the sky turned rose-gold and we promised to come back every autumn.",
        order: 0,
      },
      {
        id: "demo-p2",
        url: "/demo-cards/conservatory.svg",
        fileName: "conservatory.svg",
        mimeType: "image/svg+xml",
        sizeBytes: 2400,
        caption: "Morning orchids at the conservatory",
        date: "February 02",
        memoryNote: "You stopped to admire every single lavender petal while rain tapped the glass roof.",
        order: 1,
      },
      {
        id: "demo-p3",
        url: "/demo-cards/bakery-sunday.svg",
        fileName: "bakery-sunday.svg",
        mimeType: "image/svg+xml",
        sizeBytes: 2400,
        caption: "Warm croissants & slow Sundays",
        date: "June 19",
        memoryNote: "Two lattes, one tiny marble table, and three hours of uninterrupted laughter.",
        order: 2,
      },
    ],
  },
  letter: {
    enabled: true,
    stationery: "warm-ivory-cotton",
    envelope: "rosewood-liner",
    waxSeal: "lq-monogram",
    waxColor: "#A34F72",
    font: "allura",
    salutation: "My dearest Clara,",
    body: "Sometimes words in a passing text message feel far too small for what I want to tell you.\n\nThank you for the gentleness you carry everywhere you go, for the way you make even rainy Mondays feel cozy, and for every quiet moment we have turned into a memory I still replay.\n\nWhenever you miss me—or whenever you just need a reminder of how deeply loved you are—come back to this little world.",
    closing: "Endlessly yours,",
    signature: "Julian",
  },
  giftBoxes: [
    {
      id: "demo-b1",
      title: "For Your Morning",
      revealType: "compliment",
      boxColor: "blush",
      ribbonColor: "rosewood-satin",
      contentHeading: "My favorite thing about you",
      contentBody: "The way your eyes light up over tiny everyday wonders—a good song, fresh flowers, or warm sunlight on a café table.",
      order: 0,
    },
    {
      id: "demo-b2",
      title: "A Weekend Promise",
      revealType: "surprise-message",
      boxColor: "champagne",
      ribbonColor: "deep-berry",
      contentHeading: "Saturday is officially yours",
      contentBody: "Pack a sweater—I booked our favorite botanical café and an afternoon bookstore wander this weekend.",
      order: 1,
    },
    {
      id: "demo-b3",
      title: "Secret Keepsake",
      revealType: "secret-message",
      boxColor: "lavender",
      ribbonColor: "rosewood-satin",
      contentHeading: "A quiet vow",
      contentBody: "In every season ahead, I promise to keep writing you letters, bringing you flowers, and cheering loudest for your dreams.",
      order: 2,
    },
  ],
  timeline: [
    {
      id: "demo-t1",
      date: "October 14",
      category: "first-meeting",
      heading: "The Corner Bookshop",
      description: "We reached for the same coffee-table art book, laughed, and ended up talking for two hours straight.",
      order: 0,
    },
    {
      id: "demo-t2",
      date: "January 01",
      category: "milestone",
      heading: "Midnight Sparklers",
      description: "Ringing in a brand new year on the balcony with hot cocoa and our list of wild dreams.",
      order: 1,
    },
    {
      id: "demo-t3",
      date: "July 21",
      category: "favorite-memory",
      heading: "Picnic Under Fairy Lights",
      description: "Strawberries, acoustic music, and watching fireflies drift across the lawn.",
      order: 2,
    },
  ],
  audio: {
    enabled: true,
    ambientTrack: "music-box-lullaby",
    defaultVolume: 0.45,
  },
  surprises: {
    complimentJar: {
      enabled: true,
      title: "Clara's Jar of Compliments",
      compliments: [
        "Your laugh is genuinely my favorite sound in the entire world.",
        "You notice beauty in places nobody else thinks to look.",
        "Every plan is ten times sweeter when you're part of it.",
        "Your kindness makes everyone around you feel safe and seen.",
        "You are effortlessly elegant and wonderfully silly all at once.",
      ],
    },
    openWhenLetters: {
      enabled: true,
      items: [
        {
          id: "dow-1",
          prompt: "Open when you miss me",
          message: "Close your eyes, put on our favorite song, and picture me bringing you iced vanilla matcha right now.",
        },
        {
          id: "dow-2",
          prompt: "Open after a long day",
          message: "Set your phone down, take a warm shower, and remember how proud I am of everything you handled today.",
        },
      ],
    },
    dailySurprise: {
      enabled: false,
      heading: "Daily Note",
      notes: ["You are deeply loved today."],
    },
    countdown: {
      enabled: false,
      label: "Until our Paris trip",
      targetDate: "2027-05-14",
      completedMessage: "Adventure time!",
    },
    heartSecret: {
      enabled: true,
      prompt: "Tap the silk heart for a secret message",
      secretMessage: "I still get butterflies every single time I see your name light up on my phone.",
    },
    scratchReveal: {
      enabled: true,
      prompt: "Scratch gently to reveal your anniversary voucher",
      hiddenMessage: "Good for one candlelit dinner + late-night gelato run—redeemable whenever you wish!",
    },
    fortuneCookie: {
      enabled: true,
      fortunes: [
        "Fresh peonies and an unforgettable weekend await you very soon.",
        "The person who made this gift is smiling thinking about you right now.",
        "Joy will find you in three small, lovely moments this week.",
      ],
    },
    memoryQuiz: {
      enabled: false,
      title: "Our Memory Quiz",
      questions: [],
    },
    reasonsList: {
      enabled: true,
      title: "Reasons You're My Favorite Person",
      reasons: [
        "The handwritten sticky notes you leave in books.",
        "Your unwavering warmth toward friends and strangers alike.",
        "How every road trip with you feels like a movie scene.",
        "Simply holding your hand makes every worry shrink.",
      ],
    },
    wishWall: {
      enabled: false,
      title: "Our Wish Wall",
      initialWishes: [],
    },
    starrySky: {
      enabled: true,
      constellationName: "Clara's Starlight",
      starMessages: [
        "You are my calmest harbor.",
        "Thank you for every late-night laugh.",
        "Here's to a hundred more sunrises together.",
        "My favorite adventure will always be us.",
      ],
    },
    bloomingGarden: {
      enabled: false,
      gardenMessage: "Tap to bloom",
      flowerNotes: [],
    },
    butterflyRelease: {
      enabled: true,
      whisperMessage: "Tap the meadow to release butterflies carrying wishes your way.",
    },
    surprisePhotoReveal: {
      enabled: false,
      teaser: "Hidden photo",
      caption: "",
    },
    scavengerHunt: {
      enabled: false,
      title: "Scavenger Hunt",
      steps: [],
      finalReward: "",
    },
  },
  delights: {
    enabled: ["virtual-chocolates", "greeting-card", "birthday-cake"],
    greetingCardFront: "Happy Anniversary, Clara",
    greetingCardInside: "A thousand quiet moments, one extraordinary love. Thank you for being mine.",
    chocolateNote: "Artisanal rose-raspberry & champagne truffles, crafted just for you.",
    cakeWishText: "Make a wish for our year ahead and tap the candles to blow them out!",
    teddyName: "Velvet",
  },
  sectionOrder: [
    "bouquet",
    "photos",
    "letter",
    "gift-boxes",
    "timeline",
    "surprises",
    "delights",
  ],
  openingStyle: "envelope",
  publishedAt: "2026-12-09T10:00:00.000Z",
  expiresAt: null,
};
