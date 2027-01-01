/** Every article. Newest first. Add one here, then its page in index.tsx and its HTML file in /articles */
export interface ArticleMeta {
  slug: string;
  /** Search title and description; keep in step with articles/<slug>.html */
  title: string;
  description: string;
  heading: string;
  image: string;
  /** ISO date */
  date: string;
}

export const ARTICLES: ArticleMeta[] = [
  {
    slug: 'arabic-ui-design',
    title: 'Arabic UI Design: What to Flip and What to Leave | Muhammad Umer',
    description: 'A practical guide to Arabic UI design from a product designer in Dubai, with the same real screens in English and Arabic. Layout, type, forms and code.',
    heading: 'Arabic UI design: what flips and what stays',
    image: '/images/og-arabic-ui-design.jpg',
    date: '2027-01-01',
  },
];
