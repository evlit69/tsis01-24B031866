import { Component, inject } from '@angular/core';
import { LanguageCode } from '../../core/models/site-content.model';
import { ContentService } from '../../core/services/content.service';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-site-header',
  standalone: true,
  template: `
    <header class="site-header">
      <a class="site-title" [href]="'/' + language.language() + '/about'">
        {{ currentContent()?.ui?.siteTitle }}
      </a>
      <img
      class="site-avatar"
      [src]="currentContent()?.pages?.about?.intro?.image?.src"
      [alt]="currentContent()?.pages?.about?.intro?.image?.alt"
    />
      <nav class="language-switcher" [attr.aria-label]="languageSwitcherLabel()">
        @for (code of languageCodes; track code) {
          <button
            type="button"
            [attr.data-testid]="'lang-' + code"
            [attr.aria-label]="switchLanguageLabel(code)"
            [attr.aria-pressed]="language.language() === code"
            (click)="language.switchLanguage(code)"
          >{{ code.toUpperCase() }}</button>
        }
      </nav>
    </header>
  `,
  styleUrl: './site-header.scss',
})
export class SiteHeader {
  private readonly content = inject(ContentService);
  readonly contentState = this.content.state;
  readonly language = inject(LanguageService);
  readonly languageCodes: LanguageCode[] = ['kk', 'en', 'ru'];

  currentContent() {
    const state = this.contentState();
    return state.status === 'loaded' ? state.content : null;
  }

  languageSwitcherLabel(): string {
    return this.currentContent()?.ui.languageSwitcherLabel ?? this.content.messages(this.language.language()).languageSwitcherLabel;
  }

  switchLanguageLabel(code: LanguageCode): string {
    return this.currentContent()?.ui.switchLanguage[code] ?? this.content.messages(this.language.language()).switchLanguage[code];
  }
}
