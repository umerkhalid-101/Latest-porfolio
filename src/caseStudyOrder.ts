import { juno, mblm, salams, unita, snapflow, docsalot, zewards } from './caseStudyData';
import { agencyCaseStudies } from './agencyCaseStudies';
import type { CaseStudy } from './components/CaseStudyTemplate';

/** Same order as /case-studies; the last one loops back to the first */
export const CASE_STUDY_ORDER: CaseStudy[] = [salams, mblm, unita, juno, snapflow, docsalot, zewards, ...agencyCaseStudies];

export function nextCaseStudy(slug: string): CaseStudy {
  const i = CASE_STUDY_ORDER.findIndex((c) => c.slug === slug);
  return CASE_STUDY_ORDER[(i + 1) % CASE_STUDY_ORDER.length];
}
