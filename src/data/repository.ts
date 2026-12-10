import { JOURNEY_CHAPTERS } from './journey';
import { RECOGNITION_LEDGER } from './recognition';
import type {
  DisciplineKey,
  JourneyChapter,
  MonographPlate,
  RecognitionEntry,
  WorkMonograph,
  WritingEntry,
} from './types';
import {
  HERO_PORTRAIT_PLATE,
  HERO_SCALE_PLATE,
  HERO_STUDIO_PLATE,
  WORKS_MONOGRAPHS,
} from './works';
import { WRITING_ENTRIES } from './writing';

export function getHeroPortraitPlate(): MonographPlate {
  return HERO_PORTRAIT_PLATE;
}

export function getHeroStudioPlate(): MonographPlate {
  return HERO_STUDIO_PLATE;
}

export function getHeroScalePlate(): MonographPlate {
  return HERO_SCALE_PLATE;
}

export function getAllWorks(discipline?: DisciplineKey | 'all'): WorkMonograph[] {
  if (!discipline || discipline === 'all') {
    return WORKS_MONOGRAPHS;
  }
  return WORKS_MONOGRAPHS.filter((work) => work.discipline === discipline);
}

export function getWorkBySlug(slug: string): WorkMonograph | undefined {
  return WORKS_MONOGRAPHS.find((work) => work.slug === slug);
}

export function getAdjacentWorks(slug: string): {
  previous: WorkMonograph | null;
  next: WorkMonograph | null;
} {
  const index = WORKS_MONOGRAPHS.findIndex((work) => work.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }
  return {
    previous: index > 0 ? (WORKS_MONOGRAPHS[index - 1] ?? null) : null,
    next: index < WORKS_MONOGRAPHS.length - 1 ? (WORKS_MONOGRAPHS[index + 1] ?? null) : null,
  };
}

export function getJourneyChapters(): JourneyChapter[] {
  return JOURNEY_CHAPTERS;
}

export function getAllWritingEntries(): WritingEntry[] {
  return WRITING_ENTRIES;
}

export function getWritingBySlug(slug: string): WritingEntry | undefined {
  return WRITING_ENTRIES.find((entry) => entry.slug === slug);
}

export function getRecognitionLedger(): RecognitionEntry[] {
  return RECOGNITION_LEDGER;
}
