import type { Service } from './types';

export const corePages: Service[] = [
  {
    path: '/services/medical-coding',
    name: 'Medical Coding Services',
    title: 'Medical Coding Services & Outsourcing Support | PikFusion',
    description: 'Medical coding services for inpatient, outpatient and professional fee work: ICD-10-CM, ICD-10-PCS, CPT, HCPCS and HCC coding, audits and quality review.',
    h1: 'Medical coding services built on careful documentation',
    lead: 'Coding support for hospitals, clinics and practices that need consistent code assignment, a clear quality process and fewer charts waiting in the queue.',
    image: 'coding', tone: 'pale', layout: 'columns',
    alt: 'Rows of white index cards with tabs and one purple card raised above the rest',
    overview: {
      h: 'Turning the clinical record into accurate codes',
      p: [
        'Medical coding is the translation of diagnoses, procedures, services and supplies recorded in a patient’s chart into standardized codes. Those codes support claims, quality reporting and planning, so an unclear or incomplete code set affects far more than a single invoice.',
        'PikFusion’s medical coding service concentrates on that translation step: reading the documentation, assigning codes according to the applicable guidelines, raising a query when the record is unclear, and reviewing the result. Billing, claims and payer follow-up are handled separately under our healthcare BPO services.',
      ],
    },
    challenges: {
      h: 'Pressures on coding teams',
      items: [
        ['A growing backlog of uncoded charts', 'Additional coding capacity can be assigned to a defined queue, specialty or date range.'],
        ['Documentation that does not support the code', 'Unclear records are returned as structured queries, so the provider can clarify rather than the coder assume.'],
        ['Quality that varies between coders', 'Regular second review and shared guidance help keep decisions consistent.'],
        ['Annual code and guideline updates', 'Reference material and working instructions are reviewed when code sets change.'],
      ],
    },
    capabilities: {
      h: 'Medical coding capabilities',
      items: [
        ['ICD-10-CM coding', 'Diagnosis coding across care settings, to the level of specificity the record supports.'],
        ['ICD-10-PCS coding', 'Procedure coding for hospital inpatient encounters.'],
        ['CPT and HCPCS coding', 'Codes for procedures, services, supplies and equipment, with modifiers where documentation supports them.'],
        ['Inpatient medical coding', 'Full-stay record review, including principal diagnosis selection and secondary conditions.'],
        ['Outpatient medical coding', 'Clinic, emergency, ambulatory surgery and diagnostic encounters.'],
        ['Professional fee coding', 'Coding of physician and other practitioner services, including evaluation and management visits.'],
        ['Medical coding audits', 'Retrospective or pre-bill sampling, with findings explained chart by chart.'],
        ['Coding quality assurance', 'Ongoing second-level review, error categories and feedback to coders.'],
        ['Clinical documentation support', 'Identifying gaps and preparing provider queries that are neutral and non-leading.'],
        ['Risk adjustment and HCC coding', 'Chart review for documented conditions that map to hierarchical condition categories.'],
      ],
    },
    compare: {
      h: 'Medical coding or healthcare BPO?',
      intro: 'The two are closely linked but answer different needs. Coding determines what is recorded. Healthcare BPO manages what happens to the claim and the administration around it.',
      columns: [
        { name: 'Medical coding covers', items: ['Reviewing clinical documentation', 'Assigning diagnosis and procedure codes', 'Provider queries and documentation gaps', 'Coding audits and quality review'] },
        { name: 'Healthcare BPO covers', path: '/services/healthcare-bpo', items: ['Eligibility checks and prior authorization', 'Claim preparation and submission', 'Payment posting, denials and receivables', 'Patient and administrative support'] },
      ],
    },
    benefits: {
      h: 'What organizations look for in coding support',
      items: [
        ['Accuracy you can inspect', 'Audit samples and error categories make quality visible instead of assumed.'],
        ['Better documentation', 'Patterns in queries show where small changes to records would help most.'],
        ['Operational breathing room', 'Extra capacity for backlogs, leave cover or seasonal volume.'],
        ['Support for the revenue cycle', 'Cleaner coding gives the billing team a stronger starting point.'],
      ],
    },
    steps: {
      h: 'How a coding engagement is set up',
      items: [
        ['Review', 'We discuss specialties, volumes, systems, turnaround needs and your current quality measures.'],
        ['Agree controls', 'Access, confidentiality, data handling and any regulatory or contractual duties are settled in writing.'],
        ['Pilot', 'A limited set of charts is coded and reviewed jointly to align on interpretation.'],
        ['Operate and report', 'Work moves to the agreed volume, with quality sampling and regular review meetings.'],
      ],
    },
    uses: {
      h: 'Who this service is for',
      items: [
        ['Hospitals', 'Inpatient and outpatient departments managing volume or coder shortages.'],
        ['Physician practices', 'Single and multi-specialty groups that need dependable professional fee coding.'],
        ['Clinics and ambulatory centers', 'High-turnover encounters that need to be coded promptly.'],
        ['Billing companies', 'Firms that want separate coding capacity behind their billing service.'],
      ],
    },
    why: {
      h: 'Why choose PikFusion for medical coding',
      p: [
        'Coding, healthcare operations and technology sit within the same company. When a recurring coding problem turns out to be a workflow or system issue, we can help address the cause.',
        'We prefer evidence to promises. You will not find a guaranteed accuracy figure on this page. Instead, we agree how quality will be sampled, scored and reported before work starts.',
      ],
    },
    faqs: [
      ['What is medical coding?', 'Medical coding is the process of converting diagnoses, procedures, services and equipment documented in a health record into standardized codes such as ICD-10-CM, ICD-10-PCS, CPT and HCPCS.'],
      ['What is the difference between medical coding and medical billing?', 'Coding assigns the codes that describe a patient’s care. Billing uses those codes to prepare and submit claims, then follows them through to payment. PikFusion offers coding as its own service and billing under healthcare BPO.'],
      ['How is patient information handled?', 'System access, confidentiality terms and applicable regulatory requirements are agreed in a contract before any records are shared. Please never send patient information through our website forms or by ordinary email.'],
      ['Can we start with an audit only?', 'Yes. A coding audit on a sample of charts is a practical first step. It shows where errors or documentation gaps occur and helps you decide whether ongoing support is useful.'],
      ['Can you code directly in our system?', 'That depends on your EHR or coding platform and your access policies. We review this with your team during set-up.'],
    ],
    related: ['/services/healthcare-bpo', '/services/ai-ml', '/services/outsourcing'],
    cta: { h: 'Discuss your coding workload', p: 'Tell us your specialties, approximate volumes and where the pressure is. Please do not include any patient information.', button: 'Request a consultation' },
  },
  {
    path: '/services/outsourcing',
    name: 'Outsourcing Services',
    title: 'Business Process Outsourcing Services (BPO) | PikFusion',
    description: 'Business process outsourcing services: customer support, back-office work, data processing, IT outsourcing, admin support and dedicated teams that scale.',
    h1: 'Outsourcing services that extend your own team',
    lead: 'Customer support, back-office, data and IT work carried out to your standards, with capacity you can raise or lower as demand changes.',
    image: 'outsourcing', tone: 'pale', layout: 'split',
    alt: 'Navy and purple blocks sliding into place beside a grid of white blocks',
    overview: {
      h: 'Give routine work a dependable home',
      p: [
        'Business process outsourcing means assigning a defined process to an external team that takes responsibility for running it. The process may be customer-facing, such as support, or internal, such as data entry, document handling or IT administration.',
        'Good outsourcing starts with a well-described process. We document how the work is done today, agree the service levels that matter, and build the team and reporting around them. You keep control of policy and priorities while the daily workload moves off your desk.',
      ],
    },
    challenges: {
      h: 'Why organizations outsource',
      items: [
        ['Skilled people are tied up in routine tasks', 'Repeatable work moves to a dedicated team, so your specialists can return to specialist work.'],
        ['Demand rises and falls', 'Capacity is planned around your peaks instead of recruiting for them and carrying the cost afterwards.'],
        ['Response times are slipping', 'Queues, hours of cover and escalation rules are defined and tracked.'],
        ['Knowledge leaves when people do', 'Processes are documented and cross-trained, so continuity does not depend on one person.'],
      ],
    },
    capabilities: {
      h: 'Outsourcing capabilities',
      items: [
        ['Business process outsourcing (BPO)', 'End-to-end responsibility for an agreed process, measured against defined service levels.'],
        ['IT outsourcing', 'Development, maintenance, support desk and system administration as a managed service.'],
        ['Back-office operations', 'Order processing, document handling, reconciliations and record maintenance.'],
        ['Customer support outsourcing', 'Email, chat and voice support that follows your tone, policies and escalation paths.'],
        ['Data entry and data processing', 'Capture, cleansing, classification and formatting, with validation checks built in.'],
        ['Administrative support', 'Scheduling, correspondence, research and reporting for busy teams.'],
        ['Dedicated resource outsourcing', 'Named people working full time on your account, as part of your team.'],
        ['Managed operational support', 'A supervised team with reporting, quality checks and continuous improvement.'],
      ],
    },
    benefits: {
      h: 'What outsourcing can improve',
      items: [
        ['Scalability', 'Add or release capacity without a long recruitment cycle.'],
        ['Cost efficiency', 'Pay for the work you need, with fewer fixed overheads.'],
        ['Productivity', 'Your in-house team spends its time where judgment matters.'],
        ['Service quality', 'Agreed measures and regular review keep standards visible.'],
      ],
    },
    steps: {
      h: 'How we transfer a process',
      items: [
        ['Define', 'We document steps, volumes, exceptions, systems and the results you expect.'],
        ['Set up', 'Team, access, training material and service levels are put in place.'],
        ['Run in parallel', 'A supervised transition period lets both sides confirm quality before full hand-over.'],
        ['Review and refine', 'Regular reporting highlights trends, issues and tasks that could be automated.'],
      ],
    },
    uses: {
      h: 'Ways to engage',
      items: [
        ['One process', 'Hand over a single task, such as order entry or first-line support.'],
        ['A dedicated team', 'People assigned to you, following your tools and working practices.'],
        ['Project cover', 'Temporary capacity for a migration, launch or backlog.'],
        ['A managed function', 'Ongoing responsibility for a department-level workload.'],
      ],
    },
    why: {
      h: 'Why choose PikFusion for outsourcing',
      p: [
        'We pair operations with technology. If a task should be automated rather than staffed, we can tell you so and build the automation, because software and AI services are part of the same company.',
        'Healthcare organizations have a dedicated service line, since billing, claims and patient administration call for specific knowledge and stricter handling.',
      ],
    },
    faqs: [
      ['What is business process outsourcing?', 'Business process outsourcing, or BPO, is the practice of contracting an external provider to run a business process such as customer support, data processing or back-office administration to agreed service levels.'],
      ['Which processes are suitable for outsourcing?', 'Processes that are repeatable, can be documented and have a clear measure of quality. Work that defines your strategy or depends on confidential judgment is usually better kept in-house.'],
      ['Will we lose control of the process?', 'You should not. You own the policy, the priorities and the data. We agree reporting, escalation and change procedures before the service begins.'],
      ['Is there a minimum team size or contract length?', 'Terms depend on the process and the level of cover. Share your requirement and we will propose an arrangement to match it.'],
    ],
    related: ['/services/healthcare-bpo', '/services/it-services', '/services/ai-ml'],
    cta: { h: 'Which workload would you hand over first?', p: 'Outline the process, the volume and the hours you need covered. We will propose a way to run it.', button: 'Discuss an outsourcing plan' },
  },
  {
    path: '/services/healthcare-bpo',
    name: 'Healthcare BPO Services',
    title: 'Healthcare BPO & Medical Billing Outsourcing | PikFusion',
    description: 'Healthcare BPO services for providers: revenue cycle management, medical billing, claims, denials, eligibility, prior authorization and patient support.',
    h1: 'Healthcare BPO services for calmer operations',
    lead: 'Billing, claims, receivables and patient administration handled by a focused team, so clinical staff can give their attention to care.',
    image: 'healthcare', tone: 'pale', layout: 'rows',
    alt: 'Interlocking white cross-shaped tiles with one raised purple cross at the center',
    overview: {
      h: 'The administration behind every appointment',
      p: [
        'Healthcare business process outsourcing transfers administrative and financial processes from a provider to an external team. It runs from the first insurance check before a visit to the final balance on an account, together with the calls, forms and records in between.',
        'Each step depends on the one before. A missed eligibility check becomes a denial; an unanswered denial becomes an unpaid balance. We look at the sequence as a whole, then take on the parts where support will make the most difference. The coding step itself is provided through our separate medical coding service.',
      ],
    },
    challenges: {
      h: 'Where the revenue cycle breaks down',
      items: [
        ['Claims are denied for avoidable reasons', 'Denials are grouped by cause, worked to resolution and traced back to the step that needs to change.'],
        ['Coverage problems surface after the visit', 'Eligibility and benefits are checked ahead of appointments, with exceptions flagged early.'],
        ['Older receivables go untouched', 'Accounts are segmented by age and value, so follow-up time goes where it counts.'],
        ['Front-desk staff are stretched', 'Calls, reminders and paperwork are shared with a support team working to your scripts and policies.'],
      ],
    },
    capabilities: {
      h: 'Healthcare BPO capabilities',
      items: [
        ['Revenue cycle management (RCM)', 'Coordination of the financial process from patient registration to final payment.'],
        ['Medical billing', 'Charge entry, claim preparation and submission from completed, coded encounters.'],
        ['Claims processing', 'Claim checks, submission tracking, rejections and corrections.'],
        ['Accounts receivable management', 'Structured payer follow-up, aging reports and account resolution.'],
        ['Denial management', 'Root-cause analysis, corrected claims and appeal preparation.'],
        ['Payment posting', 'Posting of remittances and patient payments, with variances raised for review.'],
        ['Insurance eligibility verification', 'Confirmation of coverage, benefits and patient responsibility before service.'],
        ['Prior authorization support', 'Request preparation, document collection, status tracking and follow-up.'],
        ['Healthcare administrative support', 'Records requests, data entry, referrals and document indexing.'],
        ['Patient support services', 'Scheduling, reminders, billing questions and general enquiries.'],
      ],
    },
    compare: {
      h: 'How this differs from medical coding',
      intro: 'Coding describes the care that was given. Healthcare BPO moves that information through payers, accounts and patients. You can use either service on its own or connect the two.',
      columns: [
        { name: 'Healthcare BPO covers', items: ['Eligibility checks and prior authorization', 'Claim preparation and submission', 'Payment posting, denials and receivables', 'Patient and administrative support'] },
        { name: 'Medical coding covers', path: '/services/medical-coding', items: ['Reviewing clinical documentation', 'Assigning diagnosis and procedure codes', 'Provider queries and documentation gaps', 'Coding audits and quality review'] },
      ],
    },
    benefits: {
      h: 'What providers want from a BPO partner',
      items: [
        ['A view of the whole cycle', 'Reports connect front-end errors to back-end results.'],
        ['Steadier cash flow', 'Timely submission and consistent follow-up reduce avoidable delay.'],
        ['Time for patients', 'Clinical and front-desk teams spend less of the day on payer administration.'],
        ['Flexible capacity', 'Cover for growth, new locations or staff shortages.'],
      ],
    },
    steps: {
      h: 'How we begin',
      items: [
        ['Assess', 'We review your workflow, payer mix, systems, denial reasons and receivables profile.'],
        ['Agree safeguards', 'Access rights, confidentiality, data protection duties and contracts are completed before any data is shared.'],
        ['Transition', 'Processes move across in stages, beginning with the one that needs attention most.'],
        ['Manage and report', 'You receive regular reporting on volumes, outcomes and recommended changes.'],
      ],
    },
    uses: {
      h: 'Organizations we can support',
      items: [
        ['Hospitals and health systems', 'Overflow capacity or ownership of a defined revenue cycle function.'],
        ['Medical practices', 'Billing and follow-up for practices without a large back office.'],
        ['Clinics and diagnostic centers', 'Eligibility, authorization and scheduling for high patient volumes.'],
        ['Healthcare service companies', 'Administrative support behind management groups and billing firms.'],
      ],
    },
    why: {
      h: 'Why choose PikFusion for healthcare BPO',
      p: [
        'Our healthcare operations, medical coding and software services work side by side. That makes it easier to resolve problems that cross the boundary between a person’s task and a system’s limitation.',
        'We describe our safeguards in contracts, not slogans. Any regulatory requirement that applies to you is reviewed and documented before work begins.',
      ],
    },
    faqs: [
      ['What is healthcare BPO?', 'Healthcare BPO is the outsourcing of administrative and financial healthcare processes, such as medical billing, claims, receivables, eligibility checks and patient support, to a specialist external team.'],
      ['What is revenue cycle management?', 'Revenue cycle management is the full financial process behind patient care. It starts with registration and insurance verification, continues through coding, billing and claims, and ends when the account is paid in full.'],
      ['Can we outsource only part of our revenue cycle?', 'Yes. Many organizations start with one function, such as denial management or eligibility verification, and extend the service once it has proved itself.'],
      ['How do you protect patient data?', 'Data handling, access controls and regulatory obligations are reviewed and agreed in writing before any information is exchanged. Our website forms are for business enquiries only and must not be used to send patient details.'],
      ['Do you work inside our practice management system?', 'Where your system and policies allow it, working in your own platform keeps a single record. We confirm access and permissions during the assessment.'],
    ],
    related: ['/services/medical-coding', '/services/outsourcing', '/services/it-services/custom-software-development'],
    cta: { h: 'Take pressure off your billing and front desk', p: 'Describe your organization and the process that needs support. Please leave out any patient information.', button: 'Talk to our healthcare team' },
  },
  {
    path: '/services/ai-ml',
    name: 'AI & ML Services',
    title: 'AI & Machine Learning Development Services | PikFusion',
    description: 'Artificial intelligence services for business: AI consulting, machine learning development, generative AI, AI agents, chatbots and predictive analytics.',
    h1: 'AI and machine learning for practical business problems',
    lead: 'Automation, prediction and assistants designed around a task that matters, tested on your own data and introduced with people in control.',
    image: 'ai', tone: 'dark', layout: 'split',
    alt: 'A field of small navy columns rising into a purple peak',
    overview: {
      h: 'Start with a decision or a task, then choose the model',
      p: [
        'Artificial intelligence services help organizations use software that can interpret language and images, find patterns in data, generate content or carry out multi-step tasks. Machine learning is the part of AI in which a system learns those patterns from examples.',
        'The technology is moving quickly, which makes a disciplined start more valuable. We look for work that is frequent, measurable and slowed by reading, sorting, searching or forecasting. Then we test whether AI does it better than a simpler rule, before you commit to a larger build.',
      ],
    },
    challenges: {
      h: 'What stops AI projects from paying off',
      items: [
        ['A pilot that never reaches daily use', 'We plan integration, ownership and training from the beginning, not after the demonstration.'],
        ['Data scattered across systems', 'We identify the minimum data required and build the pipeline to keep it current.'],
        ['Answers nobody can verify', 'Assistants are connected to approved sources and evaluated against a set of real questions.'],
        ['Concern about privacy and control', 'Access, retention, human review and model choice are agreed at design stage.'],
      ],
    },
    capabilities: {
      h: 'AI and machine learning capabilities',
      items: [
        ['Artificial intelligence consulting', 'Use-case selection, feasibility, data review and a phased roadmap.'],
        ['Machine learning development', 'Models for classification, recommendation, forecasting and anomaly detection.'],
        ['Generative AI solutions', 'Drafting, summarizing and knowledge search grounded in your own content.'],
        ['AI agents and intelligent automation', 'Multi-step workflows that use your systems, with limits, logs and approvals.'],
        ['AI-powered chatbots and virtual assistants', 'Customer and employee assistants that answer, route and hand over to a person.'],
        ['Natural language processing', 'Extraction, classification and search across documents, messages and forms.'],
        ['Predictive analytics', 'Demand, risk and workload forecasts that support planning.'],
        ['Computer vision', 'Image and video analysis for inspection, counting and document capture.'],
        ['Data analytics', 'Reliable data models, dashboards and analysis as a base for AI or in their own right.'],
        ['AI integration and implementation', 'Connecting models to existing applications, with monitoring and cost control.'],
      ],
    },
    benefits: {
      h: 'Where the value comes from',
      items: [
        ['Time returned to people', 'Reading, sorting and first drafts take minutes, leaving judgment to your team.'],
        ['Consistent handling', 'Every request is assessed against the same criteria, around the clock.'],
        ['Earlier signals', 'Forecasts and alerts show change while there is still time to act.'],
        ['Decisions backed by data', 'Teams work from one current view instead of several conflicting reports.'],
      ],
    },
    steps: {
      h: 'A measured route to production',
      items: [
        ['Select', 'We shortlist use cases by value, feasibility and risk, then pick one.'],
        ['Prove', 'A small prototype is tested on your data against an agreed benchmark.'],
        ['Integrate', 'The solution is built into existing tools, with access control and human review.'],
        ['Monitor', 'Quality, usage and running cost are tracked, and the system is updated as needs change.'],
      ],
    },
    uses: {
      h: 'Practical applications',
      items: [
        ['Customer service', 'Answering routine questions and preparing replies for agents to approve.'],
        ['Document-heavy operations', 'Extracting fields from invoices, forms and contracts for checking.'],
        ['Healthcare administration', 'Sorting documents and work queues for staff review, outside clinical decision-making.'],
        ['Sales and planning', 'Lead scoring, demand forecasting and stock planning.'],
      ],
    },
    why: {
      h: 'Why choose PikFusion for AI and ML',
      p: [
        'An AI model is a small part of a working solution. The rest is interfaces, data pipelines, hosting and process change, which are the things our software, cloud and outsourcing services already address.',
        'We will recommend a simple rule, report or form when that is the better answer.',
      ],
    },
    faqs: [
      ['What is the difference between AI and machine learning?', 'Artificial intelligence is the broad field of software that performs tasks normally associated with human reasoning. Machine learning is a subset in which a system learns patterns from data instead of following rules written by hand.'],
      ['Do we need a large amount of data to start?', 'Not always. Generative AI and document search can work with the content you already have. Predictive models need enough reliable history, which we check during a feasibility review.'],
      ['What is an AI agent?', 'An AI agent is software that uses a language model to plan and complete a sequence of steps, such as looking up a record, drafting a response and updating a system. We set boundaries on what it may do and require approval for sensitive actions.'],
      ['Will our data be used to train public models?', 'That depends on the provider and contract chosen. We review those terms with you and can design around services or self-hosted models that do not use your data for training.'],
      ['How much does an AI project cost?', 'Cost depends on the use case, data preparation and integration. A limited proof of concept lets you test value before funding a full implementation.'],
    ],
    related: ['/services/it-services/custom-software-development', '/services/it-services/cloud-devops', '/services/outsourcing'],
    cta: { h: 'Bring us one task worth automating', p: 'Explain what happens today, how often and who does it. We will tell you candidly whether AI is a good fit.', button: 'Discuss an AI use case' },
  },
];
