/**
 * Hero meal section:
 * Fetch and display hero meal
 */
// Get hero-meal section element's by ID
const heroMealCard = document.querySelector(".meal-card");
const dailyMealImage = document.getElementById("daily-meal-img");
const dailyMealTitle = document.getElementById("daily-meal-title");
const dailyMealArea = document.getElementById("daily-meal-area");
const dailyMealCategory = document.getElementById("daily-meal-category");
const DAILY_MEAL_KEY = "tastyTableDailyMeal";
// Fetch Today's meal (hero meal) from TheMealDB API
async function getHeroMeal() {
  const today = new Date().toDateString();
  const savedData = JSON.parse(localStorage.getItem(DAILY_MEAL_KEY));
  // 1. If we already fetched a meal today, reuse it immediately
  if (savedData && savedData.date === today && savedData.meal) {
    displayHeroMeal({ meals: [savedData.meal] });
    return;
  }

  // 2. Otherwise (first visit or a new day), fetch a fresh meal from TheMealDB
  try {
    const response = await fetch(
      "https://www.themealdb.com/api/json/v1/1/random.php",
    );
    if (!response.ok) {
      throw new Error(`HTTP error status: ${response.status}`);
    }
    const data = await response.json();
    const meal = data.meals[0];
    // Save today's date and the full meal object in localStorage
    localStorage.setItem(
      DAILY_MEAL_KEY,
      JSON.stringify({ date: today, meal: meal }),
    );
    displayHeroMeal({ meals: [meal] }); // <-- Changed from savedData.meal to meal
  } catch (error) {
    console.error(`Failed to fetch meal: ${error}`);
    // Show error message to user
    dailyMealTitle.textContent =
      "Oops Could not load a meal right now. Please try again later";
    //Prevent broken image from showing
    dailyMealImage.style.display = "none";
  }
}

// Display hero meal
function displayHeroMeal(meal) {
  const hero = meal.meals[0];
  const {
    idMeal: mealId,
    strMeal: mealName,
    strCategory: mealCategory,
    strCountry: mealCountry,
    strMealThumb: mealImage,
  } = hero;
  // Restore image if previously hidden by an error
  dailyMealImage.style.display = "block";
  dailyMealImage.src = mealImage;
  dailyMealImage.alt = mealName;
  dailyMealTitle.textContent = mealName;
  heroMealCard.dataset.mealId = `${mealId}`;
  // Update the hero-meal link href to matches #meal-details/ID
  const heroLink = heroMealCard.querySelector("a");
  if (heroLink) heroLink.href = `#meal-details/${mealId}`;

  dailyMealArea.innerHTML = `<strong>Origin:</strong> ${mealCountry}`;
  dailyMealCategory.innerHTML = `<strong>Category:</strong> ${mealCategory}`;
}

/**
 * Main Categories section:
 * Fetch and display main categories
 */

const mainCategoriesContainer = document.getElementById(
  "main-categories-container",
);
const categories = ["Seafood", "Beef", "Chicken"];
const mealsPerCategory = 10;

// Fetch meals by categories from TheMealDB API
async function loadCategoryCards(categories, container, mealsPerCategory) {
  try {
    for (const category of categories) {
      //Fetch meals for current category
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`,
      );
      if (!response.ok) {
        throw new Error(`HTTP error status: ${response.status}`);
      }
      const data = await response.json();
      //Take the first few meals
      const meals = data.meals.slice(0, mealsPerCategory);
      displayCategoryCards(meals, category, container);
    }
  } catch (error) {
    console.error("Failed to load category meals:", error);
    mainCategoriesContainer.innerHTML =
      "<p>Unable to load meals right now.</p>";
  }
}

// Display meals by categories
function displayCategoryCards(meals, category, container) {
  const mealCardHTML = createMealCard(meals);

  // Build and inject subsection wrapper into the page
  const categorySectionHTML = `
    <div class="category-group" data-category="${category}">
      <div class="category-header">
        <h3 class="category-title">${category}</h3>
      </div>
      <div class="meal-grid">${mealCardHTML}</div>
    </div>
  `;
  container.insertAdjacentHTML("beforeend", categorySectionHTML);
}

loadCategoryCards(categories, mainCategoriesContainer, mealsPerCategory);

/**
 * Meal's details section:
 * Fetch and display meal details
 */
// Get recipe details section elements by ID
const detailsSection = document.querySelector("#recipe-details-section");
const detailsContent = document.querySelector(".meal-details-content");
const backBtn = document.querySelector("#back-btn");
// Fetch recipe details by ID
async function fetchRecipeDetails(mealId) {
  try {
    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`,
    );
    if (!response.ok) {
      throw new Error(`HTTP error status: ${response.status}`);
    }
    const data = await response.json();
    // Guard against null or "Invalid ID"
    if (!Array.isArray(data.meals) || !data.meals[0]) {
      detailsContent.innerHTML = "<p>Recipe not found.</p>";
      return;
    }
    const meal = data.meals[0];
    renderRecipeDetails(meal);
  } catch (error) {
    console.log("Error loading meal details: ", error);
  }
}

// Render recipe details
function renderRecipeDetails(meal) {
  //Hide error banner
  errorBanner.hidden = true;
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient && ingredient.trim() !== "") {
      ingredients.push(`${measure} ${ingredient}`.trim());
    }
  }
  detailsContent.innerHTML = `
  <div class="details-card-part1">
   <img src="${meal.strMealThumb}" alt="${meal.strMeal}" />
    <div>
      <h2>${meal.strMeal}</h2>
      <p><strong>Category:</strong> ${meal.strCategory} | <strong>Cuisine:</strong> ${meal.strArea}</p>
    </div>
    
  </div>

  <div class="details-card-part2">
    
    <div class="instructions">
      <h3>Instructions</h3>
      <p>${meal.strInstructions}</p>
    </div>
    <div class="ingredients">
      <h3>Ingredients</h3>
      <ul>
        ${ingredients.map((item) => `<li>${item}</li>`).join("")}
      </ul>
    </div>
  </div>  
    
  `;
}

/**
 * Search for a recipe
 * fetch and search recipes by name and display for user
 */
// Get form elements by ID
const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
//Get search result container elements
const searchResultContainer = document.querySelector(
  "#search-result-container",
);
const searchResultTag = document.getElementById("search-result-tag");
const searchResultSection = document.querySelector(".search-result-sections");
// Get meals by name from TheMealDB
async function getMealByName(event) {
  event.preventDefault();
  const meal = searchInput.value.trim();
  if (meal === "") {
    displayErrorMessage("Please enter a search term before submitting!");
  }
  if (!meal) return;
  try {
    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(meal)}`,
    );
    if (!response.ok) {
      throw new Error("HTTP error status: ", response.status);
    }
    const data = await response.json();
    const meals = data.meals;
    searchResultTag.innerHTML = `Search Result For: <strong>${meal}</strong>`;
    displayCards(meals, searchResultContainer);
    searchInput.value = "";
    errorBanner.hidden = true;
    // Switch to search results view via hash
    window.location.hash = "#search";
  } catch (error) {
    displayErrorMessage(
      "Oops! No recipes matched your search. Try something else!",
    );
    console.log("Failed to load meal by name", error);
  }
}

/**
 * Nav-bar section:
 * add functionality to site main navigation bar (About, Contact, Recipes, Favorites)
 */
const mealView = document.querySelector("#meal-view");
const aboutSection = document.querySelector(".about-section");
const contactSection = document.querySelector(".contact-section");
const contactForm = document.querySelector(".contact-form");
const categoriesSection = document.querySelector(".categories-section");

/**
 * Contact
 * Function to send emails
 */
async function sendEmail(event) {
  event.preventDefault();
  const name = document.querySelector("#name").value.trim();
  const email = document.querySelector("#email").value.trim();
  const message = document.querySelector("#message").value.trim();
  const sendBtn = document.querySelector("#send-btn");

  if (!name || !email || !message) {
    showStatus("Please fill out all fields.", "error");
    return;
  }
  sendBtn.disable = true;
  searchBtn.textContent = "Sending...";

  //Prepare data to be sent
  const formData = {
    name: name,
    email: email,
    message: message,
    subject: `New Contact Message from ${name}`,
  };

  try {
    const response = await fetch("https://formspree.io/f/xyejjjrj", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(formData),
    });
    const result = await response.json();
    if (result.ok) {
      showStatus(`Thanks, ${name}! Your message has been sent.`, "success");
      contactForm.reset();
    } else {
      showStatus("Something went wrong. Please try again.", "error");
    }
  } catch (error) {
    console.error("Form submission error:", error);
    showStatus("Network error. Please check your connection.", "error");
  } finally {
    sendBtn.disabled = false;
    sendBtn.textContent = "Send Message";
  }
}

/**
 * Favorite Meals (Favorites)
 * save and retrieve favorites meal
 */

const FAVORITES_KEY = "myMealFavorites";
const favoritesSection = document.querySelector(".favorites-section");

// 1. Read saved meal IDs from localStorage
function getFavoriteMeals() {
  const saved = localStorage.getItem(FAVORITES_KEY);
  return saved ? JSON.parse(saved) : [];
}

// 2. Add or remove a meal ID and save back to localStorage
function toggleFavoriteMeals(mealId) {
  let favorites = getFavoriteMeals();

  if (favorites.includes(mealId)) {
    favorites = favorites.filter((id) => id !== mealId);
  } else {
    favorites.push(mealId);
  }

  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  return favorites.includes(mealId);
}

// 3. Catch clicks on any ".fav-btn" using event delegation
document.addEventListener("click", (event) => {
  const favBtn = event.target.closest(".fav-btn");
  if (!favBtn) return;

  // Stop the click from also opening the recipe details card
  event.stopPropagation();

  const mealId = favBtn.dataset.favId;
  const isNowSaved = toggleFavoriteMeals(mealId);

  // Update button UI immediately
  favBtn.classList.toggle("active", isNowSaved);
  favBtn.textContent = isNowSaved ? "♥ Saved" : "♡ Save";
});

//4. Fetch favorite meals
async function renderFavoriteMeals() {
  const favoritesContainer = document.getElementById("favorites-grid");
  const favoriteIds = getFavoriteMeals();
  console.log(favoriteIds);
  if (favoriteIds.length === 0) {
    favoritesContainer.innerHTML =
      "<p>No saved meals yet. Click ♡ Save on any recipe!</p>";
    return;
  }

  // Fetch all saved meals in parallel
  const requests = await favoriteIds.map((id) =>
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`).then(
      (res) => res.json(),
    ),
  );

  const results = await Promise.all(requests);
  const meals = results.map((data) => data.meals[0]).filter(Boolean);

  // Render meals into favoritesContainer using existing card template
  displayCards(meals, favoritesContainer);
}

/**
 * Helper functions section
 */
const dropdownMenu = document.querySelector(".dropdown-menu");
const categoryGrid = document.getElementById("categories-grid");

// 1. Helper function to hide every view before showing the active one
function hideAllViews() {
  [
    mealView,
    detailsSection,
    searchResultSection,
    favoritesSection,
    categoriesSection,
    aboutSection,
    contactSection,
  ].forEach((section) => {
    if (section) section.hidden = true;
  });
}

// 2. Central Hash Router
async function handleRoute() {
  const hash = window.location.hash;
  hideAllViews();

  // Route A: Specific recipe details (e.g., #recipe/52772)
  if (hash.startsWith("#meal-details/")) {
    const mealId = hash.split("/")[1];
    if (detailsSection) detailsSection.hidden = false;
    document.title = "Tasty Table - Recipe Details";
    await fetchRecipeDetails(mealId); // Replace with your detail-fetch function name
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  // Route B: Category dropdown links (e.g., #Beef, #Chicken, #Seafood)
  const categoryLink = hash
    ? document.querySelector(`.dropdown-menu a[href="${hash}"]`)
    : null;

  if (categoryLink) {
    const categoryName = categoryLink.dataset.category; // Uses data-category="Goat" even if href="#Gaot"
    if (categoriesSection) categoriesSection.hidden = false;
    document.title = `Tasty Table - ${categoryName}`;
    categoryGrid.innerHTML = "";
    await loadCategoryCards([categoryName], categoryGrid); // Replace with your single-category fetch/render function
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  // Route C: Main static views
  switch (hash.toLowerCase()) {
    case "#favorites":
      if (favoritesSection) favoritesSection.hidden = false;
      document.title = "Tasty Table - Favorites";
      errorBanner.hidden = true;
      await renderFavoriteMeals();
      break;

    case "#about":
      if (aboutSection) aboutSection.hidden = false;
      document.title = "Tasty Table - About";
      errorBanner.hidden = true;
      break;

    case "#contact":
      if (contactSection) contactSection.hidden = false;
      document.title = "Tasty Table - Contact";
      errorBanner.hidden = true;
      break;

    case "#search":
      if (searchResultSection) searchResultSection.hidden = false;
      document.title = "Tasty Table - Search Results";
      errorBanner.hidden = true;
      break;

    case "":
    case "#":
    case "#home":
    default:
      if (mealView) mealView.hidden = false;
      document.title = "Tasty Table - Home";
      break;
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Listen for URL hash changes (nav clicks + browser Back/Forward buttons)
window.addEventListener("hashchange", handleRoute);
document.addEventListener("DOMContentLoaded", handleRoute);
const errorMessage = document.querySelector(".error-message");
const errorBanner = document.getElementById("error-banner");
// 3. Helper function to display error message to user
function displayErrorMessage(msg) {
  errorMessage.textContent = msg;
  searchInput.value = "";
  errorBanner.hidden = false;
}
// 4. Helper function to show status when user send email (contact us)
function showStatus(text, type) {
  const formStatus = document.getElementById("form-status");
  formStatus.textContent = text;
  formStatus.className = `form-status ${type}`;
}

// 5. Helper function to create a meal card
function createMealCard(meals) {
  const favorites = getFavoriteMeals().map(String);

  const mealCardHTML = meals
    .map((meal) => {
      // Check each individual meal's ID inside the loop
      const isSaved = favorites.includes(String(meal.idMeal));

      return `
        <article class="meal-card" data-meal-id="${meal.idMeal}" data-fav-id="${meal.idMeal}">
          <a href="#meal-details" class="meal-card-link">
            <img
              src="${meal.strMealThumb}"
              alt="${meal.strMeal}"
              class="meal-card-img"
              loading="lazy"
            />
            <div class="meal-card-info">
              <h4 class="meal-card-title">${meal.strMeal}</h4>
            </div>
          </a>
          <button type="button" class="btn fav-btn ${isSaved ? "active" : ""}" data-fav-id="${meal.idMeal}">
            ${isSaved ? "♥ Saved" : "♡ Save"}
          </button>
        </article>
      `;
    })
    .join("");

  return mealCardHTML;
}

// 6. Helper function to render meal cards on a container
function displayCards(meals, container) {
  const mealCardsHTML = createMealCard(meals);
  container.innerHTML = mealCardsHTML;
}

// Handle clicks on any meal card (including Hero-meal card and Main-Categories, Favorites, Search-Result, and Categories cards)
function mealCardEventListener(event) {
  // Stop here if the user clicked the Save/Favorite button
  if (event.target.closest(".fav-btn")) return;
  const card = event.target.closest(".meal-card");
  if (!card) return;
  event.preventDefault();
  const mealId = card.dataset.mealId;
  // Changing the hash triggers handleRoute() automatically
  window.location.hash = `#meal-details/${mealId}`;
}

// Back button uses browser history so it returns to Home, Favorites, or Category
backBtn.addEventListener("click", () => {
  errorBanner.hidden = true;
  if (window.history.length > 1) {
    window.history.back();
  } else {
    window.location.hash = "#home";
  }
});

// Prevent top-level "Categories" dropdown toggle from resetting the view
document.querySelectorAll('a[href="#categories"]').forEach((link) => {
  link.addEventListener("click", (event) => event.preventDefault());
});

// Listen for form "submit"
contactForm.addEventListener("submit", sendEmail);
searchBtn.addEventListener("click", getMealByName);
document.addEventListener("click", mealCardEventListener);

document.addEventListener("DOMContentLoaded", () => {
  getHeroMeal();
});
