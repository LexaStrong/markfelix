# Mariana Mark Felix — Digital Portfolio & Comp Card

A premium, interactive digital portfolio and comp card for Mariana Mark Felix, a fashion and commercial model based in Accra, Ghana.

## 🚀 Features

- **Responsive Design:** A sleek, dark minimalist UI that works seamlessly across desktop, tablet, and mobile (looks and feels like a native mobile app on phones).
- **GSAP Animations:** High-end scroll-triggered animations and staggered image reveals powered by GreenSock (GSAP).
- **Digital Comp Card:** A print-ready styled section containing all essential measurements and stats.
- **Interactive Lightbox Gallery:** Click any image in the portfolio to open a full-screen lightbox.
- **Mobile Swipe Gestures:** Swipe left or right on the mobile lightbox to randomly navigate through the portfolio with a smooth cross-fade effect.
- **SEO & AEO Optimized:** Fully optimized for search engines and answer engines (Generative AI) with embedded Open Graph tags and JSON-LD schema (Person and ImageGallery types).

## 📂 File Structure

```text
/
├── index.html        # Main landing page (Hero, About, Comp Card, Experience, preview Portfolio)
├── gallery.html      # Dedicated full gallery page (43 images)
├── styles.css        # Main stylesheet (Dark minimalist theme, CSS Grid/Flexbox)
├── app.js            # Main JavaScript (GSAP animations, hamburger menu logic)
├── README.md         # Project documentation
└── assets/
    └── images/       # All portfolio and comp card images
        ├── hero/     # Contains the main hero background image
        └── mariana_*.jpg
```

## 🛠 Technologies Used

- **HTML5:** Semantic markup structure.
- **CSS3:** Native CSS variables, Flexbox, CSS Grid, media queries.
- **JavaScript (ES6):** Lightbox logic, touch/swipe event handlers, DOM manipulation.
- **GSAP (GreenSock):** ScrollTrigger plugins and tweening for smooth animations.

## 📱 How to Run

There are no build steps or dependencies required. This is a pure vanilla frontend project.

1. Clone or download this repository.
2. Open `index.html` in any modern web browser.
3. For the best development experience, use a local server like VS Code's **Live Server** extension to prevent local file CORS issues with certain browser features.

## 📈 SEO & GEO Details

The `<head>` of both HTML files contains structured JSON-LD data. 
- **index.html** uses the `"@type": "Person"` schema to tell Google and AI Overviews exactly who Mariana is, what her measurements are, and where she is located.
- **gallery.html** uses the `"@type": "ImageGallery"` schema.

---
*Designed & developed by Google Antigravity.*
# markfelix
