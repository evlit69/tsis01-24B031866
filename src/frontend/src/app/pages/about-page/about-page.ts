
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
                  [href]="link.href"
                  target="_blank"
                  rel="noopener noreferrer"
                >{{ link.label }}</a>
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
