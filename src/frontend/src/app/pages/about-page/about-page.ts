import { Component, inject } from '@angular/core';
import { ContentService } from '../../core/services/content.service';

@Component({
  selector: 'app-about-page',
  standalone: true,
  template: `
    @let state = contentState();

    @if (state.status === 'loaded') {
      <div class="about-layout">
        <section
          class="content-section"
          data-section="intro"
          aria-labelledby="intro-heading"
        >
          <h1 id="intro-heading">
            {{ state.content.pages.about.intro.heading }}
          </h1>
          <p>{{ state.content.pages.about.intro.body }}</p>

          <h2 id="interest-heading">
            {{ state.content.pages.about.intro.interests.heading }}
          </h2>
          <div class="interest-list">
            @for (
              interest of state.content.pages.about.intro.interests.entries;
              track interest.title
            ) {
              <article class="interest-item">
                <h3>{{ interest.title }}</h3>
                <img
                  class="interest-image"
                  [src]="interest.image.src"
                  [alt]="interest.image.alt"
                />
                <p>{{ interest.description }}</p>
              </article>
            }
          </div>
        </section>

        <section
          class="content-section"
          data-section="contact"
          aria-labelledby="contact-heading"
        >
          <h2 id="contact-heading">
            {{ state.content.pages.about.contact.heading }}
          </h2>

          <ul class="link-list">
            @for (
              link of state.content.pages.about.contact.links;
              track link.href
            ) {
              <li>
                <a
                  class="social-link"
                  [href]="link.href"
                  [attr.aria-label]="link.label"
                  [attr.target]="link.href.startsWith('mailto:') ? null : '_blank'"
                  [attr.rel]="link.href.startsWith('mailto:') ? null : 'noopener noreferrer'"
                >
                  <img
                    class="social-icon"
                    [src]="link.icon.src"
                    [alt]="link.icon.alt"
                  />
                </a>
              </li>
            }
          </ul>
        </section>
      </div>
    } @else {
      <section class="content-section" data-section="intro"></section>
      <section class="content-section" data-section="contact"></section>

      @if (state.status === 'loading') {
        <p role="status">
          {{ content.messages(state.language).loading }}
        </p>
      } @else {
        <p class="error-message" role="alert">
          {{ content.messages(state.language).error }}
        </p>
        <button type="button" (click)="retry()">
          {{ content.messages(state.language).retry }}
        </button>
      }
    }
  `,
  styleUrl: '../page-content.scss',
})
export class AboutPage {
  readonly contentState = inject(ContentService).state;
  private readonly content = inject(ContentService);

  retry(): void {
    this.content.load(this.contentState().language);
  }
}
