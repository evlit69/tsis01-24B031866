import '@angular/compiler';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ContentService } from './content.service';

describe('ContentService', () => {
  let service: ContentService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ContentService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('loads the selected locale from static JSON', () => {
    service.load('kk');
    expect(service.state()).toEqual({ status: 'loading', language: 'kk' });

    const request = http.expectOne('/content/kk.json');
    request.flush({ pages: {}, ui: {}, privacy: {} });

    expect(service.state().status).toBe('loaded');
    expect(service.state().language).toBe('kk');
  });

  it('exposes a localized error state when content cannot be loaded', () => {
    service.load('ru');
    http.expectOne('/content/ru.json').flush('missing', { status: 404, statusText: 'Not Found' });

    expect(service.state()).toEqual({ status: 'error', language: 'ru' });
    expect(service.messages('ru').error).toBe('Не удалось загрузить содержимое страницы.');
  });
});
