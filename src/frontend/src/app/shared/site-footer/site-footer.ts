import { Component, inject } from '@angular/core';
import { ContentService } from '../../core/services/content.service';

@Component({
  selector: 'app-site-footer',
  standalone: true,
  template: `
    <footer class="site-footer">
      @let state = contentState();
      <section id="privacy" data-section="privacy" aria-labelledby="privacy-heading">
        @if (state.status === 'loaded') {
          <h2 id="privacy-heading">{{ state.content.privacy.heading }}</h2>
          <p>{{ state.content.privacy.body }}</p>
        }
      </section>
    </footer>
  `,
  styleUrl: './site-footer.scss',
})
export class SiteFooter {
  readonly contentState = inject(ContentService).state;
}
