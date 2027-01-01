import type { ReactElement } from 'react';
import { ArabicUiDesign } from './ArabicUiDesign';

export { ARTICLES } from './meta';

export const ARTICLE_PAGES: Record<string, () => ReactElement> = {
  'arabic-ui-design': ArabicUiDesign,
};
