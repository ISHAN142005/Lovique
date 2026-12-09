export type OccasionId =
  | "birthday"
  | "anniversary"
  | "valentines"
  | "friendship"
  | "proposal"
  | "apology"
  | "just-because"
  | "long-distance"
  | "congratulations"
  | "custom";

export type RelationshipId =
  | "girlfriend"
  | "boyfriend"
  | "crush"
  | "best-friend"
  | "partner"
  | "sister"
  | "mother"
  | "other";

export type ThemePresetId =
  | "dreamy-pink"
  | "coquette-romance"
  | "floral-garden"
  | "vintage-scrapbook"
  | "fairy-tale"
  | "minimal-luxury"
  | "pastel-wonderland"
  | "custom";

export interface CustomThemeColors {
  background: string;
  surface: string;
  accent: string;
  accentDeep: string;
  text: string;
  mutedText: string;
  border: string;
  ribbon: string;
}

export interface ThemeConfig {
  preset: ThemePresetId;
  customColors?: CustomThemeColors;
  decorations: "petals" | "sparkles" | "pearls" | "butterflies" | "hearts" | "minimal";
  transitionStyle: "graceful" | "dreamy" | "editorial" | "playful";
  cardRadius: "soft" | "pill" | "editorial";
}

export type FlowerType =
  | "rose-blush"
  | "rose-crimson"
  | "rose-ivory"
  | "rose-peach"
  | "tulip-pink"
  | "tulip-cream"
  | "sunflower"
  | "lily-white"
  | "daisy"
  | "orchid-lavender"
  | "cherry-blossom"
  | "babys-breath"
  | "peony-rose"
  | "lavender-sprig";

export type WrappingPaperId =
  | "blush-silk"
  | "warm-kraft"
  | "ivory-linen"
  | "champagne-foil"
  | "lavender-mist"
  | "rosewood-velvet";

export type RibbonColorId =
  | "rosewood-satin"
  | "blush-pearl"
  | "champagne-gold"
  | "deep-berry"
  | "ivory-lace"
  | "soft-lavender";

export type FoliageId = "eucalyptus" | "olive-sprig" | "fern" | "golden-leaves" | "none";

export type BouquetBackgroundId =
  | "ivory-atelier"
  | "blush-cloud"
  | "lavender-dream"
  | "champagne-glow"
  | "midnight-velvet";

export interface BouquetFlowerSelection {
  id: string;
  type: FlowerType;
  count: number;
}

export interface BouquetConfig {
  enabled: boolean;
  size: "petite" | "classic" | "lush";
  flowers: BouquetFlowerSelection[];
  wrapping: WrappingPaperId;
  ribbon: RibbonColorId;
  foliage: FoliageId;
  background: BouquetBackgroundId;
  cardMessage: string;
  cardSignature: string;
}

export type PhotoLayoutId = "polaroid" | "collage" | "film-strip" | "memory-wall";
export type PhotoFrameId = "classic-polaroid" | "pearl-border" | "vintage-stamp" | "minimal-matte";

export interface GiftPhoto {
  id: string;
  mediaId?: string;
  url: string;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  caption: string;
  date?: string;
  memoryNote?: string;
  order: number;
}

export interface PhotoGalleryConfig {
  enabled: boolean;
  title: string;
  subtitle: string;
  layout: PhotoLayoutId;
  frameStyle: PhotoFrameId;
  photos: GiftPhoto[];
}

export type StationeryId =
  | "warm-ivory-cotton"
  | "blush-petal-vellum"
  | "champagne-deckle"
  | "vintage-parchment"
  | "lavender-botanical";

export type EnvelopeStyleId =
  | "rosewood-liner"
  | "ivory-pearl"
  | "blush-satin"
  | "champagne-gold"
  | "deep-berry-velvet";

export type WaxSealId = "lq-monogram" | "rose-crest" | "bow-emblem" | "heart-botanical" | "star-seal";

export type LetterFontId = "allura" | "cormorant" | "playfair" | "dm-sans";

export interface LetterConfig {
  enabled: boolean;
  stationery: StationeryId;
  envelope: EnvelopeStyleId;
  waxSeal: WaxSealId;
  waxColor: string;
  font: LetterFontId;
  salutation: string;
  body: string;
  closing: string;
  signature: string;
  voiceNoteUrl?: string;
  voiceNoteMediaId?: string;
  voiceNoteDurationSec?: number;
}

export type GiftBoxRevealType =
  | "letter"
  | "photo"
  | "compliment"
  | "memory"
  | "surprise-message"
  | "bouquet-note"
  | "voice-note"
  | "secret-message"
  | "custom";

export type GiftBoxColorId = "blush" | "rosewood" | "champagne" | "ivory" | "lavender" | "berry";

export interface GiftBoxItem {
  id: string;
  title: string;
  revealType: GiftBoxRevealType;
  boxColor: GiftBoxColorId;
  ribbonColor: RibbonColorId;
  contentHeading: string;
  contentBody: string;
  photoUrl?: string;
  audioUrl?: string;
  order: number;
}

export interface MemoryTimelineItem {
  id: string;
  date: string;
  category:
    | "first-meeting"
    | "first-conversation"
    | "milestone"
    | "funny-moment"
    | "achievement"
    | "favorite-memory"
    | "special-date";
  heading: string;
  description: string;
  photoUrl?: string;
  order: number;
}

export type AmbientTrackId =
  | "none"
  | "music-box-lullaby"
  | "rose-garden-piano"
  | "starlit-chimes"
  | "champagne-waltz"
  | "uploaded";

export interface AudioConfig {
  enabled: boolean;
  ambientTrack: AmbientTrackId;
  uploadedTrackUrl?: string;
  uploadedTrackName?: string;
  uploadedTrackMediaId?: string;
  voiceMessageUrl?: string;
  voiceMessageTitle?: string;
  voiceMessageMediaId?: string;
  defaultVolume: number; // 0..1
}

// Optional Interactive Surprises
export interface OpenWhenItem {
  id: string;
  prompt: string;
  message: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  revealNote: string;
}

export interface ScavengerStep {
  id: string;
  clue: string;
  answerHint: string;
  secretReveal: string;
}

export interface InteractiveSurprisesConfig {
  complimentJar: {
    enabled: boolean;
    title: string;
    compliments: string[];
  };
  openWhenLetters: {
    enabled: boolean;
    items: OpenWhenItem[];
  };
  dailySurprise: {
    enabled: boolean;
    heading: string;
    notes: string[];
  };
  countdown: {
    enabled: boolean;
    label: string;
    targetDate: string;
    completedMessage: string;
  };
  heartSecret: {
    enabled: boolean;
    prompt: string;
    secretMessage: string;
  };
  scratchReveal: {
    enabled: boolean;
    prompt: string;
    hiddenMessage: string;
  };
  fortuneCookie: {
    enabled: boolean;
    fortunes: string[];
  };
  memoryQuiz: {
    enabled: boolean;
    title: string;
    questions: QuizQuestion[];
  };
  reasonsList: {
    enabled: boolean;
    title: string;
    reasons: string[];
  };
  wishWall: {
    enabled: boolean;
    title: string;
    initialWishes: string[];
  };
  starrySky: {
    enabled: boolean;
    constellationName: string;
    starMessages: string[];
  };
  bloomingGarden: {
    enabled: boolean;
    gardenMessage: string;
    flowerNotes: string[];
  };
  butterflyRelease: {
    enabled: boolean;
    whisperMessage: string;
  };
  surprisePhotoReveal: {
    enabled: boolean;
    teaser: string;
    caption: string;
    photoUrl?: string;
  };
  scavengerHunt: {
    enabled: boolean;
    title: string;
    steps: ScavengerStep[];
    finalReward: string;
  };
}

export type DelightId =
  | "greeting-card"
  | "virtual-chocolates"
  | "digital-teddy"
  | "birthday-cake"
  | "heart-trails"
  | "constellation-badge";

export interface DelightsConfig {
  enabled: DelightId[];
  cakeWishText?: string;
  teddyName?: string;
  chocolateNote?: string;
  greetingCardFront?: string;
  greetingCardInside?: string;
}

export type ExperienceSectionId =
  | "bouquet"
  | "photos"
  | "letter"
  | "gift-boxes"
  | "timeline"
  | "surprises"
  | "delights";

export interface RecipientInfo {
  name: string;
  nickname?: string;
  senderName: string;
  greeting: string;
  occasionDate?: string;
  closingMessage: string;
  closingSignature: string;
}

export interface PrivacySettings {
  passwordProtected: boolean;
  passwordHash?: string;
  /** Plain password is only ever passed transiently during save/publish and never persisted. */
  pendingPassword?: string;
  recipientNameLock: boolean;
  recipientNameHint?: string;
  expiresAt?: string | null;
  hideFromSearchEngines: boolean;
}

export type GiftStatus = "draft" | "published";

export interface GiftProject {
  id: string;
  slug: string;
  creatorId: string;
  status: GiftStatus;
  occasion: OccasionId;
  customOccasion?: string;
  relationship: RelationshipId;
  recipient: RecipientInfo;
  theme: ThemeConfig;
  bouquet: BouquetConfig;
  gallery: PhotoGalleryConfig;
  letter: LetterConfig;
  giftBoxes: GiftBoxItem[];
  timeline: MemoryTimelineItem[];
  audio: AudioConfig;
  surprises: InteractiveSurprisesConfig;
  delights: DelightsConfig;
  sectionOrder: ExperienceSectionId[];
  privacy: PrivacySettings;
  openingStyle: "envelope" | "gift-box" | "bouquet";
  createdAt: string;
  updatedAt: string;
  publishedAt?: string | null;
}

/** Public-safe view returned to recipient pages (never exposes creatorId or passwordHash). */
export interface PublicGiftPayload {
  id: string;
  slug: string;
  status: GiftStatus;
  occasion: OccasionId;
  customOccasion?: string;
  relationship: RelationshipId;
  recipient: RecipientInfo;
  theme: ThemeConfig;
  bouquet: BouquetConfig;
  gallery: PhotoGalleryConfig;
  letter: LetterConfig;
  giftBoxes: GiftBoxItem[];
  timeline: MemoryTimelineItem[];
  audio: AudioConfig;
  surprises: InteractiveSurprisesConfig;
  delights: DelightsConfig;
  sectionOrder: ExperienceSectionId[];
  openingStyle: "envelope" | "gift-box" | "bouquet";
  publishedAt?: string | null;
  expiresAt?: string | null;
}

export interface GiftSummary {
  id: string;
  slug: string;
  status: GiftStatus;
  occasion: OccasionId;
  customOccasion?: string;
  relationship: RelationshipId;
  recipientName: string;
  senderName: string;
  themePreset: ThemePresetId;
  passwordProtected: boolean;
  recipientNameLock: boolean;
  expiresAt?: string | null;
  photoCount: number;
  boxCount: number;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string | null;
}
