
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';

const locales = ['kk', 'en', 'ru'] as const;

const content = Object.fromEntries(
  locales.map((locale) => [
    locale,
    JSON.parse(
      readFileSync(
        new URL(`../public/content/${locale}.json`, import.meta.url),
        'utf-8'
      )
    ),
  ])
);

function getStructure(value: any): any {
  if (Array.isArray(value)) {
    return value.map(getStructure);
  }

  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Object.keys(value)
        .sort()
        .map((key) => [key, getStructure(value[key])])
    );
  }

  return typeof value;
}

function collectValues(
  value: any,
  key: string,
  result: string[] = []
): string[] {
  if (Array.isArray(value)) {
    value.forEach((item) => collectValues(item, key, result));
  } else if (value !== null && typeof value === 'object') {
    Object.entries(value).forEach(([currentKey, currentValue]) => {
      if (currentKey === key && typeof currentValue === 'string') {
        result.push(currentValue);
      } else {
        collectValues(currentValue, key, result);
      }
    });
  }

  return result;
}

describe('Localization files', () => {
  it('should have the same structure in all languages', () => {
    expect(getStructure(content.kk)).toEqual(getStructure(content.en));
    expect(getStructure(content.ru)).toEqual(getStructure(content.en));
  });

  it('should contain all required page sections', () => {
    const requiredPages = [
      'about',
      'education',
      'experience',
      'plans',
    ];

    requiredPages.forEach((page) => {
      expect(content.en.pages).toHaveProperty(page);
      expect(content.kk.pages).toHaveProperty(page);
      expect(content.ru.pages).toHaveProperty(page);
    });
  });

  it('should have non-empty image alt texts', () => {
    locales.forEach((locale) => {
      const altTexts = collectValues(content[locale], 'alt');

      expect(altTexts.length).toBeGreaterThan(0);
      altTexts.forEach((alt) => {
        expect(alt.trim().length).toBeGreaterThan(0);
      });
    });
  });

  it('should contain valid links without Markdown formatting', () => {
    locales.forEach((locale) => {
      const links = collectValues(content[locale], 'href');

      links.forEach((href) => {
        expect(href).not.toMatch(/^\[.*\]\(.*\)$/);
        expect(href).toMatch(/^(https?:\/\/|mailto:)/);
        expect(() => new URL(href)).not.toThrow();
      });
    });
  });

  it('should contain all three language names', () => {
    locales.forEach((locale) => {
      expect(content[locale].ui.languageNames).toHaveProperty('kk');
      expect(content[locale].ui.languageNames).toHaveProperty('en');
      expect(content[locale].ui.languageNames).toHaveProperty('ru');
    });
  });
});
