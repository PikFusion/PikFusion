# PikFusion redesign: handover

## 1. Confirm before going live

Nothing has been deployed. These items need a decision from the business.

**Services.** Every sub-service below is published on its page as something PikFusion offers. Remove any you do not offer from the matching entry in `src/data/`.

| Page | Not mentioned on the old site, so needs confirmation |
| --- | --- |
| Web Development | CMS development, maintenance plans |
| Mobile App Development | Enterprise apps, store submission, ongoing support |
| SEO | Off-page, local and e-commerce SEO |
| Digital Marketing | Search and pay-per-click ads, email marketing, conversion optimization |
| Cloud & DevOps | The whole page |
| Custom Software | ERP development, legacy modernization |
| Medical Coding | The whole page (10 capabilities) |
| Outsourcing | The whole page (8 capabilities) |
| Healthcare BPO | The whole page (10 capabilities) |
| AI & ML | The whole page (10 capabilities) |

The "how we work" steps and FAQ answers are also new. They describe working practices (pilots, written data-handling terms, parallel transition, quality sampling), so please check that they match how you operate.

**Existing claims carried over unchanged.** 50+ clients, 70+ projects, 2+ years, 99% client satisfaction, and "official partner of Krispire".

**Street address.** The live site does not show an address, but the code in this folder did (contact page, footer, privacy policy, terms). I followed the live site and left it out.

**Social links.** Facebook, Twitter and GitHub icons linked to `#`, so they were removed. Send real addresses to restore them.

**Services no longer listed.** UI/UX Design and Brand Strategy & Identity are not in the new structure. UI/UX is covered inside the web and mobile pages. Brand strategy has no page.

**Company description.** The About text and footer still say "web development" or "web development and SEO company", because existing company copy was to be preserved. You may want to widen it to match the new positioning.

**Terms and privacy.** Wording is unchanged. Neither mentions healthcare, outsourcing or AI services, so ask your legal adviser to review both before you sell those services.

**Analytics.** Google Tag Manager (GTM-TZ5WQNCG) and Google Analytics (G-1Y7QHJKXRR) are both loaded, as before. If GA4 is also configured inside GTM, page views are being counted twice. Check in Tag Manager.

## 2. Deploy

The live site was built from newer code than this folder (the address removal), so step 2 brings that in.

```bash
cd ~/PikFusion
git tag before-redesign                 # restore point
git switch -c redesign
git rm --ignore-unmatch src/pages/EcommerceKnowledge.tsx src/pages/RestaurantKnowledge.tsx \
  src/components/Hero.tsx src/components/Services.tsx robots.txt \
  public/sitemap.xml public/ns.jpg public/krishna.jpg public/manodhairya.png
npm install
npm run build && npm run preview        # check at http://localhost:4173
git add -A && git commit -m "Redesign website"

git fetch origin                        # step 2: bring in newer code
git merge -X ours origin/main           # keeps the redesign where both changed

npm run build
git push -u origin redesign             # creates a preview deployment if the repo is linked to Vercel
```

Check the preview address, then merge `redesign` into `main` to publish.

`npm run preview` does not apply the redirects in `vercel.json`. Test those on the preview deployment.

After launch: submit `https://www.pikfusion.com/sitemap.xml` in Search Console, send one test enquiry, and confirm it arrives.

**Roll back:** in Vercel, open Deployments, choose the previous one and select Instant Rollback. In code: `git revert -m 1 <merge commit>`. Before committing: `git restore --source=before-redesign --staged --worktree .`

## 3. URLs and redirects

| Old URL | New behaviour |
| --- | --- |
| `/`, `/about`, `/services`, `/portfolio`, `/contact`, `/privacy-policy`, `/terms-and-conditions` | Unchanged |
| `/knowledge-base/ecommerce` | Permanent redirect to `/services/it-services/web-development` (covers e-commerce stores) |
| `/knowledge-base/restaurant` | Permanent redirect to `/services/it-services/custom-software-development` (covers restaurant operations software) |
| Any address ending in `/` | Permanent redirect to the same address without it |
| Unknown addresses | Real 404 page (previously returned 200 with a blank page) |

The brief listed service URLs with a trailing slash. The existing URLs have none, so the whole site uses that form to protect them. Slashed versions redirect.

The two knowledge-base pages were the only contents of the Business Solutions menu, so they were removed with it. The words "custom business solutions" remain once in the portfolio introduction and once in a client description, as ordinary wording.

## 4. Problems found on the live site, now fixed

- `robots.txt` returned the homepage, because the file sat outside `public/`.
- Unknown pages returned status 200.
- Every page shared one title, one description and no canonical link.
- Page text existed only after JavaScript ran. It is now in the HTML.
- One portfolio photo was 14.9 MB and another 1.7 MB. They are now about 100 KB and 125 KB.
- About, Services, Our Work and Contact had no H1.
- `npm run lint` could not run because its packages were missing.

## 5. Design system

Tokens are in `tailwind.config.js`; shared classes are in `src/index.css`.

- **Colour:** ink `#011638`, navy `#183766` and orchid `#A73AAF`, from the two PikFusion logo files, with white and mist `#EEF1F7`.
- **Type:** Manrope, self-hosted, with fluid sizes `display`, `h1`, `h2`, `h3` and `lead`.
- **Signature shape:** the slanted end of the logo's F, on buttons and images.
- **Imagery:** 13 original 3D renders made for this site from the logo's shapes and colours. No stock licence is needed. Existing portfolio pictures are kept.
- **Motion:** one hero entrance, images settling on scroll, hover states. All switch off under reduced-motion settings.

## 6. Where things are

| To change | Edit |
| --- | --- |
| Service copy, FAQs, capabilities | `src/data/services-it.ts`, `src/data/services-core.ts` |
| Navigation, phone, email, hours, social links | `src/data/site.ts` |
| Portfolio projects | `src/data/projects.ts` |
| Titles, descriptions, structured data | `src/data/seo.ts` |
| Redirects, caching, security headers | `vercel.json` |

**Kept working:** contact form (same Web3Forms inbox and fields), portfolio filters and "Explore All Projects", project links, Krispire link, GTM and GA, phone and email links, privacy and terms, back to top.

**Added to the form:** field-level errors, spam honeypot, sending state, focus on the result, and a request not to send health information. The Web3Forms key is visible in the page by design. Restrict it to your domain in the Web3Forms dashboard if your plan allows.

**Removed package:** `framer-motion`. React, Vite, Tailwind, React Router and lucide-react stay.

## 7. Test results

Run on a production build behind a local server that applies `vercel.json`. Repeat Lighthouse on the preview deployment, because Google's tag scripts were blocked here and will lower the real performance score somewhat.

| Check | Result |
| --- | --- |
| Lighthouse, mobile (6 page types) | Performance 99 to 100, Accessibility 100, SEO 100, Best Practices 100 (Our Work 96, because stock photos were blocked in testing) |
| Lighthouse, desktop (same pages) | Performance 100, others as above |
| Largest Contentful Paint | 0.8 to 2.0 s mobile, 0.2 to 0.5 s desktop |
| Cumulative Layout Shift | 0 |
| Interaction to Next Paint | Needs real visitors. Total Blocking Time was 110 ms or less |
| Horizontal overflow | None on 18 pages and the 404 page at 320, 375, 430, 768, 1024, 1280, 1440, 1920 and 2560 px |
| Automated accessibility (axe, WCAG 2.2 AA) | No violations on any page at 375 and 1440 px |
| Keyboard | Services menu opens, moves and closes with Enter, Tab and Escape |
| Links and assets | All internal links, images and in-page anchors resolve |
| Redirects and 404 | Both redirects, trailing slashes and 404 status correct |
| Metadata | Unique title and description, one H1, parseable JSON-LD on every page |
| Without JavaScript | Main content readable on every page |
| Contact form | Validation, failure and success tested with a simulated reply. No real message was sent |

**Not tested:** Safari, Firefox, physical iPhone or Android devices, screen readers, and Google's Rich Results Test.

**FAQ markup:** FAQPage data is included and valid, but Google stopped showing FAQ rich results in May 2026, so do not expect expanded listings from it.

## 8. Files

**Created**

- `REDESIGN.md`
- `public/apple-touch-icon.png`
- `public/favicon-48.png`
- `public/fonts/OFL.txt`
- `public/fonts/manrope-latin.woff2`
- `public/img/work/manodhairya.webp`
- `public/img/work/nexsense.webp`
- `public/img/work/shri-radha-raman.webp`
- `public/robots.txt`
- `scripts/prerender.mjs`
- `src/components/Breadcrumbs.tsx`
- `src/components/CallToAction.tsx`
- `src/components/HomeHero.tsx`
- `src/components/ServicePage.tsx`
- `src/components/ServicesShowcase.tsx`
- `src/components/ui/Picture.tsx`
- `src/data/head.ts`
- `src/data/projects.ts`
- `src/data/seo.ts`
- `src/data/services-core.ts`
- `src/data/services-it.ts`
- `src/data/services.ts`
- `src/data/site.ts`
- `src/data/types.ts`
- `src/entry-server.tsx`
- `src/pages/NotFound.tsx`
- `src/pages/ServiceDetail.tsx`
- `src/public/mark.webp`
- `public/img/` (52 responsive and social-sharing images)

**Modified**

- `.gitignore`
- `SEO_KEYWORD_MAP.md`
- `eslint.config.js`
- `index.html`
- `package-lock.json`
- `package.json`
- `src/App.tsx`
- `src/components/About.tsx`
- `src/components/Contact.tsx`
- `src/components/Footer.tsx`
- `src/components/Header.tsx`
- `src/components/Layout.tsx`
- `src/components/Portfolio.tsx`
- `src/components/ui/Button.tsx`
- `src/index.css`
- `src/main.tsx`
- `src/pages/About.tsx`
- `src/pages/Contact.tsx`
- `src/pages/Home.tsx`
- `src/pages/Portfolio.tsx`
- `src/pages/PrivacyPolicy.tsx`
- `src/pages/Services.tsx`
- `src/pages/TermsOfService.tsx`
- `src/vite-env.d.ts`
- `tailwind.config.js`
- `vercel.json`

**To delete** (the `git rm` step above does this)

- `public/krishna.jpg`
- `public/manodhairya.png`
- `public/ns.jpg`
- `public/sitemap.xml`
- `robots.txt`
- `src/components/Hero.tsx`
- `src/components/Services.tsx`
- `src/pages/EcommerceKnowledge.tsx`
- `src/pages/RestaurantKnowledge.tsx`
