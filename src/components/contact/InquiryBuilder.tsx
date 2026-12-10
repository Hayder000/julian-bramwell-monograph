'use client';

import { useState, useSyncExternalStore } from 'react';
import type { AppLocale } from '@/i18n/routing';
import { DirectionalArrow } from '@/components/ui/Icons';

type InquiryState = {
  name: string;
  institution: string;
  kind: 'commission' | 'strategy' | 'lecture';
  city: 'amman' | 'london' | 'either';
  message: string;
};

const INITIAL_DRAFT: InquiryState = {
  name: '',
  institution: '',
  kind: 'commission',
  city: 'amman',
  message: '',
};

const INITIAL_SNAPSHOT = JSON.stringify(INITIAL_DRAFT);
const STORAGE_KEY = 'bramwell_monograph_inquiry_draft_v1';
const DRAFT_CHANGE_EVENT = 'bramwell-draft-change';

function subscribeDraftStore(callback: () => void): () => void {
  window.addEventListener('storage', callback);
  window.addEventListener(DRAFT_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(DRAFT_CHANGE_EVENT, callback);
  };
}

function getDraftSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? INITIAL_SNAPSHOT;
  } catch {
    return INITIAL_SNAPSHOT;
  }
}

function getServerDraftSnapshot(): string {
  return INITIAL_SNAPSHOT;
}

function parseDraftSnapshot(raw: string): InquiryState {
  try {
    const parsed = JSON.parse(raw) as Partial<InquiryState>;
    return {
      name: typeof parsed.name === 'string' ? parsed.name : '',
      institution: typeof parsed.institution === 'string' ? parsed.institution : '',
      kind:
        parsed.kind === 'commission' || parsed.kind === 'strategy' || parsed.kind === 'lecture'
          ? parsed.kind
          : 'commission',
      city:
        parsed.city === 'amman' || parsed.city === 'london' || parsed.city === 'either'
          ? parsed.city
          : 'amman',
      message: typeof parsed.message === 'string' ? parsed.message : '',
    };
  } catch {
    return INITIAL_DRAFT;
  }
}

type InquiryBuilderProps = {
  locale: AppLocale;
  demoEmail: string;
  copy: {
    builderTitle: string;
    builderIntro: string;
    fieldName: string;
    fieldNamePlaceholder: string;
    fieldInstitution: string;
    fieldInstitutionPlaceholder: string;
    fieldKind: string;
    kindCommission: string;
    kindStrategy: string;
    kindLecture: string;
    fieldCity: string;
    cityAmman: string;
    cityLondon: string;
    cityEither: string;
    fieldMessage: string;
    fieldMessagePlaceholder: string;
    validationError: string;
    prepareDraft: string;
    clearDraft: string;
    readyNotice: string;
    openWhatsapp: string;
    openMailto: string;
  };
};

export function InquiryBuilder({ demoEmail, copy }: InquiryBuilderProps) {
  const snapshot = useSyncExternalStore(
    subscribeDraftStore,
    getDraftSnapshot,
    getServerDraftSnapshot,
  );
  const draft = parseDraftSnapshot(snapshot);

  const [errorText, setErrorText] = useState<string>('');
  const [readyMessage, setReadyMessage] = useState<string | null>(null);

  const persistDraft = (next: InquiryState) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(DRAFT_CHANGE_EVENT));
    } catch {
      // Ignore storage failures in restricted browsing modes.
    }
  };

  const updateField = <K extends keyof InquiryState>(key: K, value: InquiryState[K]) => {
    persistDraft({ ...draft, [key]: value });
    if (errorText) setErrorText('');
    if (readyMessage) setReadyMessage(null);
  };

  const kindLabelMap: Record<InquiryState['kind'], string> = {
    commission: copy.kindCommission,
    strategy: copy.kindStrategy,
    lecture: copy.kindLecture,
  };

  const cityLabelMap: Record<InquiryState['city'], string> = {
    amman: copy.cityAmman,
    london: copy.cityLondon,
    either: copy.cityEither,
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = draft.name.trim();
    const trimmedMessage = draft.message.trim();

    if (!trimmedName || !trimmedMessage) {
      setErrorText(copy.validationError);
      setReadyMessage(null);
      return;
    }

    const lines = [
      `${copy.fieldName}: ${trimmedName}`,
      draft.institution.trim() ? `${copy.fieldInstitution}: ${draft.institution.trim()}` : null,
      `${copy.fieldKind}: ${kindLabelMap[draft.kind]}`,
      `${copy.fieldCity}: ${cityLabelMap[draft.city]}`,
      '',
      trimmedMessage,
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

    setErrorText('');
    setReadyMessage(lines);
  };

  const handleClear = () => {
    setErrorText('');
    setReadyMessage(null);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      window.dispatchEvent(new Event(DRAFT_CHANGE_EVENT));
    } catch {
      // Ignore storage errors.
    }
  };

  const whatsappUrl = readyMessage
    ? `https://wa.me/962700000000?text=${encodeURIComponent(readyMessage)}`
    : '#';

  const mailtoUrl = readyMessage
    ? `mailto:${demoEmail}?subject=${encodeURIComponent(
        `${kindLabelMap[draft.kind]} - ${draft.name.trim()}`,
      )}&body=${encodeURIComponent(readyMessage)}`
    : '#';

  return (
    <div className="border border-rule-strong bg-paper p-5 sm:p-8">
      <h2 className="font-display text-3xl font-medium text-ink">{copy.builderTitle}</h2>
      <p className="mt-2 text-sm leading-relaxed text-stone">{copy.builderIntro}</p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="inq-name" className="editorial-kicker block text-ink">
              {copy.fieldName}
            </label>
            <input
              id="inq-name"
              name="name"
              type="text"
              autoComplete="name"
              enterKeyHint="next"
              placeholder={copy.fieldNamePlaceholder}
              value={draft.name}
              aria-invalid={Boolean(errorText && !draft.name.trim())}
              onChange={(e) => updateField('name', e.target.value)}
              className="mt-2 block min-h-[48px] w-full border border-ink/35 bg-paper px-3.5 py-2.5 text-base text-ink placeholder:text-stone-soft focus:border-accent"
            />
          </div>

          <div>
            <label htmlFor="inq-institution" className="editorial-kicker block text-ink">
              {copy.fieldInstitution}
            </label>
            <input
              id="inq-institution"
              name="institution"
              type="text"
              autoComplete="organization"
              enterKeyHint="next"
              placeholder={copy.fieldInstitutionPlaceholder}
              value={draft.institution}
              onChange={(e) => updateField('institution', e.target.value)}
              className="mt-2 block min-h-[48px] w-full border border-ink/35 bg-paper px-3.5 py-2.5 text-base text-ink placeholder:text-stone-soft focus:border-accent"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="inq-kind" className="editorial-kicker block text-ink">
              {copy.fieldKind}
            </label>
            <select
              id="inq-kind"
              value={draft.kind}
              onChange={(e) => updateField('kind', e.target.value as InquiryState['kind'])}
              className="mt-2 block min-h-[48px] w-full border border-ink/35 bg-paper px-3.5 py-2.5 text-base text-ink focus:border-accent"
            >
              <option value="commission">{copy.kindCommission}</option>
              <option value="strategy">{copy.kindStrategy}</option>
              <option value="lecture">{copy.kindLecture}</option>
            </select>
          </div>

          <div>
            <label htmlFor="inq-city" className="editorial-kicker block text-ink">
              {copy.fieldCity}
            </label>
            <select
              id="inq-city"
              value={draft.city}
              onChange={(e) => updateField('city', e.target.value as InquiryState['city'])}
              className="mt-2 block min-h-[48px] w-full border border-ink/35 bg-paper px-3.5 py-2.5 text-base text-ink focus:border-accent"
            >
              <option value="amman">{copy.cityAmman}</option>
              <option value="london">{copy.cityLondon}</option>
              <option value="either">{copy.cityEither}</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="inq-message" className="editorial-kicker block text-ink">
            {copy.fieldMessage}
          </label>
          <textarea
            id="inq-message"
            rows={4}
            placeholder={copy.fieldMessagePlaceholder}
            value={draft.message}
            aria-invalid={Boolean(errorText && !draft.message.trim())}
            onChange={(e) => updateField('message', e.target.value)}
            className="mt-2 block w-full border border-ink/35 bg-paper px-3.5 py-3 text-base text-ink placeholder:text-stone-soft focus:border-accent"
          />
        </div>

        {errorText && (
          <p role="alert" className="border border-ink bg-paper-muted px-4 py-3 text-sm text-ink">
            {errorText}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            className="inline-flex min-h-[48px] items-center gap-2 border border-accent bg-accent px-6 py-3 text-sm font-medium text-paper transition-colors hover:border-ink hover:bg-ink"
          >
            <span>{copy.prepareDraft}</span>
            <DirectionalArrow />
          </button>

          <button
            type="button"
            onClick={handleClear}
            className="inline-flex min-h-[48px] items-center border border-ink/30 px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
          >
            {copy.clearDraft}
          </button>
        </div>
      </form>

      {readyMessage && (
        <div aria-live="polite" className="mt-6 space-y-4 border-t border-rule-strong pt-6">
          <p className="text-sm font-medium text-accent">{copy.readyNotice}</p>
          <pre className="whitespace-pre-wrap border border-rule bg-paper-muted/50 p-4 font-sans text-sm leading-relaxed text-ink">
            {readyMessage}
          </pre>
          <div className="flex flex-wrap gap-3">
            <a
              href={mailtoUrl}
              className="inline-flex min-h-[48px] items-center gap-2 border border-accent bg-accent px-5 py-3 text-sm font-medium text-paper transition-colors hover:border-ink hover:bg-ink"
            >
              <span>{copy.openMailto}</span>
              <DirectionalArrow />
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2 border border-ink/40 px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <span>{copy.openWhatsapp}</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
