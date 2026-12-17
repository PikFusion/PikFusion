import type { Service } from './types';

export const itPages: Service[] = [
  {
    path: '/services/it-services',
    name: 'IT Services',
    title: 'IT Services Company for Web, Cloud & Software | PikFusion',
    description: 'PikFusion is an IT services company covering web, mobile, custom software, cloud and DevOps, SEO and digital marketing. Explore all six services.',
    h1: 'IT services that keep your business moving',
    lead: 'Websites, apps, software, cloud and search visibility, delivered by one team that understands how each part affects the others.',
    image: 'it', tone: 'dark', layout: 'split',
    alt: 'Stacked navy, white and purple slabs representing the layers of a technology stack',
    overview: {
      h: 'One technology partner across the whole stack',
      p: [
        'IT services cover the work of designing, building, running and promoting the digital systems a business depends on. At PikFusion that means six connected services: web development, mobile app development, custom software, cloud and DevOps, SEO, and digital marketing.',
        'Most organizations buy these separately and then spend their time coordinating suppliers. A site is launched that search engines cannot read. An app ships without a plan for hosting it. Working with one team removes those gaps, because the people building your platform also know how it will be deployed, found and measured.',
      ],
    },
    challenges: {
      h: 'Where technology usually slows a business down',
      items: [
        ['Too many suppliers, no single owner', 'One team takes responsibility across design, build, hosting and growth, so problems do not bounce between vendors.'],
        ['Ageing systems that resist change', 'We assess what to keep, what to connect and what to replace, then modernize in stages rather than all at once.'],
        ['Digital spend that is hard to justify', 'Each project starts from a business goal and the measure that will show whether it was met.'],
      ],
    },
    capabilities: { h: 'Six services, one delivery team', items: [] },
    benefits: {
      h: 'What changes for your organization',
      items: [
        ['Clear accountability', 'A single point of contact for the full life of a product, from first scope to ongoing support.'],
        ['Less rework', 'Performance, search and deployment are considered at design stage, when they are cheap to get right.'],
        ['Room to grow', 'Start with one service and add others as needs change, without briefing a new company each time.'],
        ['Better decisions', 'Analytics and reporting are planned in from the start, so you can see what is working.'],
      ],
    },
    steps: {
      h: 'How an engagement runs',
      items: [
        ['Understand', 'We review your goals, existing systems and constraints, and agree what success looks like.'],
        ['Plan', 'You receive a defined scope, a recommended approach and a delivery schedule.'],
        ['Build', 'Work is delivered in reviewable stages, with regular demonstrations and feedback.'],
        ['Run and improve', 'After launch we maintain, measure and refine, based on how people use the product.'],
      ],
    },
    uses: {
      h: 'Who we work with',
      items: [
        ['Startups', 'Taking a first product from idea to launch on a foundation that will not need rebuilding.'],
        ['Small and mid-sized businesses', 'Replacing spreadsheets and disconnected tools with systems that fit the way they work.'],
        ['Healthcare organizations', 'Patient-facing sites and internal tools, alongside our healthcare operations services.'],
        ['Retail and hospitality', 'Online stores, ordering, reservations and the search visibility to bring customers in.'],
      ],
    },
    why: {
      h: 'Why choose PikFusion for IT services',
      p: [
        'Our published work spans e-commerce, healthcare, education, non-profit, hospitality and technology clients, across stacks from Shopify and Laravel to React, Node.js and Django.',
        'That range matters. It means we recommend the platform that suits your requirement and your team, rather than the only one we know.',
      ],
    },
    faqs: [
      ['What do your IT services include?', 'PikFusion provides web development, mobile app development, custom software development, cloud and DevOps services, SEO and digital marketing. Each can be engaged on its own or combined into one program of work.'],
      ['Can you work with our existing systems and team?', 'Yes. Many projects begin with an existing website, codebase or internal team. We start with a review so that we build on what works and only replace what is holding you back.'],
      ['How is an IT project priced?', 'Pricing depends on scope, complexity and the technologies involved. After an initial discussion we provide a written proposal covering deliverables, schedule and cost.'],
      ['Do you provide support after launch?', 'Yes. Maintenance and support can be included in a project or arranged as an ongoing service. The exact cover is set out in your agreement.'],
    ],
    related: ['/services/ai-ml', '/services/outsourcing', '/services/healthcare-bpo'],
    cta: { h: 'Tell us what needs to work better', p: 'Describe the system, site or process you want to improve. We will suggest where to begin.', button: 'Talk to our experts' },
  },
  {
    path: '/services/it-services/web-development',
    name: 'Web Development',
    title: 'Web Development Services & Custom Websites | PikFusion',
    description: 'Custom web development services: business websites, enterprise web applications, e-commerce stores and CMS builds that are fast, secure and search-ready.',
    h1: 'Web development services built for performance',
    lead: 'Business websites, web applications and online stores that load quickly, read clearly and are straightforward for your team to run.',
    image: 'web', tone: 'dark', layout: 'rows',
    alt: 'Three layered website page frames in navy, blue and white',
    overview: {
      h: 'A website is a working part of your business',
      p: [
        'Web development is the design, engineering and upkeep of websites and browser-based applications. The result should do a job: explain what you offer, take an order, capture an enquiry, or give your staff a faster way to complete a task.',
        'We build around that job first. Layout, content structure, integrations and technology follow from what visitors need to accomplish and what your team needs to manage afterwards.',
      ],
    },
    challenges: {
      h: 'Problems we are often asked to fix',
      items: [
        ['Pages are slow, especially on phones', 'We reduce page weight, optimize images and scripts, and test against Core Web Vitals on mobile connections.'],
        ['Every small edit needs a developer', 'A content management system set up around your real pages lets your team publish safely on its own.'],
        ['The site looks fine but brings no enquiries', 'We rework page structure, messaging and forms so that visitors can find the next step and take it.'],
        ['Search engines miss important content', 'Clean markup, sensible URLs and server-rendered content make pages readable to search engines from day one.'],
      ],
    },
    capabilities: {
      h: 'Web development capabilities',
      items: [
        ['Custom website development', 'Corporate and marketing websites designed around your message and audience, not adapted from a stock theme.'],
        ['Enterprise web applications', 'Portals, dashboards and booking or workflow tools with user roles, integrations and the structure to grow.'],
        ['E-commerce development', 'Online stores with product and inventory management, payment gateways, shipping rules, order handling and multi-store options.'],
        ['CMS development', 'Content management set up so editors can update pages, articles and media without breaking the design.'],
        ['Responsive website development', 'Layouts that adapt properly from small phones to wide desktop screens, with touch and keyboard use in mind.'],
        ['Website maintenance and optimization', 'Updates, fixes, monitoring and steady speed improvements after the site goes live.'],
      ],
    },
    benefits: {
      h: 'What a well-built site gives you',
      items: [
        ['More completed visits', 'Fast pages and clear journeys mean fewer people leave before they act.'],
        ['Independence', 'Your team controls day-to-day content, with the source code and documentation to match.'],
        ['Lower running cost', 'Simple architecture and fewer plugins leave less to patch, host and repair.'],
        ['A base for search', 'Structure, metadata and performance are in place before any SEO campaign begins.'],
      ],
    },
    steps: {
      h: 'From brief to live site',
      items: [
        ['Discovery and structure', 'We agree goals, audiences, page list and the functions the site must support.'],
        ['Design', 'Key pages are designed with real content so decisions are made on something concrete.'],
        ['Development and testing', 'The site is built, connected to your tools and checked across devices and browsers.'],
        ['Launch and care', 'We handle redirects, analytics and go-live, then support the site as it develops.'],
      ],
    },
    uses: {
      h: 'Typical projects',
      items: [
        ['E-commerce', 'Single-brand stores and multi-vendor marketplaces with online payments and stock control.'],
        ['Healthcare', 'Practice and consultation sites with appointment requests and clear service information.'],
        ['Hospitality', 'Menus, reservation requests and online order enquiries for restaurants and food brands.'],
        ['Education and non-profit', 'Course platforms and cause-led sites that explain impact and encourage participation.'],
      ],
    },
    why: {
      h: 'Why choose PikFusion for web development',
      p: [
        'You can look at the work. Our portfolio links to live sites including a Shopify store for devotional products, a multi-vendor marketplace, a healthcare consultation platform and restaurant websites in the UK.',
        'The same team also provides SEO, hosting and software services, so your website is planned with its whole life in view.',
      ],
    },
    faqs: [
      ['How long does it take to build a website?', 'It depends on page count, content readiness and integrations. A focused business website takes far less time than a custom application. We give a schedule with the proposal once scope is agreed.'],
      ['Which technologies do you use?', 'Our published projects use React, Next.js, Vue.js, Node.js, Laravel, Django and Shopify, among others. We choose based on your requirements, budget and who will maintain the site.'],
      ['Can you redesign our site without losing search rankings?', 'We protect existing value by keeping URLs where possible, adding permanent redirects where they change, and carrying over important content and metadata. No agency can guarantee rankings, but careful migration reduces the risk.'],
      ['Do you build e-commerce websites?', 'Yes. We build stores with product catalogs, payment gateway integration, shipping and tax configuration, customer accounts and order management, on hosted platforms or custom code.'],
    ],
    related: ['/services/it-services/seo-services', '/services/it-services/custom-software-development', '/services/it-services/mobile-app-development'],
    cta: { h: 'Planning a new website or a rebuild?', p: 'Share your current site and what you want it to do better. We will come back with a suggested scope.', button: 'Discuss your website' },
  },
  {
    path: '/services/it-services/mobile-app-development',
    name: 'Mobile App Development',
    title: 'Mobile App Development Company: iOS & Android | PikFusion',
    description: 'A mobile app development company for Android, iOS and cross-platform apps. Enterprise mobility, launch support and maintenance.',
    h1: 'Mobile apps people keep using',
    lead: 'Android, iOS and cross-platform applications designed around short, real moments of use, for customers or for staff in the field.',
    image: 'mobile', tone: 'pale', layout: 'columns',
    alt: 'A row of five upright phone shapes, the middle one outlined in purple',
    overview: {
      h: 'Start with the moment, not the feature list',
      p: [
        'Mobile app development covers the design, engineering, release and upkeep of software for phones and tablets. An app earns its place on someone’s device by doing one thing faster or better than a website can: ordering again, checking a status, capturing a photo on site, working without a signal.',
        'We help you identify that moment, decide whether native or cross-platform development suits it, and build a first release small enough to learn from.',
      ],
    },
    challenges: {
      h: 'Questions worth settling early',
      items: [
        ['Native or cross-platform?', 'We weigh device features, performance needs, budget and your future team, then recommend one route with the reasons.'],
        ['The scope keeps growing', 'We separate what the first release must prove from what can follow, and plan the roadmap around that.'],
        ['The app must talk to existing systems', 'Interfaces to your CRM, ERP or order system are designed up front rather than added at the end.'],
      ],
    },
    capabilities: {
      h: 'Mobile app development capabilities',
      items: [
        ['Android application development', 'Apps built for the wide range of Android devices, screen sizes and versions your users carry.'],
        ['iOS application development', 'iPhone and iPad apps that follow Apple’s interface conventions and review requirements.'],
        ['Cross-platform application development', 'A shared codebase for both platforms where it saves time without compromising the experience.'],
        ['Enterprise mobile applications', 'Internal apps for field teams, approvals, inspections and reporting, with controlled access.'],
        ['Application maintenance and support', 'Operating system updates, fixes, store submissions and new features after release.'],
      ],
    },
    benefits: {
      h: 'Why businesses invest in an app',
      items: [
        ['Repeat use', 'Saved details, notifications and quick actions shorten the path for returning customers.'],
        ['Work done on the spot', 'Field and floor staff record information once, where it happens.'],
        ['Offline capability', 'Key tasks can continue when connections are poor and sync later.'],
        ['Direct feedback', 'In-app analytics show which features matter and which can go.'],
      ],
    },
    steps: {
      h: 'How we take an app to release',
      items: [
        ['Define the core use', 'We agree who the app is for, the task it must improve and the platforms to support.'],
        ['Prototype', 'A clickable prototype lets you test the main flows with real users.'],
        ['Engineer and test', 'Development runs in short cycles with builds you can install and try.'],
        ['Release and support', 'We prepare store listings, manage submission and plan the next version.'],
      ],
    },
    uses: {
      h: 'Where mobile apps fit best',
      items: [
        ['Commerce and loyalty', 'Reordering, offers, order tracking and customer accounts.'],
        ['Appointments and services', 'Booking, reminders and status updates for service businesses.'],
        ['Field operations', 'Inspections, deliveries and job records captured on site.'],
        ['Learning', 'Course access, progress and communication for education providers.'],
      ],
    },
    why: {
      h: 'Why choose PikFusion for mobile apps',
      p: [
        'An app is rarely a stand-alone product. It needs an API, an admin interface, hosting and a way to be found. We provide all of those services, so the pieces are designed together.',
        'We will also tell you when a responsive website would serve you better, and save you the cost of an app you do not need.',
      ],
    },
    faqs: [
      ['Should we build a native or a cross-platform app?', 'Cross-platform development suits most business apps because one codebase serves Android and iOS. Native development is worth the extra cost when you need heavy graphics, deep device integration or the highest performance.'],
      ['Can you publish the app to the App Store and Google Play?', 'Yes. We prepare builds, store listings and submissions. We recommend that the developer accounts are registered in your company’s name so you retain ownership.'],
      ['Can you take over an app someone else built?', 'In most cases. We begin with a code and dependency review, then advise whether to continue, refactor or rebuild.'],
      ['What does an app need after launch?', 'Expect updates for new operating system versions, security patches, bug fixes and changes based on user feedback. We can cover these under a maintenance arrangement.'],
    ],
    related: ['/services/it-services/custom-software-development', '/services/it-services/cloud-devops', '/services/it-services/web-development'],
    cta: { h: 'Have an app idea to test?', p: 'Tell us who it is for and what it should help them do. We will help you shape a sensible first release.', button: 'Discuss your app' },
  },
  {
    path: '/services/it-services/seo-services',
    name: 'SEO Services',
    title: 'SEO Services Company: Technical & Local SEO | PikFusion',
    description: 'SEO services covering technical, on-page, off-page, local and e-commerce SEO, with audits, keyword research and plain-language performance reporting.',
    h1: 'SEO services grounded in how search works',
    lead: 'Technical fixes, useful content and honest reporting that help the right customers find you, without shortcuts that put your site at risk.',
    image: 'seo', tone: 'dark', layout: 'rows',
    alt: 'Nine ascending columns, the tallest in purple',
    overview: {
      h: 'Make your site easy to find, read and trust',
      p: [
        'Search engine optimization improves how well a website can be crawled, understood and recommended by search engines, including the AI-generated answers that now appear in results. It combines technical quality, content that answers real questions, and evidence that others consider you a credible source.',
        'SEO is gradual, and no provider controls rankings. What we can control is the quality and order of the work, so we begin with the issues that block visibility and build outward from there.',
      ],
    },
    challenges: {
      h: 'What an SEO audit commonly uncovers',
      items: [
        ['Important pages are not indexed', 'We trace crawling, rendering, canonical and sitemap issues and fix them at source.'],
        ['Several pages compete for one term', 'We map each topic to one strong page and consolidate the rest.'],
        ['Traffic arrives but does not convert', 'We re-align pages with what searchers intend to do, not only the words they type.'],
        ['Reports show activity, not results', 'Reporting focuses on qualified visits, enquiries and the pages that drive them.'],
      ],
    },
    capabilities: {
      h: 'SEO capabilities',
      items: [
        ['Technical SEO', 'Crawlability, indexing, site speed, structured data, redirects and mobile rendering.'],
        ['On-page SEO', 'Titles, headings, internal links and page content matched to a clear search intent.'],
        ['Off-page SEO', 'Earning relevant mentions and links through useful content and genuine outreach, never bought link schemes.'],
        ['Local SEO', 'Business profile management, location pages and consistent listings for the areas you actually serve.'],
        ['E-commerce SEO', 'Category and product page structure, filtered navigation, product data and stock-change handling.'],
        ['Keyword research and content optimization', 'Research into what customers ask, followed by new or improved pages that answer it.'],
        ['SEO audits and performance reporting', 'A prioritized audit to begin, then regular reports in language your whole team can use.'],
      ],
    },
    benefits: {
      h: 'What sustained SEO work delivers',
      items: [
        ['Demand you do not rent', 'Visits from organic search do not stop when an advertising budget is paused.'],
        ['Better-informed enquiries', 'Pages that answer questions properly bring people who already understand your offer.'],
        ['A healthier website', 'Technical improvements benefit every visitor, whichever channel they come from.'],
        ['Market insight', 'Search data reveals what customers want and the words they use for it.'],
      ],
    },
    steps: {
      h: 'How the work is sequenced',
      items: [
        ['Audit', 'We review technical health, content, competitors and current search performance.'],
        ['Prioritize', 'Findings are ranked by likely effect and effort, so you know what comes first and why.'],
        ['Improve', 'We implement technical fixes, on-page changes and content, or brief your own team to do so.'],
        ['Measure', 'Results are reviewed against the starting point and the plan is adjusted.'],
      ],
    },
    uses: {
      h: 'Who benefits most',
      items: [
        ['Service businesses', 'Firms whose customers compare options online before making contact.'],
        ['Local providers', 'Clinics, restaurants and trades that depend on nearby searches.'],
        ['Online retailers', 'Stores with large catalogs that need structured, crawlable categories.'],
        ['Companies after a redesign', 'Sites that lost traffic following a migration and need a recovery plan.'],
      ],
    },
    why: {
      h: 'Why choose PikFusion for SEO',
      p: [
        'We also build websites, so technical recommendations do not end up as a list nobody implements. The team that identifies a rendering or speed issue can correct it.',
        'We will not promise a ranking position. Our terms of service say so, and you should be cautious of any SEO company that claims otherwise.',
      ],
    },
    faqs: [
      ['How long does SEO take to show results?', 'Technical corrections can take effect within weeks of being crawled. Competitive content usually takes several months to establish itself. Timing depends on your market, your site’s history and how quickly changes are made.'],
      ['Can you guarantee a first-page ranking?', 'No. Rankings depend on search engines, competitors and user behavior that no agency controls. We commit to the quality of the work and to transparent reporting.'],
      ['What is the difference between SEO and paid search?', 'SEO improves unpaid visibility and builds over time. Paid search buys placement immediately for as long as you fund it. Many businesses use both, with paid data informing the SEO plan.'],
      ['Does SEO help with AI search results?', 'The same foundations apply: crawlable pages, clear definitions, direct answers and consistent company information. There is no separate trick that replaces useful content.'],
    ],
    related: ['/services/it-services/digital-marketing', '/services/it-services/web-development', '/services/ai-ml'],
    cta: { h: 'Find out what is holding your site back', p: 'Send us your website address and the customers you want to reach. We will discuss where an audit should focus.', button: 'Request an SEO consultation' },
  },
  {
    path: '/services/it-services/digital-marketing',
    name: 'Digital Marketing',
    title: 'Digital Marketing Services for Lead Growth | PikFusion',
    description: 'Digital marketing services across search, social, PPC, content and email, with lead generation and conversion optimization tied to your sales goals.',
    h1: 'Digital marketing that answers to your sales goals',
    lead: 'Search, social, content and email planned as one program, with every campaign tied to enquiries, orders or another result you can count.',
    image: 'marketing', tone: 'pale', layout: 'columns',
    alt: 'Concentric white, navy and purple arcs radiating from a central purple cylinder',
    overview: {
      h: 'Fewer channels, better connected',
      p: [
        'Digital marketing is the use of online channels to reach, inform and convert customers. The difficulty is rarely a lack of channels. It is deciding which ones deserve your budget and making them support each other.',
        'We start from the customer you want and the action you need them to take. From there we choose a small set of channels, agree how results will be measured, and expand only when the numbers support it.',
      ],
    },
    challenges: {
      h: 'Signs your marketing needs a reset',
      items: [
        ['Leads arrive, but few are suitable', 'We tighten targeting, messaging and forms so that enquiries match the customers you can serve well.'],
        ['Ad costs climb while results stay flat', 'We review account structure, search terms and landing pages before recommending more spend.'],
        ['Content goes out without a purpose', 'Each piece is assigned a stage of the buying decision and a next step.'],
      ],
    },
    capabilities: {
      h: 'Digital marketing capabilities',
      items: [
        ['Search engine marketing', 'Paid and organic search planned together so they cover demand without duplicating cost.'],
        ['Social media marketing', 'Content planning, publishing and community activity on the networks your customers use.'],
        ['Pay-per-click advertising', 'Campaign set-up, bidding, ad testing and ongoing management on search and social platforms.'],
        ['Content marketing', 'Articles, guides, case material and landing pages that explain your offer and build confidence.'],
        ['Email marketing', 'Permission-based newsletters, onboarding sequences and follow-ups that respect the reader.'],
        ['Lead generation', 'Offers, landing pages and forms joined to your CRM so that enquiries are followed up.'],
        ['Conversion rate optimization', 'Structured testing of pages and journeys to get more from the visitors you already have.'],
      ],
    },
    benefits: {
      h: 'What a joined-up program gives you',
      items: [
        ['A clear view of cost', 'You can see what each channel costs to produce an enquiry and shift budget accordingly.'],
        ['Consistent messaging', 'Customers hear the same story in an ad, on your site and in an email.'],
        ['Faster learning', 'Findings from one channel improve the others, week by week.'],
        ['Shared priorities', 'Sales and marketing agree what counts as a good lead before campaigns begin.'],
      ],
    },
    steps: {
      h: 'How campaigns are run',
      items: [
        ['Set the goal', 'We define target customers, the action that matters and the baseline to beat.'],
        ['Prepare', 'Tracking, landing pages and creative are made ready before any budget is spent.'],
        ['Launch small', 'Initial campaigns test audiences and messages at controlled cost.'],
        ['Scale what works', 'Budget moves toward proven combinations, with regular reviews.'],
      ],
    },
    uses: {
      h: 'Common objectives',
      items: [
        ['Entering a new market', 'Testing demand and messaging before committing to a full launch.'],
        ['Filling a sales pipeline', 'Steady enquiries for service firms and B2B companies.'],
        ['Growing an online store', 'Product advertising, abandoned-basket emails and repeat purchase campaigns.'],
        ['Raising awareness', 'Building recognition for new brands, programs and causes.'],
      ],
    },
    why: {
      h: 'Why choose PikFusion for digital marketing',
      p: [
        'Campaigns fail on slow pages and broken tracking as often as on poor creative. Because we also develop websites and software, we can correct the page, the form or the CRM connection behind the campaign.',
        'Advertising accounts and data should belong to you. We work inside accounts you own wherever the platform allows it.',
      ],
    },
    faqs: [
      ['Which digital marketing channels should we use?', 'It depends on how your customers buy. Search suits people already looking for a solution. Social and content suit products people need to discover. We normally recommend starting with one or two channels and proving them first.'],
      ['How much should we spend on advertising?', 'We work backwards from what a new customer is worth to you and the cost per enquiry in your market. Media spend is separate from our fees, and you approve it in advance.'],
      ['How do you measure success?', 'We agree one primary measure, such as qualified enquiries or orders, plus a few supporting ones. Reports explain what changed, why, and what we plan to do next.'],
      ['Can you work alongside our in-house marketing team?', 'Yes. We can run the full program or cover specific skills such as paid search, landing pages or analytics.'],
    ],
    related: ['/services/it-services/seo-services', '/services/it-services/web-development', '/services/outsourcing'],
    cta: { h: 'What should your marketing achieve next?', p: 'Share your target customers and current channels. We will talk through where effort is likely to pay off first.', button: 'Plan a campaign with us' },
  },
  {
    path: '/services/it-services/cloud-devops',
    name: 'Cloud & DevOps Services',
    title: 'Cloud & DevOps Services: Migration, CI/CD | PikFusion',
    description: 'Cloud and DevOps services: consulting, migration, infrastructure management, CI/CD pipelines, automation and monitoring for dependable releases.',
    h1: 'Cloud and DevOps services for steady, safe releases',
    lead: 'Infrastructure you can reproduce, deployments you can repeat and monitoring that tells you about a problem before your customers do.',
    image: 'cloud', tone: 'dark', layout: 'split',
    alt: 'Parallel blue, white and purple tubes forming a continuous figure-eight loop',
    overview: {
      h: 'Close the gap between writing software and running it',
      p: [
        'Cloud services move computing, storage and networking onto infrastructure you can scale on demand. DevOps is the working practice around it: automating how software is built, tested, released and observed so that change becomes routine.',
        'The two belong together. Moving servers to the cloud without changing how releases happen often adds cost and keeps the same risks. We address the platform and the process as one piece of work.',
      ],
    },
    challenges: {
      h: 'Situations we help resolve',
      items: [
        ['Releases are manual and stressful', 'Automated pipelines build, test and deploy each change the same way, with a path to roll back.'],
        ['The cloud bill keeps rising', 'We review sizing, storage and idle resources, then set budgets and alerts.'],
        ['Only one person knows the servers', 'Infrastructure is defined in code and documented, so knowledge belongs to the team.'],
        ['Outages are reported by customers', 'Monitoring and alerting cover the services and journeys that matter most.'],
      ],
    },
    capabilities: {
      h: 'Cloud and DevOps capabilities',
      items: [
        ['Cloud consulting', 'An assessment of workloads, risks and costs, with a recommended platform and architecture.'],
        ['Cloud migration', 'Planned moves from on-premises or existing hosting, staged to limit disruption.'],
        ['Cloud infrastructure management', 'Ongoing care of environments, access, backups, patching and capacity.'],
        ['CI/CD implementation', 'Continuous integration and delivery pipelines suited to your codebase and approval needs.'],
        ['Infrastructure automation', 'Environments described as code, so they can be reviewed, repeated and restored.'],
        ['Application deployment and monitoring', 'Container or server deployments with logs, metrics and alerts in one place.'],
      ],
    },
    benefits: {
      h: 'What improves',
      items: [
        ['Shorter release cycles', 'Small changes ship when they are ready, not when a release window opens.'],
        ['Easier recovery', 'Versioned infrastructure and tested backups make it quicker to return to a known state.'],
        ['Visible costs', 'Spending is tagged and tracked by product or environment.'],
        ['Consistent environments', 'Development, test and production match, which removes a whole class of defects.'],
      ],
    },
    steps: {
      h: 'Our approach to cloud work',
      items: [
        ['Assess', 'We map applications, dependencies, data and current release steps.'],
        ['Design', 'You get a target architecture, security model, cost estimate and migration order.'],
        ['Migrate and automate', 'Workloads move in stages while pipelines and infrastructure code are built around them.'],
        ['Operate', 'We monitor, tune and hand over, or continue to manage the platform for you.'],
      ],
    },
    uses: {
      h: 'When to consider it',
      items: [
        ['Outgrown hosting', 'A website or application that struggles at busy times.'],
        ['SaaS products', 'Teams that need frequent releases and separated customer environments.'],
        ['Data-center exit', 'Ageing hardware approaching renewal or end of support.'],
        ['AI workloads', 'Machine learning projects that need elastic compute and managed data pipelines.'],
      ],
    },
    why: {
      h: 'Why choose PikFusion for cloud and DevOps',
      p: [
        'We write application code as well as run it. That makes it easier to solve a deployment problem in the right place, whether that is the pipeline, the configuration or the software itself.',
        'Our recommendations are proportionate. A small product does not need an enterprise container platform, and we will say so.',
      ],
    },
    faqs: [
      ['What is the difference between cloud and DevOps services?', 'Cloud services concern where your software runs and how that infrastructure is managed. DevOps services concern how changes travel from a developer to production. Most organizations benefit from improving both together.'],
      ['Will migration cause downtime?', 'Many migrations can be completed with little or no interruption by running old and new environments in parallel. Where a short outage is unavoidable, we plan it with you for a quiet period.'],
      ['Which cloud provider should we choose?', 'The right choice depends on your existing licenses, skills, data location requirements and workload. We compare options against those factors rather than favoring one vendor by default.'],
      ['Can you improve our pipeline without moving to a new cloud?', 'Yes. CI/CD, infrastructure automation and monitoring can be introduced on your current hosting.'],
    ],
    related: ['/services/it-services/custom-software-development', '/services/ai-ml', '/services/it-services/web-development'],
    cta: { h: 'Make your next release uneventful', p: 'Tell us how you host and deploy today. We will point out the changes likely to help most.', button: 'Discuss your infrastructure' },
  },
  {
    path: '/services/it-services/custom-software-development',
    name: 'Custom Software Development',
    title: 'Custom Software Development Services | PikFusion',
    description: 'Custom software development services: SaaS products, CRM and ERP systems, process automation, API integration and modernization of older software.',
    h1: 'Custom software shaped to the way you work',
    lead: 'SaaS products, CRM and ERP systems, automation and integrations for organizations whose process does not fit an off-the-shelf tool.',
    image: 'software', tone: 'pale', layout: 'rows',
    alt: 'A cube of white and navy blocks with three purple blocks being fitted into one corner',
    overview: {
      h: 'Build the part that makes you different',
      p: [
        'Custom software development is the design and engineering of applications for one organization’s specific needs. It makes sense when the process itself is an advantage, when licensed tools force awkward workarounds, or when you intend to sell the software as a product.',
        'It does not make sense for everything. We often recommend standard tools for standard tasks, then concentrate custom work on the process that sets you apart and the connections between systems.',
      ],
    },
    challenges: {
      h: 'When off-the-shelf stops fitting',
      items: [
        ['Staff copy data between systems', 'Integrations pass information automatically, with validation and a record of what moved.'],
        ['A spreadsheet runs a critical process', 'We turn it into an application with roles, history and controls, keeping the logic your team trusts.'],
        ['License costs rise with every user', 'A system you own can cost less over its life once user numbers grow.'],
        ['Old software nobody dares to touch', 'We document, stabilize and modernize in steps, so the business keeps running.'],
      ],
    },
    capabilities: {
      h: 'Custom software capabilities',
      items: [
        ['Enterprise software development', 'Multi-user business systems with permissions, reporting and audit history.'],
        ['SaaS product development', 'Subscription products from first release onward, including tenancy, billing and onboarding.'],
        ['Business process automation', 'Approvals, documents, notifications and hand-offs that run without manual chasing.'],
        ['API development and integration', 'Well-documented interfaces that connect your applications, partners and data sources.'],
        ['Custom CRM and ERP development', 'Sales, service, inventory and finance workflows built to match your terms and stages.'],
        ['Software maintenance and modernization', 'Support, upgrades and gradual replacement of legacy code and dependencies.'],
      ],
    },
    benefits: {
      h: 'What you gain from owning the software',
      items: [
        ['Process fit', 'Screens and steps follow how your team works, so adoption is easier.'],
        ['Control of the roadmap', 'You decide what is built next and when.'],
        ['Connected data', 'Information is entered once and available wherever it is needed.'],
        ['An asset of your own', 'Ownership terms are agreed in writing before development starts.'],
      ],
    },
    steps: {
      h: 'How we develop software',
      items: [
        ['Map the process', 'We work through the real steps, exceptions and data with the people who do the job.'],
        ['Design and estimate', 'You review workflows, interface designs, architecture and a phased estimate.'],
        ['Deliver in increments', 'Usable parts are released early so feedback shapes what follows.'],
        ['Support and extend', 'We maintain the system and add to it as your operation changes.'],
      ],
    },
    uses: {
      h: 'Examples of what we can build',
      items: [
        ['Restaurant and multi-location operations', 'Online ordering, table reservations, digital menus, kitchen workflow and branch management.'],
        ['Bookings and fleet', 'Availability, reservations, payments and location tracking for rental businesses.'],
        ['Healthcare administration', 'Scheduling, document and task workflows that complement our healthcare BPO services.'],
        ['Sales and service teams', 'A CRM that reflects your pipeline, with quotes, follow-ups and reporting.'],
      ],
    },
    why: {
      h: 'Why choose PikFusion for custom software',
      p: [
        'Our published projects include a car rental booking platform with fleet management and payments, a multi-vendor marketplace and an online education platform with live communication.',
        'We design with day-to-day operation in mind: the exceptions, hand-overs and busy periods that decide whether a system is actually used.',
      ],
    },
    faqs: [
      ['Is custom software worth it compared with a ready-made product?', 'If a ready-made product covers most of your needs without workarounds, use it. Custom software is worthwhile when the process is distinctive, integration is the main problem, or you plan to commercialize the product.'],
      ['Who owns the source code?', 'Ownership of deliverables is set out in your proposal or contract before work begins. Third-party and open-source components remain under their own licenses.'],
      ['Can you integrate with the systems we already use?', 'Usually, yes. If a system offers an API, database access or file exchange, we can normally connect it. We confirm this during discovery.'],
      ['How do you keep a custom project under control?', 'By delivering in small increments against a prioritized list. You see working software regularly and can change priorities before the next stage begins.'],
    ],
    related: ['/services/it-services/cloud-devops', '/services/ai-ml', '/services/it-services/mobile-app-development'],
    cta: { h: 'Which process would you fix first?', p: 'Describe the task that takes too long or depends on one spreadsheet. We will discuss what software could change.', button: 'Discuss your software project' },
  },
];
