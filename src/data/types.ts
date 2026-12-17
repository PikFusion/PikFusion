export type Pair = [string, string];

export interface Service {
  path: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  image: string;
  alt: string;
  tone: 'dark' | 'pale';
  /** Controls how the capabilities section is laid out so pages do not all read alike. */
  layout: 'rows' | 'columns' | 'split';
  overview: { h: string; p: string[] };
  challenges: { h: string; items: Pair[] };
  capabilities: { h: string; intro?: string; items: Pair[] };
  /** Optional side-by-side explanation, used to separate coding from healthcare BPO. */
  compare?: { h: string; intro: string; columns: { name: string; path?: string; items: string[] }[] };
  benefits: { h: string; items: Pair[] };
  steps: { h: string; items: Pair[] };
  uses: { h: string; items: Pair[] };
  why: { h: string; p: string[] };
  faqs: Pair[];
  related: string[];
  cta: { h: string; p: string; button: string };
}
