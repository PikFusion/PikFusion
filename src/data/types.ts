export type Pair = [string, string];

/** One of the six offerings shown as a section of the IT Services page. */
export interface Offering {
  id: string;
  name: string;
  image: string;
  alt: string;
  lead: string;
  intro: string;
  capabilities: Pair[];
  benefits: Pair[];
  cta: string;
}

export interface Service {
  path: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  image: string;
  alt: string;
  overview: { h: string; p: string[] };
  challenges: { h: string; items: Pair[] };
  capabilities: { h: string; items: Pair[] };
  offerings?: Offering[];
  /** Side-by-side explanation, used to separate medical coding from healthcare BPO. */
  compare?: { h: string; intro: string; columns: { name: string; path?: string; items: string[] }[] };
  benefits: { h: string; items: Pair[] };
  steps: { h: string; items: Pair[] };
  uses: { h: string; items: Pair[] };
  why: { h: string; p: string[] };
  faqs: Pair[];
  related: string[];
  cta: { h: string; p: string; button: string };
}
