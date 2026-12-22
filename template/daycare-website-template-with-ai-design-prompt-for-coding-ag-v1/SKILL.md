---
name: daycare-website-template
description: A finished design to build from: one-page website for a day nursery that takes children from one to five years old. One HTML file with CSS scroll animations and no libraries, plus a GSAP build of the same page. Use when the user wants a daycare website or landing page and a designed starting point rather than a page from scratch.
---

# Daycare website template

This folder is a finished one-page website, ready to become a real site:

- `index.html`: the page in HTML and CSS, scroll animations with no JavaScript libraries.
- `index.gsap.html`: the same page built with GSAP, ScrollTrigger and Lenis (scroll motion in Firefox too). Use one of the two, not both.
- `AGENTS.md`: what to keep (ids, classes and attributes the motion reads), every placeholder, the button targets and the facts to ask the owner for.
- `DESIGN.md`: colours, fonts, spacing and motion of this design.
- `CREDITS.md` and `LICENSE`: photo credits and the MIT license.

Sections: rooms, making, garden, settling, kitchen, faq, fees, visit.

## Steps

1. Copy `index.html` (or `index.gsap.html`) into the project, with `CREDITS.md` and `LICENSE`.
2. Read `AGENTS.md` before the first edit and keep everything it lists under Keep.
3. Ask the owner for the facts listed in `AGENTS.md`; never invent prices, reviews, addresses or contacts. Replace every `data-8b-placeholder` and remove the attribute.
4. Keep the design system in `DESIGN.md`: change words and photos, not the colours, fonts or motion.
5. Connect the form (Formspree or Netlify Forms) or remove it, as `AGENTS.md` describes.
6. Check the page at 1440 and 390 px wide, and with reduced motion.

## Prompt for the coding agent

Read AGENTS.md, then edit index.html. Make this the site for <my nursery: name, address, ages taken, rooms with ratios, fees and funded hours, opening hours, garden, settling plan, menu, open-morning dates, legal name>. Replace first the name, rooms, fees, menu, staff and the footer registration line. Motion is CSS plus the inline kit: keep the gate script, ids, data-8b attributes and listed classes, add no library, and set the wordmark --len. Ask me for missing facts; never invent ratios, prices, funding rules, hours, staff, inspections or contacts.

## Design prompt for other tools

Build a one-page website for a day nursery, for parents choosing childcare for children from babies to school age. Section order: floating nav with a Book a visit button; four room columns by age on the first screen; a six-photo craft grid; a garden slab; a four-step settling-in plan; a weekly lunch menu; parents' questions; three fee cards with funded hours; an open-morning booking form beside the contacts; footer. Type: Gabarito at weight 800 for headings, Google Sans for body and buttons. Colours: cream #F6EADA ground, brown #4A2A1F text, violet #7A5BD0 main buttons, lilac #AE9AEA, mint #BFE6B0, butter #F6D167 and pale pink #F8C8D9 for the room and section slabs, deep pink #C93A72 for the nav Book a visit button. Motion idea: things squash and roll in as they arrive, such as photos rolling out of a pile and bowls rolling onto the menu. Build it with CSS scroll-driven animations and no animation library; without support or with reduced motion, show it finished. Layout: rounded slabs, pill buttons, soft inner shadows. No purple gradient, no three identical icon cards, no stock centred hero with two buttons. Copy: short and concrete, in the nursery's own facts. Ask for ratios, fees, funded hours, opening times, address, menu and staff, and never invent them or any inspection claim; leave marked placeholders. One primary action, booking a visit, from the nav, the first screen and the fees to the form. Checks: no console errors, no horizontal scroll at 390 px, tap targets at least 44 px, visible keyboard focus, and list every placeholder you left.

Made by 8B (https://8b.com/). Template page: https://8b.com/templates/mallow-house/ Source: https://github.com/8bsite/daycare-website-template
