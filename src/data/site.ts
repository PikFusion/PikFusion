/** Verified company facts, carried over unchanged from the previous website. */
export const SITE_URL = 'https://www.pikfusion.com';

export const company = {
  name: 'PikFusion',
  legalName: 'PikFusion Private Limited',
  emails: ['admin@pikfusion.com', 'pikfusion.digital.labs@gmail.com'],
  phones: [
    { label: '+91 94942 09449', href: 'tel:+919494209449' },
    { label: '+91 89195 31591', href: 'tel:+918919531591' },
  ],
  hours: ['Mon - Fri: 8:00 AM - 6:00 PM', 'Sat: 9:00 AM - 4:00 PM'],
  address: {
    full: 'Maruthi Ind. Estate, 9th Cross Rd, Maruthi Nagar, Hoody, Krishnarajapuram, Bengaluru, Karnataka 560048',
    street: 'Maruthi Ind. Estate, 9th Cross Rd, Maruthi Nagar, Hoody, Krishnarajapuram',
    city: 'Bengaluru',
    state: 'Karnataka',
    postalCode: '560048',
    country: 'IN',
  },
  social: {
    instagram: 'https://www.instagram.com/pikfusion?igsh=MXIzYmMyOXNweXhyeA==',
    linkedin: 'https://www.linkedin.com/in/pikfusion-digital-studio',
  },
};

export interface NavLink {
  name: string;
  path: string;
  blurb: string;
}

export const itServices: NavLink[] = [
  { name: 'Web Development', path: '/services/it-services/web-development', blurb: 'Websites, web applications and online stores' },
  { name: 'Mobile App Development', path: '/services/it-services/mobile-app-development', blurb: 'Android, iOS and cross-platform apps' },
  { name: 'SEO Services', path: '/services/it-services/seo-services', blurb: 'Technical, on-page, local and e-commerce SEO' },
  { name: 'Digital Marketing', path: '/services/it-services/digital-marketing', blurb: 'Search, social, content and email campaigns' },
  { name: 'Cloud & DevOps Services', path: '/services/it-services/cloud-devops', blurb: 'Migration, automation and release pipelines' },
  { name: 'Custom Software Development', path: '/services/it-services/custom-software-development', blurb: 'SaaS products, CRM, ERP and integrations' },
];

export const primaryServices: NavLink[] = [
  { name: 'IT Services', path: '/services/it-services', blurb: 'Software, cloud, search and digital marketing, planned and delivered by one team.' },
  { name: 'Medical Coding Services', path: '/services/medical-coding', blurb: 'Clinical documentation translated into diagnosis and procedure codes, then checked.' },
  { name: 'Outsourcing Services', path: '/services/outsourcing', blurb: 'Support, back-office and IT work run by people who become part of your operation.' },
  { name: 'Healthcare BPO Services', path: '/services/healthcare-bpo', blurb: 'Billing, claims, receivables and patient administration for healthcare providers.' },
  { name: 'AI & ML Services', path: '/services/ai-ml', blurb: 'Automation, prediction and assistants built around a real business process.' },
];

export const mainNav = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Our Work', path: '/portfolio' },
];
