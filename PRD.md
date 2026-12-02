# Matchalicious — Landing Page PRD v1.0

## 0. Document Control
| Item | Detail |
|---|---|
| Project | Matchalicious one-page landing page |
| Team | TBC (group name not given) |
| Date | 2 December 2026 |
| Version | 1.0 (workshop prototype) |
| Website language | English only |
| Built by | AI coding agent (Google Antigravity; backup: Google AI Studio), reviewed by the team |
| Status | Draft for build |

## 1. Summary and Goal
- **What it is:** A one-page landing page for Matchalicious, a ready-to-drink matcha brand for university students.
- **Single conversion goal:** Visitor taps the WhatsApp button to place an order or enquire.
- **Success looks like:** the page opens live on a public free-hosting link, works on phone and laptop, and the main button works.

## 2. Customer and Positioning
- **Target customer:** University students aged 18–25 who like sweet, trendy and refreshing drinks at affordable prices.
- **Their problem:** Students need delicious, refreshing drinks to keep them company while studying, but most drink choices are too expensive or too sweet.
- **Positioning sentence:** For university students who want a refreshing study-time drink without overspending, Matchalicious is a ready-to-drink matcha that offers a delicious, unique flavour at a student-friendly price, unlike expensive or overly sweet drinks.

## 3. Scope (MoSCoW)
| Priority | Items |
|---|---|
| Must-Have | Hero with WhatsApp button · Problem and Solution · Benefits (3) · Offer and Price ("From RM16.90") · Trust section (How to order in 3 steps + team story) · Final call-to-action · Footer with contact |
| Should-Have | FAQ (expand and collapse) |
| Could-Have | Photo gallery · Map link |
| Won't-Have (this version) | Login, payment or checkout, database, back-end, user accounts, admin panel, chatbot with API key, multi-page site, language switch. Fake testimonials, fake ratings and invented sales numbers are also banned. |

## 4. Page Structure and Draft Copy
Build the sections in this order. All text below is DRAFT COPY for the team to review.

### 4.1 Hero
- Headline: "Matcha that's fresh, fun and made for your study budget."
- Sub-headline: "Delicious, refreshing matcha drinks for students. From RM16.90."
- Main button: label "Order on WhatsApp" → opens `https://wa.me/60129474356?text=Hi%20Matchalicious!%20I%20would%20like%20to%20order.` in a new tab
- Image: labelled placeholder (matcha drink), file `assets/hero-placeholder.jpg`, or a free-licence image the team has checked

### 4.2 Problem and Solution
- Studying is easier with a good drink, but many options cost too much or taste too sweet.
- Matchalicious gives you a delicious, refreshing matcha that fits a student budget.

### 4.3 Benefits
1. A delicious and unique matcha flavour you won't find everywhere.
2. A refreshing drink for study sessions or relaxing breaks.
3. A price that suits a student budget.

### 4.4 Offer and Price
- Display: "From RM16.90 per drink."
- Short line under the price: "Message us on WhatsApp for the menu and to order."
- Do not list flavours, sizes or other prices until the team confirms them (TBC).

### 4.5 Proof / Trust
NO fake testimonials, ratings, awards or numbers. Use these honest trust builders only:
- **How to order (3 steps):** 1. Tap "Order on WhatsApp". 2. Tell us your drink. 3. We confirm your order. Details such as delivery or pickup are TBC.
- **Team story (DRAFT COPY):** "We're students who love matcha. We made Matchalicious to give fellow students a tasty, refreshing drink that doesn't cost too much." The team should edit this to be true.
- **Reviews slot:** optional small line, "Customer reviews coming soon". Replace it with real, permitted feedback later.

### 4.6 FAQ (Should-Have)
- Q: How do I order? A: Tap the WhatsApp button and send us your order.
- Q: How much is a drink? A: Prices start from RM16.90.
- Q: Where are you / do you deliver? A: TBC (the team must confirm before the page goes live).
- Q: What payment methods do you accept? A: TBC (the team must confirm before the page goes live).

### 4.7 Final Call-to-Action
- Line: "Ready for a refreshing matcha break? Order now on WhatsApp."
- Button: "Order on WhatsApp", same action as the hero button

### 4.8 Footer
- Matchalicious · WhatsApp: `60129474356` (public) · `© 2026 Matchalicious`
- No personal data is collected, so no data notice is needed.

## 5. Design Specification
- **Style:** Warm and friendly, with earth tones. This is a suggested palette; the team may change it.
- **Colours:** primary `#6B8E4E` (matcha green), accent `#A9743F` (warm brown), background `#FAF6EC` (cream), text `#3B2F26` (dark brown). Text must stay easy to read against the background.
- **Fonts:** max 2 fonts. Heading: a rounded or friendly Google Font (e.g. Poppins). Body: system font stack.
- **Layout:** mobile-first, one column on phone, centred content on laptop, generous spacing, buttons at least 44 px tall
- **Images:** labelled placeholders or free-licence images the team has checked. Each image has `alt` text and is compressed (target under 300 KB). No photos or logos from other brands or Google image search.
- **Logo:** text logo "Matchalicious" (no image logo yet)

## 6. Tech Stack and Constraints (fixed)
- Static site: `index.html`, `style.css`, `script.js`, folder `assets/`
- Plain HTML5, CSS3 and JavaScript only. **No framework, no build step, no npm install required.**
- No back-end, no database, no API keys, no secrets anywhere in the code
- Contact only through an external link (WhatsApp click-to-chat)
- Folder structure:
  - `index.html`
  - `style.css`
  - `script.js`
  - `assets/` (images, logo)
  - `README.md`
  - `.gitignore`
- Repository: GitHub, **public**
- Hosting: Vercel, free tier

## 7. Functional Requirements
| ID | Requirement | Acceptance test |
|---|---|---|
| FR-1 | Page shows all Must-Have sections in the order in Section 4 | Scroll top to bottom, nothing missing |
| FR-2 | Main button performs the conversion action | Tap button on phone: WhatsApp opens a chat with `60129474356` and the pre-filled message |
| FR-3 | Navigation links (if any) scroll to the right section | Click each link |
| FR-4 | Page is responsive from 360 px to 1440 px wide | Browser device toolbar at phone, tablet and laptop sizes: no sideways scrolling, no overlapping text |
| FR-5 | All images load and have `alt` text | Check each image |
| FR-6 | External links open safely (`target="_blank"` with `rel="noopener noreferrer"`) | Inspect links |
| FR-7 | FAQ items expand and collapse | Click each question; the answer shows and hides |
| FR-8 | Price shows "From RM16.90" and no other invented prices | Read the Offer and Price section |

## 8. Non-Functional Requirements
- Opens with **no errors** in the browser console
- Total page size reasonable on mobile data (target under 2 MB including images)
- Basic SEO: `<title>`, meta description, one `<h1>`, logical heading order
- Basic accessibility: readable contrast, `alt` text, buttons reachable by keyboard
- Works in current Chrome on phone and laptop

## 9. Security and Content Safety (light-touch, sized for a static page)
**Project:**
- No passwords, tokens, API keys or `.env` files in the repository. `.gitignore` is present.
- The repository is public: only public information goes in. No IC numbers, personal addresses or private phone numbers.
- The WhatsApp number shown is owned by the team and approved for public display.
- No Google Form or data collection, so no PDPA notice is needed. If one is added later, add a short notice saying what is collected and why.
- No fake testimonials, fake ratings, fake awards, or "guaranteed" claims that are not true.
- Images, fonts and logos are own work or have a free licence the team has checked.

**Working with the AI agent:**
- Never paste passwords, tokens or API keys into any AI chat or file.
- Keep the agent set to **ask before running terminal commands** (do not allow auto-run), if the tool has this setting.
- **Review every change** before accepting it. No "accept all".
- Do not let the agent install packages or add libraries that this PRD does not need.
- If the agent wants to open an unknown website or run an unexpected command, stop and ask the trainer.

## 10. Build Plan (phases for the agent)
1. **Scaffold:** create the file structure and a working empty page. Stop and show the preview.
2. **Hero + main button:** build and test the WhatsApp action first. Stop and show the preview.
3. **Remaining sections** in the order of Section 4.
4. **Responsive and polish:** phone first, then laptop, spacing, colours, images.
5. **Checks:** run through Section 12 and fix problems.
6. **Publish:** push to the GitHub repo and deploy on Vercel (Section 11).

## 11. Repository and Free Hosting
1. Create a **public** GitHub repository named `matchalicious-landing`.
2. Put the project files in the main branch.
3. Hosting: Vercel. Sign in with GitHub, import the repository, leave the framework as "Other" and set **no build command**, then deploy.
4. Open the live link on a phone and confirm it matches the local preview.
5. Free-plan limits change. Vercel's free (Hobby) plan is meant for non-commercial use, so the team checks Vercel's current terms before using the page for a real business.
- **Live link:** TBC (filled in after publishing)
- **Repo link:** TBC

## 12. Test Checklist (manual, before presenting)
- [ ] Opens on phone and on laptop from the live link
- [ ] Main button works (tap it) and opens WhatsApp with the right number
- [ ] Every section present, no spelling mistakes, no placeholder text such as "Lorem ipsum" or "TBC" left visible
- [ ] No sideways scrolling on phone width
- [ ] Images load, text is readable
- [ ] Contact details are correct and public-safe
- [ ] No secrets or private data in the repository

## 13. Definition of Done
Done means: the page is live on a free-hosting link, all Must-Have sections work, the main button works, the Section 12 checklist is fully ticked, and the team can explain the target customer, the marketing angle and how they improved the page with AI.

## 14. Risks and Mitigations
| Risk | Likelihood | Mitigation |
|---|---|---|
| Prompt too vague, agent adds unwanted features | High | Follow this PRD only; Won't-Have list is binding |
| Agent free usage limit runs out | Medium | Switch to Google AI Studio with the backup prompt in Appendix B |
| Page looks broken on phone | Medium | Build mobile-first, test at phone width after every phase |
| Missing images or content | Medium | Use labelled placeholders; replace later |
| "TBC" text left visible on the live page | Medium | Resolve all Open Items before presenting |
| Secret or private data pushed to public repo | Low | Section 9 rules; review before every commit |

## 15. Future Features (not in this version)
Online payment or checkout, ordering cart, login or accounts, database, admin panel, language switch, multi-page site. Each would need a back-end or extra work and moves to a later project.

## 16. Open Items and Assumptions
- Open (TBC): team or group name · delivery or pickup details · payment methods · flavours and sizes (if the team wants to list them) · real photos and logo · team story facts · live link and repo link
- Assumptions made by default: colour palette suggested by the PRD builder (no brand colour given) · text logo only · FAQ answers marked TBC until the team confirms them

## Appendix A — Kickoff Prompt for the AI Coding Agent (paste into Antigravity)
"You are building a one-page business landing page. Read the file PRD.md fully before doing anything. Follow it exactly: static HTML, CSS and JavaScript only, no frameworks, no back-end, no installs, no new features beyond the PRD. Do Phase 1 (Scaffold) only, then stop and show me the preview. Ask me before running any terminal command. If anything in the PRD is unclear, ask me instead of guessing."

Then, one phase at a time: "Now do Phase 2." / "Now do Phase 3." and so on.

## Appendix B — Backup Prompt for Google AI Studio
"Read the PRD below. Build this as plain HTML, CSS and JavaScript in exactly three files (`index.html`, `style.css`, `script.js`). Do not use React, Vue, Node or any build tool. Follow the scope in the PRD and add nothing extra. Show each file in a separate code block with its file name. [Paste the full PRD here]"
Then copy each file into the project folder and continue the build plan.
