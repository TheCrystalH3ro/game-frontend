import { Component, inject } from '@angular/core';
import { Lang, LanguageService } from '../../../core/i18n/language.service';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'app-language-switcher',
  imports: [TranslocoPipe],
  templateUrl: './language-switcher.component.html',
  styleUrl: './language-switcher.component.scss',
})
export class LanguageSwitcherComponent
{
  protected readonly languages = inject(LanguageService);
  protected readonly shortNames: Record<Lang, string> = { sk: 'SK', en: 'EN', zh: '中文' };
}
