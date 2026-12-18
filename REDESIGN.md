# PikFusion website: refinement handover

This round follows the second brief ("Complete Professional Website Refinement"). It builds on the folder as it was on your Mac, including your office address, Web3Forms key, new logo and favicon. Nothing is deployed.

## 1. What changed

- **Imagery.** All 3D renders, including the PF letter sculptures, are gone. There are 15 real workplace photographs from Pexels, free for commercial use; see `public/img/CREDITS.md`. Portfolio pictures are unchanged.
- **Hero.** It is a light, two-column layout with the headline "Technology. Expertise. Transformation.", the supplied description, **Explore Our Services** and **Let's Connect**, and one photo. A row of the five services sits beneath it. It no longer fills the whole screen.
- **Colour.** White and off-white backgrounds now dominate. Dark navy is used only for the closing call to action and the footer. Navy comes from the logo; the old purple remains only in focus outlines.
- **Typography.** Manrope is kept, with smaller, controlled heading sizes.
- **Buttons.** There is one height and one radius (6px), in three variants: solid navy, navy outline, and white for the dark band. The slanted shapes are gone.
- **Header.** It is white and sticky, with a light shadow once you scroll. The logo appears without the white box, which is no longer needed on a white header. Services is a simple five-item dropdown that opens on hover, click or keyboard and closes with Escape. Business Solutions stays removed.
- **Homepage order.** Hero with a diagram of PikFusion connected to its service areas, company introduction and figures, the five services as a short list, technologies, where our work is used, how we work, closing call to action, footer. The full enquiry form now lives on the Contact page only.
- **Services.** There are now six service URLs. IT Services is a single page with six sections, each with its own anchor (`#web-development`, `#mobile-app-development`, `#seo-services`, `#digital-marketing`, `#cloud-devops`, `#custom-software-development`). A sticky bar jumps between them and highlights the section in view.
- **Motion.** The hero text slides in briefly (500ms). Sections below the first screen fade up once as they arrive (550ms). Buttons and links use 150–250ms transitions, and the dropdown and mobile menu 200–250ms. Nothing above the fold waits to appear, everything shows without JavaScript, and reduced-motion settings turn it all off.
- **Technologies we build with.** A grid of 15 technology logos, shown in one muted colour that switches to each brand's colour on hover. It appears on the homepage and the IT Services page. Logos come from Simple Icons (simpleicons.org); each is its owner's trademark and is shown only to name a technology, not a partnership.
- **Where our work is used, and industries.** A dotted globe, drawn for this site, with lines from Bengaluru to each client location, a list of the locations, and six industries.
- **No portfolio.** The portfolio page, project cards and client screenshots are removed at your request. `/portfolio` redirects to the home page.
- **Footer.** Logo, company description, the five service links, company links, contact details and address, social links and legal links.

## 2. URLs and redirects

| Old URL | Now |
| --- | --- |
| `/services/it-services/web-development` and the five other IT sub-pages | Permanent redirect to the matching section of `/services/it-services` |
| `/knowledge-base/ecommerce` | `/services/it-services#web-development` |
| `/knowledge-base/restaurant` | `/services/it-services#custom-software-development` |
| Addresses ending in `/` | Redirect to the same address without the slash |

The brief wrote service URLs with a trailing slash. The live site has never used one, so I kept them without it to avoid changing URLs that are already indexed. Slashed versions redirect.

## 3. Please confirm

- **Service claims.** The capabilities, steps and FAQ answers on the Medical Coding, Outsourcing, Healthcare BPO, AI & ML and Cloud sections are new content. Confirm you offer what is described.
- **Technologies.** Next.js, React, Vercel, Shopify, Tailwind CSS, Razorpay, Laravel and Node.js already appear in your portfolio or earlier site copy. Please confirm WordPress, Android, iOS, Flutter, Docker, Python and Anthropic, or edit the list in `src/data/tech.ts`.
- **Client locations.** The map shows Bengaluru, Hyderabad, Dubai, Switzerland, the United Kingdom, France, the United States and Australia. France comes from the Campicar project (campicar.fr) in your portfolio. To remove one, delete it from `src/data/places.ts`. To add one, ask me, because each new marker needs coordinates and a route line calculated for the map.
- **Figures.** 130+ clients, 200+ projects, 4+ years, 10+ countries and 99% satisfaction (130+, 200+, 4+ and 10+ updated at your request). The Krispire partnership line is replaced by "affiliated with Manyacre Realty Private Limited", with no link because Manyacre has no website yet. They count up as they scroll into view, and the page HTML holds the final numbers. Edit them in `src/components/About.tsx`.
- **Photo resolution.** The photos are 1600px wide (800px for IT sections). That is sharp on most screens; see `CREDITS.md` to swap in full-size originals.
- **Analytics.** As before, Google Tag Manager and Google Analytics are both loaded. Check that page views are not counted twice.

## 4. Deploy

Run these in your PikFusion folder. Your Mac was too low on disk space for me to run commands there, so they are for you to run.

```bash
git tag before-refinement                      # restore point
git switch -c refinement
rm -f src/components/Hero.tsx src/components/Services.tsx \
  src/pages/EcommerceKnowledge.tsx src/pages/RestaurantKnowledge.tsx robots.txt public/sitemap.xml \
  public/ns.jpg public/krishna.jpg public/manodhairya.png public/favicon-48.png \
  src/public/mark.webp src/public/mark-white.webp public/img/hero-2400.webp
# Old render sizes that nothing uses any more (the new photos use other widths):
cd public/img && rm -f {cloud,marketing,mobile,seo,software,web}-{1024,1600}.webp og/{cloud,marketing,mobile,seo,software,web}.jpg && cd ../..
npm install
npm run build && npm run preview               # check at http://localhost:4173
git add -A && git commit -m "Refine website design"
git push -u origin refinement                  # Vercel creates a preview deployment
```

Before committing, check that `public/img` contains the files listed in `CREDITS.md`.

After checking the preview, merge `refinement` into `main` to publish. To roll back, use Instant Rollback in Vercel, or run `git revert` on the merge commit.

## 5. Test results

Measured on a production build behind a local server that applies `vercel.json`. Google's tag scripts and the three portfolio photos hosted on Pexels could not load in the test environment, so re-run Lighthouse on the Vercel preview.

| Check | Result |
| --- | --- |
| Lighthouse mobile: home, services, IT Services, Medical Coding, Our Work, Contact | Performance 98–100, Accessibility 100, Best Practices 100 (96 on Our Work: blocked photos), SEO 100 |
| Lighthouse desktop, same pages | Performance 100, other categories as on mobile |
| Largest Contentful Paint | 0.8–2.4 s mobile, 0.3–0.6 s desktop |
| Cumulative Layout Shift | 0 everywhere |
| Interaction to Next Paint | Needs real visitors to measure. Total Blocking Time was 20 ms or less |
| Widths 320, 375, 430, 768, 1024, 1280, 1440, 1920 and 2560 px | No horizontal page scrolling on any page. Only the IT section bar scrolls sideways, by design |
| Accessibility (axe, WCAG 2.2 AA) | No violations at 375 and 1440 px |
| Keyboard | Dropdown opens with Enter, moves with Tab, closes with Escape. Visible focus everywhere |
| Links and redirects | All internal links and assets resolve; old IT URLs land on the right section |
| Console | No errors |
| Without JavaScript | All content readable |
| Contact form | Validation, failure and success tested with a simulated reply. No real message sent |
| Metadata | Unique title and description, one H1, valid JSON-LD on every page |

**Not tested:** Safari, Firefox, real phones, screen readers.

## 6. Where to change things

| To change | Edit |
| --- | --- |
| IT Services sections | `src/data/services-it.ts` (`offerings`) |
| Other service pages | `src/data/services-core.ts` |
| Navigation, contact details, address | `src/data/site.ts` |
| Titles, descriptions, structured data | `src/data/seo.ts` |
| Colours, type sizes, spacing | `tailwind.config.js` |
| Buttons, links, form fields, motion | `src/index.css` |
| Redirects and caching | `vercel.json` |
