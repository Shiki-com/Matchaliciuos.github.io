# Matchalicious Landing Page — Project Backlog

Legend: `✓` Completed · `[ ]` Pending

---

## Phase 1: Scaffold
- ✓ Create static project file structure (`index.html`, `style.css`, `script.js`, `assets/`, `README.md`, `.gitignore`)
- ✓ Set up plain HTML5 document with `<title>`, `<meta name="description">`, and viewport meta tag
- ✓ Configure Google Font (`Poppins`) and system font stack in `index.html` and `style.css`
- ✓ Add `.gitignore` to exclude `.env` files, OS metadata, and editor folders
- ✓ Build working empty page scaffold with cream background (`#FAF6EC`) and `Matchalicious` header

## Phase 2: Hero + Main Button
- ✓ Build Hero section with exact headline, sub-headline, and student-budget positioning (`PRD.md` §4.1)
- ✓ Add primary `Order on WhatsApp` CTA button linking to `https://wa.me/60129474356?text=Hi%20Matchalicious!%20I%20would%20like%20to%20order.` with `target="_blank" rel="noopener noreferrer"`
- ✓ Create labelled Hero placeholder image (`assets/hero-placeholder.svg`) with descriptive `alt` text
- [ ] Test tapping `Order on WhatsApp` button on mobile and desktop to verify WhatsApp pre-filled chat opens

## Phase 3: Remaining Sections
- ✓ Add Problem and Solution section (`PRD.md` §4.2)
- ✓ Add Benefits section with all 3 core benefits (`PRD.md` §4.3)
- ✓ Add Offer and Price section showing `"From RM16.90 per drink."` with no invented prices or flavours (`PRD.md` §4.4)
- ✓ Add Proof / Trust section with 3-step How to Order, Team Story draft copy, and `"Customer reviews coming soon."` slot (`PRD.md` §4.5)
- ✓ Add FAQ section (Should-Have) with all 4 questions and answers (`PRD.md` §4.6)
- ✓ Implement accessible expand/collapse FAQ behaviour in `script.js`
- ✓ Add Final Call-to-Action section with `Order on WhatsApp` button (`PRD.md` §4.7)
- ✓ Add Footer with `Matchalicious · WhatsApp: 60129474356 (public) · © 2026 Matchalicious` (`PRD.md` §4.8)
- ✓ Add smooth section anchor navigation links in header (`Benefits`, `Price`, `How to Order`, `FAQ`)

## Phase 4: Responsive & Polish
- ✓ Apply PRD earth-tone palette (`#6B8E4E`, `#A9743F`, `#FAF6EC`, `#3B2F26`) with readable contrast
- ✓ Build mobile-first CSS layout scaling cleanly from 1-column mobile to multi-column tablet/desktop (`360px` to `1440px`)
- ✓ Enforce minimum 44 px+ touch targets on buttons, navigation links, and FAQ toggles
- ✓ Prevent horizontal overflow (`overflow-x: hidden` and responsive grids/images)
- [ ] Visually inspect responsive layout in browser DevTools across `360px`, `768px`, and `1440px` widths

## Phase 5: Checks & Content Sign-off (Before Launch)
- [ ] Resolve Open Items (`TBC`) with the team:
  - [ ] Team / group name
  - [ ] Delivery or pickup details (update Trust note & FAQ #3)
  - [ ] Accepted payment methods (update FAQ #4)
  - [ ] Confirm and verify Team Story copy is accurate
  - [ ] Replace `assets/hero-placeholder.svg` with real/free-licence photo (under 300 KB) and logo if ready
- [ ] Verify browser console has zero errors on load and interaction
- [ ] Verify no `"Lorem ipsum"` or unresolved `"TBC"` text remains visible on the live page
- [ ] Verify all images load and all external links open safely (`target="_blank" rel="noopener noreferrer"`)
- [ ] Confirm no secrets, private phone numbers, or personal data exist in the repository

## Phase 6: Publish
- [ ] Create public GitHub repository named `matchalicious-landing`
- [ ] Push project files to the `main` branch
- [ ] Deploy on Vercel (Hobby / free tier, framework set to `"Other"`, no build command)
- [ ] Open the live Vercel link on phone and laptop to confirm it matches the local preview
- [ ] Fill in live link and repo link in `README.md` and `PRD.md`
