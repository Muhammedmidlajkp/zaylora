import type { JournalArticle } from '@/types';

export interface JournalCardData {
  /** Slug of the article the card opens. All three cards open the same article, like the old site. */
  slug: string;
  kicker: string;
  title: string;
  summary: string;
  /** Image base name in /public/img. */
  cover: string;
  coverAlt: string;
}

export const ARTICLE_SLUG = 'how-to-find-your-purdah-length';

export const JOURNAL_CARDS: JournalCardData[] = [
  {
    slug: ARTICLE_SLUG,
    kicker: 'Fabric',
    title: 'Why linen and cotton suit warm days',
    summary: 'A short guide to breathable fabrics and how they feel on the skin.',
    cover: 'journal-cover-01',
    coverAlt: 'Folded ivory, sand and lilac textiles with visible breathable weaves',
  },
  {
    slug: ARTICLE_SLUG,
    kicker: 'Styling',
    title: 'Choosing a hijab to match your set',
    summary: 'How to pick a tone that sits with your outfit.',
    cover: 'journal-cover-02',
    coverAlt: 'Soft sand and blush hijab fabrics arranged in gentle folds',
  },
  {
    slug: ARTICLE_SLUG,
    kicker: 'Fit',
    title: 'How to find your purdah length',
    summary: 'Measure once and choose from 52 to 58 inches with confidence.',
    cover: 'fabric-macro-1',
    coverAlt: 'Close view of layered linen, cotton and Chanderi fabric folds',
  },
];

export interface ArticleBody extends JournalArticle {
  /** Paragraph before the picture. */
  intro: string;
  figureCaption: string;
  /** Paragraphs after the picture. */
  body: string[];
}

export const ARTICLES: ArticleBody[] = [
  {
    slug: ARTICLE_SLUG,
    kicker: 'Fit',
    title: 'How to find your purdah length',
    summary: 'Measure once and choose the right purdah length from 52 to 58 inches.',
    cover: 'cat-purdah',
    coverAlt: 'A model wearing a stone pleated full-length purdah in a quiet architectural interior',
    intro:
      'A purdah should skim the floor without catching under your feet. The right length depends on your height and the shoes you wear most, and it is easy to measure at home.',
    figureCaption: 'A full-length purdah, shown in stone.',
    body: [
      'Stand straight in the shoes you will wear and ask someone to measure from the top of your shoulder down to the floor, in inches. Choose the closest length from 52 to 58 inches. If you are between two, pick the longer one for flat shoes and the shorter one for heels.',
      'Still unsure? Our stylists can help you choose on WhatsApp or on a styling call.',
    ],
  },
];

export const findArticle = (slug: string | undefined): ArticleBody | undefined => ARTICLES.find((a) => a.slug === slug);
