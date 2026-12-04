import '@angular/compiler';
import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { provideRouter } from '@angular/router';
import { routes } from '../../app.routes';
import { LanguageService } from './language.service';

describe('LanguageService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideRouter(routes)],
    });
  });

  it('uses the route language and preserves the page when switching languages', async () => {
    const router = TestBed.inject(Router);
    const language = TestBed.inject(LanguageService);

    await router.navigateByUrl('/kk/experience');
    expect(language.language()).toBe('kk');
    expect(language.page()).toBe('experience');
    expect(document.documentElement.lang).toBe('kk');

    await language.switchLanguage('ru');
    expect(router.url).toBe('/ru/experience');
  });

  it('redirects an unknown route to the default localized page', async () => {
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/xx/unknown');
    expect(router.url).toBe('/en/about');
  });
});
