import { inject, Injectable, signal } from "@angular/core";
import { TranslocoService } from "@jsverse/transloco";

export const SUPPORTED_LANGS = ['sk', 'en', 'zh'] as const;
export type Lang = (typeof SUPPORTED_LANGS)[number];

const STORAGE_KEY = 'karak_lang';
const DEFAULT_LANG: Lang = 'sk';
const HTML_LANG: Record<Lang, string> = { sk: 'sk', en: 'en', zh: 'zh-Hans' };

const isLang = (value: unknown): value is Lang => SUPPORTED_LANGS.some(l => l === value);

@Injectable({ providedIn: 'root' })
export class LanguageService
{
  private readonly transloco = inject(TranslocoService);

  readonly supported = SUPPORTED_LANGS;
  readonly active = signal<Lang>(DEFAULT_LANG);

  init(): void
  {
    this.apply(this.stored() ?? this.fromBrowser() ?? DEFAULT_LANG);
  }

  set(lang: Lang): void
  {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {}

    this.apply(lang);
  }

  private apply(lang: Lang): void
  {
    this.transloco.setActiveLang(lang);
    document.documentElement.lang = HTML_LANG[lang];
    this.active.set(lang);
  }

  private stored(): Lang | null
  {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return isLang(value) ? value : null;
    } catch {
      return null;
    }
  }

  private fromBrowser(): Lang | null
  {
    const code = navigator.language.slice(0, 2).toLowerCase();
    return isLang(code) ? code : null;
  }
}
