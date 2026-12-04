import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { LanguageCode, SiteContent, UiFallbackMessages } from '../models/site-content.model';
import fallbackUi from '../i18n/fallback-ui.json';

export type ContentState =
  | { status: 'loading'; language: LanguageCode }
  | { status: 'loaded'; language: LanguageCode; content: SiteContent }
  | { status: 'error'; language: LanguageCode };

@Injectable({ providedIn: 'root' })
export class ContentService {
  private readonly http = inject(HttpClient);
  private requestId = 0;
  readonly state = signal<ContentState>({ status: 'loading', language: 'en' });

  messages(language: LanguageCode): UiFallbackMessages {
    return fallbackUi[language];
  }

  load(language: LanguageCode): void {
    const requestId = ++this.requestId;
    this.state.set({ status: 'loading', language });
    this.http.get<SiteContent>(`/content/${language}.json`).subscribe({
      next: (content) => {
        if (requestId === this.requestId) this.state.set({ status: 'loaded', language, content });
      },
      error: () => {
        if (requestId === this.requestId) this.state.set({ status: 'error', language });
      },
    });
  }
}
