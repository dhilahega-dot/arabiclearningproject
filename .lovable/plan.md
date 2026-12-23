# Arabic Learning App — Landing Page

## Goal

A complete, working landing page for Arabic Learning App (Personal LMS for Arabic language teachers), in Swiss International Typographic Style, deep emerald green with dusty pink as the typographic accent. Page copy is in Indonesian exactly as given in the brief, with Arabic content shown right-to-left with harakat.

This project is empty, so the page is built as a new web app. The existing LMS is not part of this project and is not touched.

## Decisions from your answers

- "Login", "Mulai Sekarang" and the final "Mulai Sekarang" open a contact form where visitors leave their name and email to express interest. No sign-in is built.
- Product previews are designed mockups drawn in the page itself (not image files, not stock art). They only show the modules listed in the brief, and can be swapped for real screenshots later.

## What the page contains

Sections in the brief's exact order and with its exact copy:

```text
01 Navigation      sticky, emerald, pink active state, mobile menu
02 Hero            emerald; oversized headline, pink highlights, dashboard mockup
03 Value           ivory; three numbered columns with thin dividers
04 Features        white; six features in an asymmetric grid, each with its own mockup
05 Interface       emerald; large full-product mockup (sidebar, tables, charts, calendar)
06 Arabic learning sage; six categories in large Arabic type + material preview
07 How it works    white; four steps, horizontal on desktop, vertical on phone
08 Benefits        emerald; teachers / students split, pink emphasis
09 FAQ             ivory; seven questions in a keyboard-accessible accordion
10 Final CTA       emerald; large pink headline, two buttons
11 Footer          logo, description, links, contact, privacy, terms, copyright
```

Button destinations (none are dead links):

- Jelajahi Platform → Interface preview section
- Lihat Fitur / Pelajari Fitur → Features section
- Login / Mulai Sekarang → contact form page
- Navigation and footer links → their sections
- Privacy Policy / Terms of Service → two short real pages

## Contact form

- Fields: name, email, optional school/institution, optional message.
- Checked both in the browser and on the server (required fields, valid email, length limits).
- Every submission is saved in Lovable Cloud so nothing is lost; visitors cannot read other submissions.
- You can read submissions in the project's database view. Email alerts to you for new submissions are added only if email sending is available for this project; otherwise I will tell you the one step that turns it on.
- Clear success and error states in Indonesian.

## Logo

A new geometric mark in emerald and pink (no official logo was provided): a square-grid construction suggesting an open book and an Arabic letterform. Used in the navigation, footer, mockup sidebars and as the browser tab icon.

## Content I will write myself

The brief gives no text for these, so I will write short neutral versions and flag them for your review:

- Sample data inside the mockups (invented student names, class names, scores) — clearly illustrative.
- Arabic example sentences with harakat for the six categories.
- Privacy Policy and Terms of Service text.
- Footer contact details — left as a visible "to be provided" line until you give a real email or phone.

No testimonials, user counts or performance numbers are added.

## Build order

1. Create the web app, set colors, fonts and spacing rules.
2. Logo and tab icon.
3. Navigation, hero and the main dashboard mockup.
4. Remaining sections 03–11 with their mockups.
5. Turn on Lovable Cloud; build the contact form page and save submissions.
6. Privacy and Terms pages; page title, description and share-preview details.
7. Refinement pass: stronger typography, tighter grid, remove anything card-like or generic.
8. Check in the running page: phone, tablet and desktop widths, mobile menu, accordion, every button, Arabic right-to-left display, no sideways scrolling, no errors, one real test submission of the form.

## Technical details

- Stack: TanStack Start (React + TypeScript) with Tailwind; the brief's "React or Next.js" is met with React. Lucide icons, used sparingly.
- Design tokens for the ten palette colors in the global stylesheet; no hard-coded colors in components.
- Fonts: Inter (Latin), IBM Plex Sans Arabic with Noto Sans Arabic fallback; Arabic blocks use `dir="rtl"` and `lang="ar"`.
- Mockups are HTML/CSS/SVG components (sharp at any size, no image weight), marked decorative for screen readers with a short text description.
- Routes: `/` (landing), `/mulai` (contact form), `/privasi`, `/ketentuan`. Section navigation via hash links with smooth scrolling and active-section tracking.
- Motion: short scroll-reveal and hover transitions only, disabled under `prefers-reduced-motion`.
- Form: zod schema shared by client and a server function; insert into a `interest_submissions` table (name, email, institution, message, created_at) with row-level security on and no public read.
- SEO: title "Arabic Learning App | Personal LMS untuk Guru Bahasa Arab", the brief's meta description, Open Graph tags, one `h1`, ordered headings, `lang="id"`.
- A small test for the form's validation rules.

## Optional ideas

- Swap mockups for real LMS screenshots once available.
- Point "Login" to the real LMS address once it has one.
