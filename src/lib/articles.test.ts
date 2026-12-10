import { describe, it, expect } from 'vitest';
import { articles, findArticle, slugify } from './articles';
import { draftArticles } from './drafts';

describe('Article addresses', () => {
  it('turns a title into a readable address', () => expect(slugify('Mengenal Perbedaan Saldo G&S dan F&F')).toBe('mengenal-perbedaan-saldo-g-dan-s-dan-f-dan-f'));
  it('gives every article its own address', () => expect(new Set(articles.map((a) => a.slug)).size).toBe(articles.length));
  it('finds an article by its address', () => expect(findArticle('panduan-top-up-saldo-usd-untuk-pemula')?.title).toBe('Panduan Top Up Saldo USD untuk Pemula'));
  it('keeps the trademarked wallet name out of every article and draft', () => expect(JSON.stringify([articles, draftArticles]).toLowerCase()).not.toContain('paypal'));
});
