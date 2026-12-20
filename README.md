Tasty Table 🍽️

A responsive, single-page recipe finder web application built with vanilla HTML, CSS, and JavaScript and powered by TheMealDB API. Users can discover a daily featured dish, browse recipes across 13 meal categories, search by meal name, save favorite recipes to localStorage, and send messages through an integrated contact form.

🔗 Live Demo

View Live Site

✨ Features

• Recipe of the Day: Fetches and displays a featured random meal on the home view with its origin and category.
• Category Exploration & Dropdown Filter: Browse curated rows on the home page (Seafood, Beef, Chicken) or filter across 13 categories (Beef, Chicken, Goat, Lamb, Seafood, Pork, Pasta, Vegan, Vegetarian, Side, Starter, Dessert, and Breakfast) from the header or footer navigation.
• Instant Recipe Search: Search for dishes by name with input validation and user-friendly error banners when no matches are found.
• Full Recipe Details View: Click any meal card to view its full ingredient list with measurements and step-by-step preparation instructions.
• Saved Favorites (localStorage): Bookmark and unbookmark recipes with persistent state across browser refreshes and a dedicated Favorites view.
• URL Hash Routing (window.location.hash): Supports browser Back/Forward navigation and direct links for #home, #favorites, #about, #contact, #search, category hashes, and #meal-details/<id>.
• Interactive Contact Form: Includes client-side validation, live status alerts, and email delivery via Formspree.

🛠️ Built With

• HTML5 – Semantic layout and accessible form controls
• CSS3 – Responsive CSS Grid and Flexbox layouts with custom view toggling
• JavaScript (ES6+) – Asynchronous fetch() API calls, Promise.all(), localStorage, event delegation, and hash-based routing
• Font Awesome 7 – Search and UI icons
• TheMealDB API – External REST API for recipes, categories, and meal lookups
• Formspree – Serverless form endpoint for contact submissions

📁 Project Structure

Show Code
Download diagram SVG

🚀 Getting Started

To run Tasty Table locally:

1. Clone the repositorybash
   git clone https://github.com
   Use code with caution.
2. Open the project folderbash
   cd tasty-table
   Use code with caution.
3. Launch in your browser
   Open index.html directly in your browser, or run it with the Live Server extension in VS Code.

👤 Author

Alhaj Musa

🙏 Acknowledgments

• Recipe data and meal photography provided by TheMealDB.
