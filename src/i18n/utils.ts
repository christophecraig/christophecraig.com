import { ui, defaultLang, type Lang } from './ui';

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  if (lang in ui) return lang as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: keyof typeof ui[typeof defaultLang]): string {
    return ui[lang][key] || ui[defaultLang][key];
  };
}

export function getLocalizedPath(path: string, lang: Lang): string {
  return `/${lang}${path}`;
}

export function getAlternateLang(lang: Lang): Lang {
  return lang === 'fr' ? 'en' : 'fr';
}

/** Strip the lang prefix from a content collection entry id (e.g. "fr/my-article" → "my-article") */
export function stripLangFromSlug(slug: string): string {
  return slug.replace(/^(fr|en)\//, '');
}

export function formatDate(date: Date, lang: Lang): string {
  // Dates en toutes lettres : « 12 mars 2026 » / « 12 March 2026 » (charte, « Ton et contenu »).
  return date.toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/** Temps de lecture estimé (200 mots par minute, 1 minute minimum). */
export function readingTime(body: string): number {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

/** Chemin équivalent d'une page dans l'autre langue (les routes de recherche diffèrent). */
export function getAlternatePath(pathname: string, lang: Lang, altLang: Lang): string {
  const localizedSearch: Record<Lang, string> = { fr: '/recherche/', en: '/search/' };
  const rest = pathname.replace(new RegExp(`^/${lang}`), '');
  if (rest === localizedSearch[lang] || rest === localizedSearch[lang].slice(0, -1)) {
    return `/${altLang}${localizedSearch[altLang]}`;
  }
  return `/${altLang}${rest || '/'}`;
}
