import { Component, effect, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { ContentService } from './core/services/content.service';
import { LanguageService } from './core/services/language.service';
import { SiteFooter } from './shared/site-footer/site-footer';
import { SiteHeader } from './shared/site-header/site-header';
import { SectionNavigation } from './shared/section-navigation/section-navigation';

@Component({
  imports: [RouterOutlet, SiteHeader, SectionNavigation, SiteFooter],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  private readonly content = inject(ContentService);
  private readonly language = inject(LanguageService);
  private readonly title = inject(Title);

  constructor() {
    effect(() => {
      const language = this.language.language();
      this.language.page();
      this.content.load(language);
    });

    effect(() => {
      const state = this.content.state();
      const page = this.language.page();
      if (state.status === 'loaded') this.title.setTitle(state.content.ui.pageTitles[page]);
    });
  }
}
