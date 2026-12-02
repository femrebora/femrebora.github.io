import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderSocialCard } from '../src/lib/social-card.ts';

const card = (title) =>
  renderSocialCard({
    title,
    category: 'Reflections',
    author: 'F. Emre Bora',
    date: '2 Dec 2026',
    domain: 'femrebora.com',
  });

// PNG layout: 8-byte signature, then the IHDR chunk with width and height.
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const dimensions = (png) => {
  const view = new DataView(png.buffer, png.byteOffset, png.byteLength);
  return { width: view.getUint32(16), height: view.getUint32(20) };
};

test('social card is a 1200 by 630 PNG', async () => {
  const png = await card('Is bioinformatics still worth learning?');
  assert.deepEqual([...png.slice(0, 8)], PNG_SIGNATURE);
  assert.deepEqual(dimensions(png), { width: 1200, height: 630 });
});

// This does not prove the glyphs are drawn: a missing font draws empty boxes
// without throwing. Check Turkish letters (ş, ğ, İ) by eye when the fonts or
// the card layout change.
test('social card renders Turkish and very long titles without failing', async () => {
  const turkish = await card('Işık ğüşöçİ başlık');
  assert.deepEqual(dimensions(turkish), { width: 1200, height: 630 });
  const long = await card('A very long title '.repeat(20));
  assert.deepEqual(dimensions(long), { width: 1200, height: 630 });
});
