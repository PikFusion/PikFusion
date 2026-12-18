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

/** The six offerings on the IT Services page, linked by section anchor. */
export const itServices: NavLink[] = [
  { name: 'Web Development', path: '/services/it-services#web-development', blurb: 'Websites, web applications and online stores' },
  { name: 'Mobile App Development', path: '/services/it-services#mobile-app-development', blurb: 'Android, iOS and cross-platform apps' },
  { name: 'SEO Services', path: '/services/it-services#seo-services', blurb: 'Technical, on-page, local and e-commerce SEO' },
  { name: 'Digital Marketing', path: '/services/it-services#digital-marketing', blurb: 'Search, social, content and email campaigns' },
  { name: 'Cloud & DevOps Services', path: '/services/it-services#cloud-devops', blurb: 'Migration, automation and release pipelines' },
  { name: 'Custom Software Development', path: '/services/it-services#custom-software-development', blurb: 'SaaS products, CRM, ERP and integrations' },
];

export const primaryServices: NavLink[] = [
  { name: 'IT Services', path: '/services/it-services', blurb: 'Web and mobile development, custom software, cloud, SEO and digital marketing from one accountable team.' },
  { name: 'Medical Coding', path: '/services/medical-coding', blurb: 'Careful translation of clinical documentation into diagnosis and procedure codes, with quality review.' },
  { name: 'Outsourcing', path: '/services/outsourcing', blurb: 'Customer support, back-office, data and IT work run to your standards, with capacity that scales.' },
  { name: 'Healthcare BPO', path: '/services/healthcare-bpo', blurb: 'Billing, claims, receivables and patient administration for hospitals, clinics and practices.' },
  { name: 'AI & ML Services', path: '/services/ai-ml', blurb: 'Automation, forecasting and assistants built around a real business task and tested on your data.' },
];

export const mainNav = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Industries', path: '/industries' },
];
