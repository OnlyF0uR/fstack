---
name: web-design
description: Designs and builds websites, landing pages, online stores, dashboards and admin panels. Asks a short brief, shows five clearly different design directions in one file to pick from, then builds the chosen one and checks it with screenshots. Use when the user asks to design, build or redesign a site, page, store, dashboard or panel.
---

# Web design

Design and build an interface that looks made for this one brand, explains itself in five seconds, and loads at once. The user picks the look. You propose, then build what they picked.

## 1. Brief

Read what exists first: the code, the current site, brand assets, reference images. If `DESIGN.md` exists, continue from it.

Then ask only what you can't infer, in one message, each question with your recommended answer:

- What it is, for whom, and the one thing a visitor should do.
- The look: theme color (or propose three), light or dark, and any references. References outrank your taste.
- Images (supplied, generated, stock or none) and how much motion.
- Stores: catalogue, payments, markets. Panels: users, roles, data and the main tasks.

Write the answers to `DESIGN.md`. It holds what the user wants, so a later session can continue.

## 2. Five directions

Show five directions before any production code, because people recognize what they want faster than they can describe it.

- **Derive each from the brief:** the brand's world, its audience, what it has to prove. Not from a stock list of layouts.
- **Decide the five before building any,** a name and one sentence each. They must differ on at least three of: composition, typography, color use, shape, density, imagery, navigation.
- **Cover a range:** one safe for the category, one bold, one led by the main action. The other two are yours, so surprise.
- **Hold what the user fixed** (a color, dark only, a reference) across all five, and vary the rest.
- **Use the same real draft copy in all five,** so the user compares design and not wording. No lorem ipsum and no invented reviews or numbers: mark a missing fact as a placeholder.
- **Each is a static mock of one complete page** in `design/directions/` (`1-name.html`, and so on) that works at 390 px, with its name as the `<title>` and its idea as the meta description. It shows layout, type, color and copy. Working forms and other states come in the build. Show the key page: the homepage, a store's home and product page, a panel's shell with a dashboard and a list.

Run `node <skill-dir>/scripts/directions.mjs design/directions --shots`, where `<skill-dir>` is this skill's base directory. It writes the viewer (`index.html`) and screenshots of each direction at desktop and phone width, with `shots/overview.png` showing all five side by side. Look at them. If two directions look alike, push one further. If it can't take screenshots, say the directions weren't checked by eye.

Then show `design/directions/index.html`, give one line per direction and your recommendation, and ask which to build. The user may pick, mix, tweak or ask for five more. Record the result in `DESIGN.md`: the direction and every change they asked for.

## 3. Reflexes

A model reaches for these by habit, and they make every site look the same. None is banned. Use one only when a direction calls for it, and each in at most one of the five:

- content boxed in a centered column with empty bands on wide screens,
- a hero with copy on the left and an image on the right, and rows that zig-zag down the page,
- a pill or chip above a headline, and an eyebrow or subtitle that repeats the headline,
- breadcrumbs on pages the navigation already places,
- three identical icon cards, everything centered, a gradient with no reason,
- stock photos that prove nothing.

## 4. Always

- **No unnecessary text.** Every line tells the reader something new.
- **Content is visible at first paint.** No preloader, scroll hijacking, autoplaying slider or popup on load.
- **One system:** colors, type, spacing and radii come from tokens, and every component uses them.
- **Readable and reachable:** WCAG 2.2 AA contrast, body text of at least 16 px, touch targets of at least 44 px, visible focus, reduced motion respected.

## 5. Build

- **Stack:** an existing project keeps its stack. A new one uses the latest TanStack Start on Cloudflare Workers, with CSS Modules and one small global file of tokens. Scaffold from the current official docs, not from memory.
- **Build the chosen direction faithfully.** Say what you had to change and why.
- **Design every state:** hover, focus, empty, loading, error and success.
- **Sites:** research the keywords for the niche and location before the sitemap. Server-render or prerender every indexed page, with metadata, structured data, a sitemap and robots. Each page has one primary action, visible on the first screen. A lead form asks one question at a time and only what the business needs to reply.
- **Stores:** server-render the catalogue with product structured data. Show price, stock, delivery and returns before the cart. Use a hosted checkout and never handle card data. State the legal rules you assumed for the market.
- **Panels:** not indexed. Check auth and permissions on the server for every request. Render the shell first and stream data behind skeletons that keep the layout. Keep filters, sorting and paging in the URL. Design for empty, a few and many rows.

## 6. Verify

Typecheck and build. Screenshot every page at 390 and 1440 px, in each color mode, and compare with the chosen direction. Submit each form end to end. Run Lighthouse where you can. Report what you couldn't run, how to run and deploy, and what still needs the user. Never deploy unasked.
