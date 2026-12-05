import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { PageKey } from '../../core/models/site-content.model';
import { ContentService } from '../../core/services/content.service';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-section-navigation',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="main-navigation" [attr.aria-label]="navigationLabel()">
    @if (currentImage(); as image) {
      <img
        class="navigation-avatar"
        [src]="image.src"
        [alt]="image.alt"
      />
    }
    @for (page of pages; track page) {
      <a
        [routerLink]="'/' + language.language() + '/' + page"
        routerLinkActive="active"
        [attr.aria-current]="isActive(page) ? 'page' : null"
      >{{ label(page) }}</a>
    }
    </nav>
  `,
  styleUrl: './section-navigation.scss',
})
export class SectionNavigation {
  private readonly content = inject(ContentService);
  readonly language = inject(LanguageService);
  readonly pages: PageKey[] = ['about', 'education', 'experience', 'plans'];

  label(page: PageKey): string {
    const state = this.content.state();
    return state.status === 'loaded' ? state.content.ui.navigation[page] : this.content.messages(this.language.language()).navigation[page];
  }

  navigationLabel(): string | null {
    const state = this.content.state();
    return state.status === 'loaded' ? state.content.ui.navigationLabel : this.content.messages(this.language.language()).navigationLabel;
  }

  isActive(page: PageKey): boolean {
    return this.language.page() === page;
  }
  currentImage() {
    const state = this.content.state();

    if (state.status !== 'loaded') {
      return null;
    }

    const page = this.language.page();

    return state.content.pages[page].image;
  }
}
