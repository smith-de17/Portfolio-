# Destinie's Portfolio

A personal portfolio website for a student learning web design and technology. It has three pages: Home, Projects, and About, all styled with one shared stylesheet.

Live site: https://smith-de17.github.io/Portfolio-/

## Milestone 3: Accessibility & Design

### WAVE results

I ran WAVE on all three pages (Home, Projects, and About). All three pages pass with zero errors and zero contrast errors. WAVE showed two "possible heading" alerts on each page for the small eyebrow labels (like "STUDENT DEVELOPER") and the footer copyright line. I checked them and left them as plain text because they are labels, not headings, and making them headings would break the page outline for screen reader users.

### Fixes

- I replaced the placeholder email address on the About page with my real Campus email as a clickable mailto link, so visitors can email me in one click and screen readers announce it as a link.
- I added a contact form to the About page with a label on every field, so screen reader users always know what each field is for.
- I grouped the form fields with fieldset and legend elements, so related fields are announced together as one group.
- I built the form's error messages as visible text on the page that appears next to the field with the problem, so everyone can see and hear what needs fixing instead of getting a popup.
- I checked every text and background color combination on all three pages against WCAG AA, and all of them pass at 4.5:1 or better for normal text.

### Color contrast (WCAG AA)

All combinations below were checked with the WebAIM Contrast Checker and pass WCAG AA for normal text (4.5:1 or higher):

- Body text #1f2933 on #f4f7fb — 13.7:1
- Headings #123d6b on white — 11.0:1
- Eyebrow labels #1d5ea6 on #f4f7fb — 6.1:1
- Card labels #1d5ea6 on #edf4ff — 5.9:1
- Navigation links #52606d on white — 6.5:1
- Primary button, white text on #1d5ea6 — 6.6:1
- Footer text #edf5ff on #123d6b — 10.0:1
- Form error text #b42318 on white — 6.6:1

### Gestalt principles

- Proximity: I used proximity to group my project cards in a tight three-column grid with equal spacing, so each card reads as one project and the whole grid reads as one set of work.
- Similarity: I used similarity by giving every project card the same shape, border, shadow, and pill label, so visitors can tell at a glance that the cards are all the same kind of thing.
- Figure/ground: I used figure/ground by putting the "Quick snapshot" card on a white surface against the pale blue page background, so it stands out as the figure and the background recedes.

### Contact form

The form on the About page has five fields: name, email, reply method (Email or Phone), topic, and message. Every field has a linked label, the name and email fields are grouped in a "Your details" fieldset, the reply choices are grouped in a "How should I reply?" fieldset, and errors show as visible messages next to the field and in a summary at the top of the form.
