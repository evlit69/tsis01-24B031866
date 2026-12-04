import { Component, inject } from '@angular/core';
import { ContentService } from '../../core/services/content.service';

@Component({
  selector: 'app-education-page', standalone: true,
  template: `
    @let state = contentState();
    @if (state.status === 'loaded') {
      <div class="education-layout">
        <section class="content-section" data-section="education" aria-labelledby="education-heading">
          <h1 id="education-heading">{{ state.content.pages.education.education.heading }}</h1>
          @for (entry of state.content.pages.education.education.entries; track entry.title) {
            <article class="timeline-entry">
              <div class="timeline-labels"><strong>{{ entry.organization }}</strong><span>{{ entry.title }}</span></div>
              <div class="timeline-line" aria-hidden="true"></div>
              <div class="timeline-dates"><span>{{ entry.start }}</span><span>{{ entry.end }}</span></div>
              <p>{{ entry.description }}</p>
            </article>
          }
        </section>
        <section class="content-section" data-section="subjects" aria-labelledby="subjects-heading">
          <h2 id="subjects-heading">{{ state.content.pages.education.subjects.heading }}</h2>
          <p>{{ state.content.pages.education.subjects.introduction }}</p>
          @for (entry of state.content.pages.education.subjects.entries; track entry.title) {
            <article class="text-entry"><h3>{{ entry.title }}</h3><p>{{ entry.description }}</p></article>
          }
        </section>
      </div>
    } @else {
      <section class="content-section" data-section="education"></section>
      <section class="content-section" data-section="subjects"></section>
      @if (state.status === 'loading') { <p role="status">{{ content.messages(state.language).loading }}</p> }
      @else { <p class="error-message" role="alert">{{ content.messages(state.language).error }}</p><button type="button" (click)="retry()">{{ content.messages(state.language).retry }}</button> }
    }
  `,
  styleUrl: '../page-content.scss',
})
export class EducationPage {
  readonly contentState = inject(ContentService).state;
  private readonly content = inject(ContentService);

  retry(): void { this.content.load(this.contentState().language); }
}
