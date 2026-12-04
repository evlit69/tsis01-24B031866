import { Component, inject } from '@angular/core';
import { ContentService } from '../../core/services/content.service';

@Component({
  selector: 'app-experience-page', standalone: true,
  template: `
    @let state = contentState();
    @if (state.status === 'loaded') {
      <div class="experience-layout">
        <section class="content-section" data-section="projects" aria-labelledby="projects-heading">
          <h1 id="projects-heading">{{ state.content.pages.experience.projects.heading }}</h1>
          <p>{{ state.content.pages.experience.projects.introduction }}</p>
          <div class="project-grid">
            @for (project of state.content.pages.experience.projects.entries; track project.title) {
              <article class="project-card">
                <img [src]="project.image.src" [alt]="project.image.alt" loading="lazy" />
                <div class="project-copy"><h2>{{ project.title }}</h2><p>{{ project.description }}</p>
                  @for (link of project.links; track link.href) { <a [href]="link.href" target="_blank" rel="noopener noreferrer">{{ link.label }}</a> }
                </div>
              </article>
            }
          </div>
        </section>
        <section class="content-section" data-section="activities" aria-labelledby="activities-heading">
          <h2 id="activities-heading">{{ state.content.pages.experience.activities.heading }}</h2>
          @for (entry of state.content.pages.experience.activities.entries; track entry.title) {
            <article class="text-entry"><h3>{{ entry.title }}</h3><p>{{ entry.description }}</p></article>
          }
        </section>
      </div>
    } @else {
      <section class="content-section" data-section="projects"></section><section class="content-section" data-section="activities"></section>
      @if (state.status === 'loading') { <p role="status">{{ content.messages(state.language).loading }}</p> }
      @else { <p class="error-message" role="alert">{{ content.messages(state.language).error }}</p><button type="button" (click)="retry()">{{ content.messages(state.language).retry }}</button> }
    }
  `,
  styleUrl: '../page-content.scss',
})
export class ExperiencePage {
  readonly contentState = inject(ContentService).state;
  private readonly content = inject(ContentService);

  retry(): void { this.content.load(this.contentState().language); }
}
