# Tasty Table — Recipe Finder 🍽️

responsive single-page recipe discovery web application built with semantic HTML5, modular CSS3, and Vanilla JavaScript. Users can browse meals by category, search recipes by name, view step-by-step instructions and ingredient lists, save favorites across sessions, and submit inquiries through a contact form.

🔗 **Live Demo:** [View Live Website](https://alhaj05322.github.io/tasty-table/)

## Screenshots

|               Desktop View               |              Mobile View               |
| :--------------------------------------: | :------------------------------------: |
| ![Desktop View](screenshots/desktop.png) | ![Mobile View](screenshots/mobile.png) |

## Features

- **Recipe of the Day:** Highlights a featured meal on the home view with direct access to full preparation details.
- **Category Exploration & Search:** Fetches live meals from TheMealDB API across 13 categories (Beef, Chicken, Dessert, Pasta, Seafood, Vegan, and more) and supports real-time keyword search with empty-input validation.
- **Dedicated Recipe Details View:** Displays full ingredient measurements, cooking instructions, origin/category tags, and meal imagery without page reloads.
- **Persistent Saved Favorites:** Allows users to bookmark recipes (`♡ Save` / `♥ Saved`) stored in browser `localStorage`, preserving saved meals across refreshes.
- **Client-Side Hash Routing:** Uses `window.location.hash` (`#meal-view`, `#recipe-details-section`, `#favorites`, `#categories`, `#about`, `#contact`) so browser Back and Forward navigation works naturally.
- **Responsive Design:** Adapts fluidly across desktop, tablet, and mobile viewports using CSS Grid (`auto-fit`/`minmax`), Flexbox, and modular media queries (`media-queries.css`).

## Tech Stack

- **Frontend:** HTML5, CSS3 (Custom Properties, Grid, Flexbox), Vanilla JavaScript (ES6+)
- **API & Services:** [TheMealDB REST API](https://themealdb.com), [Formspree](https://formspree.io) (Contact Form)
- **Icons & Fonts:** Font Awesome, Google Fonts
- **Storage & Deployment:** Browser `localStorage`, GitHub Pages

## Project Structure

```text
tasty-table/
├── index.html
├── README.md
├── css/
│   ├── styles.css
│   └── media-queries.css
├── js/
│   └── script.js
└── screenshots/
    ├── desktop.png
    └── mobile.png
```

## Architecture & User Flow

```mermaid
flowchart TD
    User([User]) --> UI[Tasty Table UI - HTML/CSS]
    UI --> JS[Vanilla JavaScript - script.js]
    JS -->|Fetch Recipes| API[(TheMealDB REST API)]
    JS -->|Save / Load| Storage[(Browser localStorage)]
    JS -->|Submit Form| Form[Formspree Contact API]
```

## Getting Started

1. Clone the repository:

   ```bash
   git clone https://github.com/alhaj05322/tasty-table.git
   ```

2. Open the project folder:

   ```bash
   cd tasty-table
   ```

3. Run locally:
   Open `index.html` directly in your browser or launch it using the **Live Server** extension in VS Code.

## Author

Built by Alhaj Musa (2026)
