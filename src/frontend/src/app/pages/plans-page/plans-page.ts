import { Component, inject } from '@angular/core';
import { ContentService } from '../../core/services/content.service';

@Component({
  selector: 'app-plans-page', standalone: true,
  template: `
    @let state = contentState();
    @if (state.status === 'loaded') {
      <section class="content-section plans-section" data-section="plans" aria-labelledby="plans-heading">
        <h1 id="plans-heading">{{ state.content.pages.plans.heading }}</h1>
        @for (entry of state.content.pages.plans.entries; track entry.title) {
          <article class="text-entry"><h2>{{ entry.title }}</h2><p>{{ entry.description }}</p></article>
        }
      </section>
    } @else {
      <section class="content-section plans-section" data-section="plans"></section>
      @if (state.status === 'loading') { <p role="status">{{ content.messages(state.language).loading }}</p> }
      @else { <p class="error-message" role="alert">{{ content.messages(state.language).error }}</p><button type="button" (click)="retry()">{{ content.messages(state.language).retry }}</button> }
    }
  `,
  styleUrl: '../page-content.scss',
})
export class PlansPage {
  readonly contentState = inject(ContentService).state;
  private readonly content = inject(ContentService);

  retry(): void { this.content.load(this.contentState().language); }
}
