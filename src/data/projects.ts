export interface Project {
  id: number;
  title: string;
  category: string;
  /** Screenshot of the live site in public/img/work, without size or extension; empty shows a name card. */
  image: string;
  /** Related photo from public/img, shown when there is no screenshot. */
  photo?: string;
  description: string;
  technologies: string[];
  featured: boolean;
  /** Live site; empty hides the link. */
  url: string;
}

export const categories = [
  "All",
  "E-commerce",
  "Healthcare",
  "Social Impact",
  "Education",
  "Technology",
  "Food & Beverage",
];

export const projects: Project[] = [
  {
    id: 1,
    title: 'Manodhairya Samsthan - NGO Website',
    category: 'Social Impact',
    image: 'manodhairya',
    description:
      'A purpose-driven NGO website developed to communicate social-impact initiatives, support visually impaired individuals, showcase achievements, improve donor engagement, and create a clear digital presence for community programs.',
    technologies: [
      'Responsive Web Design',
      'SEO',
      'Content Architecture',
      'Donation-Focused UX'
    ],
    featured: true,
    url: 'https://www.manodhairyasamsthan.com/'
  },

  {
    id: 2,
    title: 'Shri Radha Raman Store - eCommerce Platform',
    category: 'E-commerce',
    image: 'shri-radha-raman',
    description:
      'A complete eCommerce website for devotional products, spiritual merchandise, puja essentials, and religious items, designed with secure payments, responsive shopping experiences, and streamlined product discovery.',
    technologies: [
      'Shopify',
      'Liquid',
      'JavaScript',
      'CSS',
      'Razorpay'
    ],
    featured: true,
    url: 'https://shop.shriradharaman.com/in'
  },

  {
    id: 4,
    title: 'The Indian Feast - Restaurant Website',
    category: 'Food & Beverage',
    image: 'indian-feast',
    description:
      'A modern restaurant website featuring digital menu presentation, reservation requests, online order enquiries, responsive design, and automated email communication to improve the customer experience.',
    technologies: [
      'React',
      'FormSubmit',
      'Tailwind CSS',
      'Bootstrap',
      'Vercel'
    ],
    featured: true,
    url: 'https://www.theindianfeast.co.uk/'
  },

  {
    id: 5,
    title: 'Scoops and Sips Desserts - Brand Website',
    category: 'Food & Beverage',
    image: 'scoops',
    description:
      'A visually engaging dessert brand website designed to showcase menus, products, offers, and contact information with a responsive interface and modern customer-focused design.',
    technologies: [
      'React',
      'Bootstrap',
      'Framer Motion',
      'Vercel',
      'FormSubmit'
    ],
    featured: true,
    url: 'https://www.scoopsandsipsdesserts.co.uk/'
  },

  {
    id: 6,
    title: 'Campicar - Car Rental Booking Platform',
    category: 'E-commerce',
    image: 'campicar',
    description:
      'A custom car rental platform built for the French market with vehicle discovery, booking workflows, fleet management, online payments, location integration, and a seamless responsive user experience.',
    technologies: [
      'React',
      'Node.js',
      'MongoDB',
      'Stripe',
      'Google Maps API'
    ],
    featured: true,
    url: 'https://campicar.fr'
  },

  {
    id: 0,
    title: 'NexSense - Digital Marketing Agency',
    category: 'Technology',
    image: '',
    photo: 'marketing',
    description:
      'A modern digital marketing agency website designed to showcase performance marketing, lead generation, brand growth, and digital strategy services through a fast, conversion-focused user experience.',
    technologies: [
      'Next.js',
      'Tailwind CSS',
      'Vercel',
      'Framer Motion',
      'Web3Forms'
    ],
    featured: true,
    url: 'https://www.nexsensemarketing.com/'
  },

  {
    id: 3,
    title: 'SvastaCare - Healthcare Consultation Platform',
    category: 'Healthcare',
    image: '',
    photo: 'healthcare',
    description:
      'A responsive healthcare web platform created to simplify doctor consultations, appointment requests, patient communication, and access to healthcare services through a clean and user-friendly digital experience.',
    technologies: [
      'React',
      'Tailwind CSS',
      'Vercel',
      'Web3Forms'
    ],
    featured: true,
    url: 'https://svasthacare.in/'
  },

  {
    id: 7,
    title: 'ArowMall - Multi-Vendor eCommerce Marketplace',
    category: 'E-commerce',
    image: '',
    photo: 'seo',
    description:
      'A scalable multi-vendor eCommerce marketplace supporting vendor management, online payments, inventory tracking, product management, and customer shopping workflows within a unified platform.',
    technologies: [
      'PHP',
      'Laravel',
      'MySQL',
      'PayPal',
      'Bootstrap'
    ],
    featured: true,
    url: 'https://arowmall.com'
  },

  {
    id: 9,
    title: 'SuperMaxTech - Technology Solutions Website',
    category: 'Technology',
    image: '',
    photo: 'it',
    description:
      'A professional technology company website built to present IT services, business solutions, project expertise, client information, and digital capabilities through a modern responsive interface.',
    technologies: [
      'React',
      'Next.js',
      'Tailwind CSS',
      'Framer Motion',
      'Vercel'
    ],
    featured: false,
    url: 'https://supermaxtech.com'
  },

  {
    id: 8,
    title: 'Edulec - Online Education Platform',
    category: 'Education',
    image: '',
    photo: 'services',
    description:
      'An interactive education platform developed for digital learning, course management, student progress tracking, communication, and modern online education experiences.',
    technologies: [
      'Vue.js',
      'Django',
      'PostgreSQL',
      'WebRTC',
      'AWS'
    ],
    featured: false,
    url: ''
  }
];
