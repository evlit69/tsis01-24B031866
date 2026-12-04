import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { LanguageCode, PageKey } from '../models/site-content.model';

const supportedLanguages: LanguageCode[] = ['kk', 'en', 'ru'];
const supportedPages: PageKey[] = ['about', 'education', 'experience', 'plans'];

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
  readonly language = signal<LanguageCode>('en');
  readonly page = signal<PageKey>('about');

  constructor() {
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => this.applyLanguageFromUrl(event.urlAfterRedirects));
  }

  switchLanguage(language: LanguageCode): Promise<boolean> {
    const page = this.currentPage();
    return this.router.navigateByUrl(`/${language}/${page}`);
  }

  private applyLanguageFromUrl(url: string): void {
    const [language, page] = url.split('/').slice(1);
    if (supportedLanguages.includes(language as LanguageCode)) {
      this.setLanguage(language as LanguageCode);
    }
    if (supportedPages.includes(page as PageKey)) {
      this.page.set(page as PageKey);
    }
  }

  private setLanguage(language: LanguageCode): void {
    this.language.set(language);
    this.document.documentElement.lang = language;
  }

  private currentPage(): PageKey {
    return this.page();
  }
}
