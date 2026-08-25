import type { LocaleKey, Ui } from '../types';

interface Props {
  ui: Ui;
  locale: LocaleKey;
  onLocaleChange: (locale: LocaleKey) => void;
  dark: boolean;
  onThemeToggle: () => void;
}

const LOCALES: { key: LocaleKey; label: string }[] = [
  { key: 'es', label: 'ES' },
  { key: 'en', label: 'EN' },
];

function SunIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 3v12m0 0 4-4m-4 4-4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
    </svg>
  );
}

/**
 * Page chrome. Carries `no-print` so none of it reaches the PDF — which matters
 * more than usual here, because the download button *is* the print dialog.
 */
export function Toolbar({ ui, locale, onLocaleChange, dark, onThemeToggle }: Props) {
  return (
    <div className="no-print mx-auto flex w-[210mm] max-w-full items-center justify-between gap-3 px-(--sp-page-x) pt-5 sm:px-0">
      <div className="flex items-center gap-2">
        {/* A two-option segmented control rather than a select: with two
            choices a dropdown costs an extra tap for nothing. */}
        <div
          role="group"
          aria-label={ui.language}
          className="flex overflow-hidden rounded-lg border border-rule"
        >
          {LOCALES.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              onClick={() => onLocaleChange(key)}
              aria-pressed={locale === key}
              className={`control cursor-pointer px-3 py-1.5 text-xs font-medium ${
                locale === key ? 'bg-panel text-ink' : 'text-subtle hover:text-ink'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onThemeToggle}
          aria-label={ui.theme}
          title={ui.theme}
          className="control cursor-pointer rounded-lg border border-rule p-2 text-subtle hover:text-ink"
        >
          {dark ? <SunIcon /> : <MoonIcon />}
        </button>
      </div>

      <button
        type="button"
        onClick={() => window.print()}
        title={ui.downloadHint}
        className="control inline-flex cursor-pointer items-center gap-2 rounded-lg border border-rule bg-panel px-3 py-2 text-xs font-medium text-ink hover:border-divider"
      >
        <DownloadIcon />
        {ui.download}
      </button>
    </div>
  );
}
