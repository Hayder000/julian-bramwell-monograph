export type DisciplineKey = 'architecture' | 'exhibition' | 'strategy';

export type DiagramId =
  | 'courtyard-axis'
  | 'clerkenwell-truss'
  | 'venice-baffle'
  | 'cairo-threshold'
  | 'shobak-field'
  | 'southbank-monolith';

export type LocalizedText = {
  en: string;
  ar: string;
};

export type MonographPlate = {
  src: string;
  width: number;
  height: number;
  aspect: 'landscape' | 'portrait' | 'wide';
  alt: LocalizedText;
  caption: LocalizedText;
  photographer: string;
  license: string;
  sourceUrl: string;
};

export type WorkLocaleSection = {
  title: string;
  subtitle: string;
  location: string;
  institution: string;
  role: string;
  materials: string;
  typology: string;
  summary: string;
  diagramLabel: string;
  diagramNote: string;
  contextConstraint: string;
  spatialDirection: string;
  materialProcess: string;
  impactOutcome: string;
};

export type WorkMonograph = {
  id: string;
  slug: string;
  indexCode: string;
  discipline: DisciplineKey;
  year: string;
  coordinates: string;
  areaSqm: string;
  diagramId: DiagramId;
  coverPlate: MonographPlate;
  sequencePlates: MonographPlate[];
  en: WorkLocaleSection;
  ar: WorkLocaleSection;
};

export type JourneyEntryType = 'practice' | 'exhibition' | 'teaching' | 'recognition';

export type JourneyItem = {
  year: string;
  type: JourneyEntryType;
  en: {
    title: string;
    institution: string;
    note: string;
  };
  ar: {
    title: string;
    institution: string;
    note: string;
  };
};

export type JourneyChapter = {
  id: string;
  indexCode: string;
  period: string;
  coordinates: string;
  en: {
    city: string;
    eraTitle: string;
    summary: string;
  };
  ar: {
    city: string;
    eraTitle: string;
    summary: string;
  };
  entries: JourneyItem[];
};

export type WritingFootnote = {
  id: string;
  en: string;
  ar: string;
};

export type WritingEntry = {
  slug: string;
  indexCode: string;
  kind: 'essay' | 'lecture';
  dateISO: string;
  year: string;
  readingMinutes: number;
  en: {
    title: string;
    deck: string;
    venue: string;
    citation: string;
    pullQuote: string;
    paragraphs: string[];
  };
  ar: {
    title: string;
    deck: string;
    venue: string;
    citation: string;
    pullQuote: string;
    paragraphs: string[];
  };
  footnotes: WritingFootnote[];
};

export type RecognitionEntry = {
  id: string;
  year: string;
  category: 'exhibition' | 'award' | 'teaching' | 'press';
  en: {
    city: string;
    title: string;
    institution: string;
    role: string;
  };
  ar: {
    city: string;
    title: string;
    institution: string;
    role: string;
  };
};
