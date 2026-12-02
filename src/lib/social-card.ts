import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

/**
 * Per-article social card, rendered at build time in the style of
 * public/social-card.png: warm paper, sage rule, serif title.
 * Colours mirror the light-theme tokens in src/styles/tokens.css.
 */
export interface SocialCardInput {
  title: string;
  category: string;
  author: string;
  date: string;
  domain: string;
}

const WIDTH = 1200;
const HEIGHT = 630;
const PADDING = 72;
const RULE_WIDTH = 6;
const RULE_GAP = 28;
const CONTENT_HEIGHT = HEIGHT - PADDING * 2;
const COLUMN_WIDTH = WIDTH - PADDING * 2 - RULE_WIDTH - RULE_GAP;
// Satori falls back per glyph through the stack, so Turkish letters (ş, ğ, İ)
// come from the latin-ext subsets.
const SERIF = 'Newsreader, Newsreader Ext';
const SANS = 'DM Sans, DM Sans Ext';
const PAPER = '#faf9f6';
const INK = '#292e2b';
const MUTED = '#636a65';
const ACCENT = '#496842';

const FONT_DIR = join(process.cwd(), 'node_modules', '@fontsource');
const FONT_FILES = [
  ['Newsreader', 'newsreader', 'newsreader-latin-500-normal.woff', 500],
  ['Newsreader Ext', 'newsreader', 'newsreader-latin-ext-500-normal.woff', 500],
  ['DM Sans', 'dm-sans', 'dm-sans-latin-500-normal.woff', 500],
  ['DM Sans Ext', 'dm-sans', 'dm-sans-latin-ext-500-normal.woff', 500],
] as const;

// Fonts are read once per build and shared by every card.
let fonts: Promise<
  { name: string; data: Buffer; weight: 500; style: 'normal' }[]
> | null = null;
const loadFonts = () => {
  fonts ??= Promise.all(
    FONT_FILES.map(async ([name, dir, file, weight]) => ({
      name,
      data: await readFile(join(FONT_DIR, dir, 'files', file)),
      weight,
      style: 'normal' as const,
    })),
  );
  return fonts;
};

const titleSize = (title: string): number =>
  title.length > 80 ? 52 : title.length > 52 ? 60 : 72;

const text = (
  children: string,
  style: Record<string, string | number>,
): Record<string, unknown> => ({
  type: 'div',
  props: { style: { display: 'block', ...style }, children },
});

export async function renderSocialCard(
  input: SocialCardInput,
): Promise<Uint8Array> {
  const tree = {
    type: 'div',
    props: {
      style: {
        display: 'flex',
        width: WIDTH,
        height: HEIGHT,
        background: PAPER,
        padding: PADDING,
      },
      children: [
        {
          type: 'div',
          props: {
            style: {
              width: RULE_WIDTH,
              height: CONTENT_HEIGHT,
              background: ACCENT,
              marginRight: RULE_GAP,
            },
          },
        },
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              width: COLUMN_WIDTH,
              height: CONTENT_HEIGHT,
            },
            children: [
              {
                type: 'div',
                props: {
                  style: { display: 'flex', flexDirection: 'column' },
                  children: [
                    text(input.category.toUpperCase(), {
                      fontFamily: SANS,
                      fontSize: 24,
                      letterSpacing: 4,
                      color: ACCENT,
                      marginBottom: 36,
                    }),
                    text(input.title, {
                      fontFamily: SERIF,
                      fontSize: titleSize(input.title),
                      lineHeight: 1.1,
                      letterSpacing: -1,
                      color: INK,
                      lineClamp: 4,
                    }),
                  ],
                },
              },
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontFamily: SANS,
                    fontSize: 26,
                    color: MUTED,
                  },
                  children: [
                    text(`${input.author}  ·  ${input.date}`, {}),
                    text(input.domain, {}),
                  ],
                },
              },
            ],
          },
        },
      ],
    },
  };

  const svg = await satori(tree as Parameters<typeof satori>[0], {
    width: WIDTH,
    height: HEIGHT,
    fonts: await loadFonts(),
  });
  return new Resvg(svg, { fitTo: { mode: 'width', value: WIDTH } })
    .render()
    .asPng();
}
