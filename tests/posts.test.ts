import { expect, it } from 'vitest';
import { getPostsByType, getPublishedPosts, postPath } from '../src/lib/posts';
// @ts-ignore Vitest supplies Node's runtime module without project-wide Node typings.
import { readFileSync } from 'node:fs';

const posts = [
  { id: 'older', data: { type: 'blog', slug: 'older', date: '2026-01-01', draft: false } },
  { id: 'draft', data: { type: 'blog', slug: 'private-note', date: '2026-03-01', draft: true } },
  { id: 'newer', data: { type: 'writeup', slug: 'newer', date: '2026-02-01', draft: false } }
] as any[];

it('omits drafts and sorts published posts newest first', () => {
  expect(getPublishedPosts(posts).map((post) => post.id)).toEqual(['newer', 'older']);
});

it('filters post types and builds trailing-slash static routes', () => {
  expect(getPostsByType(posts, 'blog').map((post) => post.id)).toEqual(['older']);
  expect(postPath('writeup', 'newer')).toBe('/writeups/newer/');
  expect(postPath('blog', 'older')).toBe('/blog/older/');
});

it('keeps empty post-grid tracks so a short final page does not stretch its cards', () => {
  const styles = readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8');
  expect(styles).toContain('repeat(auto-fill,minmax(230px,1fr))');
});

it('builds writeup pagination URLs from internal paths with the base path exactly once', () => {
  const page = readFileSync(new URL('../src/pages/writeups/[...page].astro', import.meta.url), 'utf8');
  expect(page).toContain("sitePath(pageNumber === 1 ? '/writeups/' : `/writeups/${pageNumber}/`)");
  expect(page).toContain('writeupPagePath(page.currentPage - 1)');
  expect(page).toContain('writeupPagePath(page.currentPage + 1)');
  expect(page).not.toContain('sitePath(page.url.');
});
