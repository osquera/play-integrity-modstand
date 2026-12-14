export const languages = { da: 'Dansk', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'da';

export const REPO_URL = 'https://github.com/osquera/play-integrity-modstand';

/** URL slug per page key and language. "home" is the root of each language. */
export const routes = {
  home: { da: '', en: '' },
  consequences: { da: 'konsekvenser', en: 'consequences' },
  arguments: { da: 'argumenter', en: 'arguments' },
  alternatives: { da: 'alternativer', en: 'alternatives' },
  'take-action': { da: 'goer-noget', en: 'take-action' },
  faq: { da: 'faq', en: 'faq' },
  manifest: { da: 'manifest', en: 'manifesto' },
  'what-now': { da: 'hvad-goer-jeg', en: 'what-now' },
  about: { da: 'om', en: 'about' },
} as const satisfies Record<string, Record<Lang, string>>;
export type RouteKey = keyof typeof routes;

export const nav: RouteKey[] = ['consequences', 'arguments', 'alternatives', 'take-action', 'manifest', 'faq', 'about'];

export function pathFor(key: RouteKey, lang: Lang): string {
  const slug = routes[key][lang];
  const prefix = lang === defaultLang ? '' : `/${lang}`;
  return `${prefix}/${slug}${slug ? '/' : ''}`.replace(/\/+$/, '/') || '/';
}

export function keyForSlug(slug: string, lang: Lang): RouteKey | undefined {
  return (Object.keys(routes) as RouteKey[]).find((k) => routes[k][lang] === slug);
}

export const ui = {
  da: {
    'site.name': 'Google Play Integrity Modstand',
    'site.tagline': 'Kritisk infrastruktur skal ikke kræve Googles godkendelse',
    'nav.consequences': 'Konsekvenser',
    'nav.arguments': 'Argumenter',
    'nav.alternatives': 'For udviklere',
    'nav.take-action': 'Gør noget',
    'nav.manifest': 'Manifest',
    'nav.faq': 'FAQ',
    'nav.about': 'Om',
    'nav.skip': 'Spring til indhold',
    'nav.language': 'Sprog',
    'footer.license': 'Indholdet er frigivet under CC0 1.0 — brug det, som du vil.',
    'footer.source': 'Kildekode og rettelser på GitHub',
    'footer.notracking': 'Ingen cookies, ingen sporing, ingen Google.',
    'footer.trademarks': 'App-navne tilhører deres respektive ejere. Siden er ikke tilknyttet nogen af de nævnte virksomheder.',
    'apps.name': 'App',
    'apps.category': 'Kategori',
    'apps.status': 'Status',
    'apps.tested': 'Testet',
    'apps.notes': 'Noter',
    'apps.filter.all': 'Alle',
    'apps.filter.category': 'Filtrér efter kategori',
    'apps.filter.status': 'Filtrér efter status',
    'apps.empty': 'Ingen apps matcher filteret.',
    'apps.report': 'Mangler en app, eller er noget forkert? Indrapportér det på GitHub.',
    'apps.sources': 'Kilder',
    'apps.web': 'Webversion virker',
    'apps.critical': 'Kritisk infrastruktur',
    'apps.count': 'apps registreret',
    'apps.playservices': 'Play-tjenester',
    'apps.bootloader': 'Bootloader',
    'apps.appversion': 'App-version',
    'apps.confirmed.play-integrity': 'Play Integrity bekræftet i logcat',
    'apps.confirmed.bootloader': 'Bootloader-tjek bekræftet i logcat (ikke Play Integrity)',
    'apps.confirmed.device-check': 'Appens egen sikkerhedskontrol bekræftet i logcat (ikke Play Integrity)',
    'apps.unconfirmed': 'Årsag endnu ikke bekræftet i logcat',
    'ps.none': 'ingen',
    'ps.microg': 'microG',
    'ps.gapps': 'Google (GApps)',
    'ps.unknown': 'ukendt',
    'bl.locked': 'låst',
    'bl.unlocked': 'åben',
    'bl.unknown': 'ukendt',
    'apps.root': 'Root',
    'root.none': 'nej',
    'root.hidden': 'ja, skjult for appen',
    'root.visible': 'ja',
    'root.unknown': 'ukendt',
    'status.blocked': 'Blokeret',
    'status.degraded': 'Begrænset',
    'status.works': 'Virker',
    'status.works-locked-bootloader': 'Virker (låst bootloader)',
    'cat.bank': 'Bank',
    'cat.payment': 'Betaling',
    'cat.identity': 'Digital identitet',
    'cat.transport': 'Transport',
    'cat.health': 'Sundhed',
    'cat.government': 'Offentlig',
    'cat.other': 'Andet',
  },
  en: {
    'site.name': 'Play Integrity Resistance',
    'site.tagline': 'Critical infrastructure should not require Google’s approval',
    'nav.consequences': 'Consequences',
    'nav.arguments': 'Arguments',
    'nav.alternatives': 'For developers',
    'nav.take-action': 'Take action',
    'nav.manifest': 'Manifesto',
    'nav.faq': 'FAQ',
    'nav.about': 'About',
    'nav.skip': 'Skip to content',
    'nav.language': 'Language',
    'footer.license': 'Content is released under CC0 1.0 — use it however you like.',
    'footer.source': 'Source code and corrections on GitHub',
    'footer.notracking': 'No cookies, no tracking, no Google.',
    'footer.trademarks': 'App names belong to their respective owners. This site is not affiliated with any of the companies mentioned.',
    'apps.name': 'App',
    'apps.category': 'Category',
    'apps.status': 'Status',
    'apps.tested': 'Tested',
    'apps.notes': 'Notes',
    'apps.filter.all': 'All',
    'apps.filter.category': 'Filter by category',
    'apps.filter.status': 'Filter by status',
    'apps.empty': 'No apps match the filter.',
    'apps.report': 'Missing an app, or something wrong? Report it on GitHub.',
    'apps.sources': 'Sources',
    'apps.web': 'Web version works',
    'apps.critical': 'Critical infrastructure',
    'apps.count': 'apps listed',
    'apps.playservices': 'Play services',
    'apps.bootloader': 'Bootloader',
    'apps.appversion': 'App version',
    'apps.confirmed.play-integrity': 'Play Integrity confirmed in logcat',
    'apps.confirmed.bootloader': 'Bootloader check confirmed in logcat (not Play Integrity)',
    'apps.confirmed.device-check': 'App’s own security check confirmed in logcat (not Play Integrity)',
    'apps.unconfirmed': 'Cause not yet confirmed in logcat',
    'ps.none': 'none',
    'ps.microg': 'microG',
    'ps.gapps': 'Google (GApps)',
    'ps.unknown': 'unknown',
    'bl.locked': 'locked',
    'bl.unlocked': 'unlocked',
    'bl.unknown': 'unknown',
    'apps.root': 'Root',
    'root.none': 'no',
    'root.hidden': 'yes, hidden from the app',
    'root.visible': 'yes',
    'root.unknown': 'unknown',
    'status.blocked': 'Blocked',
    'status.degraded': 'Degraded',
    'status.works': 'Works',
    'status.works-locked-bootloader': 'Works (locked bootloader)',
    'cat.bank': 'Bank',
    'cat.payment': 'Payment',
    'cat.identity': 'Digital identity',
    'cat.transport': 'Transport',
    'cat.health': 'Health',
    'cat.government': 'Government',
    'cat.other': 'Other',
  },
} as const;

export type UiKey = keyof (typeof ui)['da'];

export function useTranslations(lang: Lang) {
  return (key: UiKey) => ui[lang][key] ?? ui[defaultLang][key];
}
