# Verona Granites — React + Vite

Premium natural stone showroom website converted from HTML to a fully componentized React + Vite application.

## Getting Started

```bash
npm install
npm run dev
```

Then open http://localhost:5173 in your browser.

## Project Structure

```
src/
├── components/
│   ├── Navbar/          # Navbar.jsx + Navbar.css + Logo.jsx
│   ├── Hero/            # Hero.jsx + Hero.css (canvas animations)
│   ├── Marquee/         # Marquee.jsx + Marquee.css
│   ├── About/           # About.jsx + About.css
│   ├── Collections/     # Collections.jsx + Collections.css
│   ├── WhyUs/           # WhyUs.jsx + WhyUs.css
│   ├── Reviews/         # Reviews.jsx + Reviews.css
│   ├── Contact/         # Contact.jsx + Contact.css
│   ├── Footer/          # Footer.jsx + Footer.css
│   ├── Modal/           # Modal.jsx + Modal.css
│   ├── Cursor/          # Cursor.jsx + Cursor.css
│   └── WhatsApp/        # WhatsApp.jsx + WhatsApp.css
├── pages/
│   ├── Home/            # Home.jsx
│   ├── CollectionsPage/ # CollectionsPage.jsx + CollectionsPage.css
│   └── AboutPage/       # AboutPage.jsx + AboutPage.css
├── context/
│   └── AppContext.jsx   # Global state: routing, modal
├── data/
│   └── stones.js        # All stone data, marquee items, reviews
├── hooks/
│   ├── useReveal.js     # Intersection Observer scroll animations
│   └── useScrollNav.js  # Navbar slim-on-scroll
└── styles/
    └── globals.css      # CSS variables, shared utilities, keyframes
```

## Features

- Custom cursor with smooth trailing ring
- Canvas-based animated marble tile background
- Scroll-triggered reveal animations
- Client-side routing (Home / Collections / About)
- Stone detail modal
- Enquiry form with success state
- Mobile responsive with hamburger nav
- Marquee ticker
- Floating call button
