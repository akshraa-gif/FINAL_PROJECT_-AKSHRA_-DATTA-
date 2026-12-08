# Avantika Bakers Website — Project Summary

**PDF submission filename:** `RollNo_WD_FinalProject.pdf`

## Business Details

- **Business:** Avantika Bakers
- **Established:** 2016
- **Address:** K-306C, Sector K, Ashiyana, Quila Road, Aashiyana, Lucknow-226012, Uttar Pradesh
- **Phone:** [07947150674](tel:07947150674)
- **Email:** [avantikabakers25@gmail.com](mailto:avantikabakers25@gmail.com)
- **Opening hours:** Mon–Sat: 9:00 AM – 12:00 AM; Sunday: 12:00 PM – 10:00 PM
- **Google Maps:** [Directions](https://www.google.com/maps/place/Avantika+Bakers/@26.7873388,80.9129359,17z/data=!3m1!4b1!4m6!3m5!1s0x399bfc09d60e944b:0x11a547ffcebff873!8m2!3d26.7873388!4d80.9129359!16s%2Fg%2F11f3jn75cx?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D)
- **Justdial:** [Avantika Bakers, Aashiyana](https://www.justdial.com/Lucknow/Avantika-Bakers-Aashiyana/0522PX522-X522-180226041528-I4H4_BZDET)
- **Facebook:** [Avantika Bakers](https://www.facebook.com/avantikabakers/)

## Website Objectives

- Introduce Avantika Bakers as a neighborhood bakery serving Ashiyana since 2016.
- Present its menu and prices in a clear, browsable format.
- Help families discover cakes, snacks and drinks for birthdays, anniversaries and gatherings.
- Provide store hours, contact details, directions and a sample inquiry form.

## Target Audience

Families and local residents in Ashiyana, Lucknow, planning everyday treats, birthdays, anniversaries, parties and family gatherings.

## Key Features

- Four connected static pages with shared navigation and a three-column footer.
- Homepage hero, category cards, opening-hours highlight and celebration/bulk-order promotion.
- About page story, opening-hours table and three-card bakery-promise section.
- Menu tables with the available categories, prices, filter buttons and bestseller labels.
- Contact details, directions, illustrative review cards and a sample inquiry form.
- Vanilla JavaScript category filtering and inquiry-field checks.
- Responsive layouts using CSS Grid and Flexbox, with mobile-first styling.

## Design Decisions

### Color Palette

| Use | Color |
| --- | --- |
| Header and footer | Milk chocolate / light brown `#8D5B4C` |
| Primary accent | Rose pink `#D85A7F` |
| Primary hover | Deeper rose `#B84366` |
| Secondary accent | Caramel light brown `#C69C72` |
| Navigation hover | Soft blush `#FFD6E0` |
| Page gradient | `#FFF0F5` to `#FAF0E6` |
| Alternating section | Pastel pink `#FDE4EC` |
| Card surface | White `#FFFFFF` |
| Card borders | Dusty pink / caramel `#E8C3B9` |
| Body text | Deep warm brown `#4A2E2B` |
| Table stripe | Soft pink `#FFF5F8` |

All four hero banners use `linear-gradient(135deg, rgba(141, 91, 76, 0.78), rgba(216, 90, 127, 0.58))` over their page image.
Headings use Playfair Display; body copy uses Poppins. The layout is mobile-first,
with a 360px mobile baseline and layout changes at 768px and 1200px.

## Page Wireframes

### `index.html`

```text
+-----------------------------------------------+
| Sticky header: logo + Home / Story / Menu / Contact |
+-----------------------------------------------+
| Hero image + welcome + highlights + Menu CTA  |
+-----------------------------------------------+
| Featured category cards                       |
+-----------------------------------------------+
| Why choose us + opening-hours highlight       |
+-----------------------------------------------+
| Celebrations & bulk orders                    |
+-----------------------------------------------+
| Footer: Brand | Quick Links | Connect         |
| Divider + academic disclaimer                 |
+-----------------------------------------------+
```

### `about.html`

```text
+-----------------------------------------------+
| Sticky header                                 |
+-----------------------------------------------+
| Story hero image + introduction               |
+-----------------------------------------------+
| Since 2016 / neighborhood story               |
+-----------------------------------------------+
| Families & functions                          |
+-----------------------------------------------+
| Three bakery-promise cards                    |
+-----------------------------------------------+
| Opening-hours table                           |
+-----------------------------------------------+
| Three-column footer + disclaimer              |
+-----------------------------------------------+
```

### `menu.html`

```text
+-----------------------------------------------+
| Sticky header                                 |
+-----------------------------------------------+
| Menu hero image + category filter pills       |
+-----------------------------------------------+
| Cakes / Pastries / Pizza                      |
| Snacks / Combo / Beverages                    |
| Price tables + bestseller badges              |
+-----------------------------------------------+
| Three-column footer + disclaimer              |
+-----------------------------------------------+
```

### `contact.html`

```text
+-----------------------------------------------+
| Sticky header                                 |
+-----------------------------------------------+
| Contact hero image                            |
+-----------------------------------------------+
| Address / Phone / Email / Hours / Directions  |
+-----------------------------------------------+
| Illustrative review cards                     |
+-----------------------------------------------+
| Sample inquiry form                           |
+-----------------------------------------------+
| Three-column footer + disclaimer              |
+-----------------------------------------------+
```

## File and Folder Structure

```text
Avantika_Assignment/
├── index.html
├── about.html
├── menu.html
├── contact.html
├── style.css
├── script.js
├── README.txt
├── PROJECT_SUMMARY.md
└── images/
    ├── logo.png
    ├── hero-bakery.jpg
    ├── shop.jpg
    ├── history.jpg
    ├── party.jpg
    ├── cakes.jpg
    ├── pastries.jpg
    ├── pizza.jpg
    ├── snacks.jpg
    ├── combo.jpg
    └── beverages.jpg
```

## Modules 1–8 Syllabus Mapping

| File | HTML5 concepts | CSS3 concepts | JavaScript concepts |
| --- | --- | --- | --- |
| `index.html` | HTML5 boilerplate, semantic sections, headings, links, images | Class-based styling hooks | — |
| `about.html` | Semantic content, headings, structured opening-hours table | Promise-card Grid and responsive layout hooks | — |
| `menu.html` | Semantic sections, tables, buttons, image alt text, category IDs | Filter pill and menu-card hooks | Filter button data attributes |
| `contact.html` | Labels and inputs, form, links, review-card structure | Review Grid and responsive form hooks | Inquiry-check button and message target |
| `style.css` | — | Selectors, cascade, colors, gradients, typography, box model, Flexbox, Grid, hover states, media queries | — |
| `script.js` | — | — | DOM selection, event listeners, loops, conditions, `classList`, attributes and `textContent` |

The implementation uses plain HTML5, CSS3 and vanilla JavaScript without a
framework or build step. The customer-review cards are illustrative samples,
not verified customer quotations.

## Submission Links

- **Live GitHub Pages link:** ______________________________________
- **GitHub repository link:** ______________________________________
