import { Code2, FileCheck2, Headset, HeartPulse, Sparkles, type LucideIcon } from 'lucide-react';

/** One icon per service area, shared by the home diagram and the service lists. */
export const serviceIcons: Record<string, LucideIcon> = {
  '/services/it-services': Code2,
  '/services/medical-coding': FileCheck2,
  '/services/outsourcing': Headset,
  '/services/healthcare-bpo': HeartPulse,
  '/services/ai-ml': Sparkles,
};
