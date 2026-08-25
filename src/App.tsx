import { useEffect, useState } from 'react';
import { CV } from './components/CV';
import { Toolbar } from './components/Toolbar';
import { cvEs } from './data/cv.es';
import { cvEn } from './data/cv.en';
import type { CvData, LocaleKey } from './types';

const DATA: Record<LocaleKey, CvData> = { es: cvEs, en: cvEn };

/**
 * Resolution order: the URL wins, so a shared link always opens in the language
 * it was shared in; then a previous choice; then the browser's own preference.
 */
function initialLocale(): LocaleKey {
  const fromUrl = new URLSearchParams(window.location.search).get('lang');
  if (fromUrl === 'es' || fromUrl === 'en') return fromUrl;

  const stored = localStorage.getItem('cv-locale');
  if (stored === 'es' || stored === 'en') return stored;

  return navigator.language.startsWith('es') ? 'es' : 'en';
}

export function App() {
  const [locale, setLocale] = useState<LocaleKey>(initialLocale);
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));

  const data = DATA[locale];

  useEffect(() => {
    localStorage.setItem('cv-locale', locale);
    document.documentElement.lang = data.locale;
    document.title = data.documentTitle;

    // Keep the URL shareable without adding a history entry per toggle.
    const url = new URL(window.location.href);
    url.searchParams.set('lang', locale);
    window.history.replaceState(null, '', url);
  }, [locale, data]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('cv-theme', dark ? 'dark' : 'light');
  }, [dark]);

  return (
    <>
      <Toolbar
        ui={data.ui}
        locale={locale}
        onLocaleChange={setLocale}
        dark={dark}
        onThemeToggle={() => setDark((d) => !d)}
      />
      <CV data={data} />
    </>
  );
}
