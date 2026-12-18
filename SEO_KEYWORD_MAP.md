# SEO keyword map

One primary topic per page, so pages do not compete with each other. Topics were matched to pages by search intent.
Search volume and difficulty still need checking in Google Keyword Planner and Search Console, which require account access.
No geographic keywords are used, because the markets PikFusion serves have not been confirmed.

| URL | Primary topic | Supporting topics | Intent |
| --- | --- | --- | --- |
| `/` | PikFusion (brand) | technology, healthcare and outsourcing services | Navigational |
| `/services` | IT, healthcare and outsourcing services | AI services | Commercial research |
| `/services/it-services` | IT services company | all six IT offerings below, each an H2 section with its own anchor | Commercial |
| `/services/it-services#web-development` | web development services | custom website, e-commerce and CMS development | Section of IT Services |
| `/services/it-services#mobile-app-development` | mobile app development company | Android, iOS, cross-platform apps | Section of IT Services |
| `/services/it-services#seo-services` | SEO services company | technical, local and e-commerce SEO | Section of IT Services |
| `/services/it-services#digital-marketing` | digital marketing services | PPC, lead generation | Section of IT Services |
| `/services/it-services#cloud-devops` | cloud and DevOps services | cloud migration, CI/CD | Section of IT Services |
| `/services/it-services#custom-software-development` | custom software development services | SaaS, CRM, ERP, APIs | Section of IT Services |
| `/services/medical-coding` | medical coding services | medical coding outsourcing, ICD-10, HCC, coding audit | Commercial |
| `/services/healthcare-bpo` | healthcare BPO services | medical billing outsourcing, revenue cycle management services | Commercial |
| `/services/outsourcing` | business process outsourcing services | customer support, back-office, IT outsourcing | Commercial |
| `/services/ai-ml` | artificial intelligence services | machine learning development, AI automation, AI agents | Commercial |
| `/about` | About PikFusion | company values | Navigational |
| `/portfolio` | web development portfolio | e-commerce and healthcare website examples | Commercial research |
| `/contact` | Contact PikFusion | project enquiry | Transactional |

Titles and descriptions live in `src/data/seo.ts` and in each entry of `src/data/services-*.ts`.

The six IT offerings no longer have their own URLs. The page targets all six terms through its H2 sections, so it competes as one strong page instead of six thin ones.
