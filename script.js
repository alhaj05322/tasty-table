// Get form elements by ID
const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");

// Get hero-meal section element's by ID
const dailyMealImage = document.getElementById("daily-meal-img");
const dailyMealTitle = document.getElementById("daily-meal-title");
const dailyMealArea = document.getElementById("daily-meal-area");
const dailyMealCategory = document.getElementById("daily-meal-category");

// Get explore by category section elements by ID
const categoriesContainer = document.getElementById("categories-container");
const categories = ["Seafood", "Beef", "Chicken"];
const mealsPerCategory = 10;

// Fetch Today's meal from TheMealDB API
async function getTodayMeal(event) {
  try {
    const response = await fetch(
      "https://www.themealdb.com/api/json/v1/1/random.php",
    );
    if (!response.ok) {
      throw new Error(`HTTP error status: ${response.status}`);
    }
    const meal = await response.json();
    displayTodayMeal(meal);
  } catch (error) {
    console.error(`Failed to fetch meal: ${error}`);
    // Show error message to user
    dailyMealTitle.textContent =
      "Oops Could not load a meal right now. Please try again later";
    //Prevent broken image from showing
    dailyMealImage.style.display = "none";
  }
}

// Fetch popular meals section from TheMealDB API
async function loadCategorySections() {
  try {
    for (const category of categories) {
      //Fetch meals for current category
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`,
      );
      if (!response) {
        throw new Error(`HTTP error status: ${response.status}`);
      }
      const data = await response.json();
      //Take the first few meals
      const meals = data.meals.slice(0, mealsPerCategory);
      displayCategoriesSection(meals, category);
    }
  } catch (error) {
    console.error("Failed to load category meals:", error);
    categoriesContainer.innerHTML = "<p>Unable to load meals right now.</p>";
  }
}

// Update the DOM with the fetched today's meal data
function displayTodayMeal(meal) {
  const {
    meals: [
      {
        strMeal: mealName,
        strCategory: mealCategory,
        strCountry: mealCountry,
        strMealThumb: mealImage,
      },
    ],
  } = meal;
  // Restore image if previously hidden by an error
  dailyMealImage.style.display = "block";
  dailyMealImage.src = mealImage;
  dailyMealImage.alt = mealName;
  dailyMealTitle.textContent = mealName;
  dailyMealArea.textContent = `Oregon: ${mealCountry}`;
  dailyMealCategory.textContent = `Category: ${mealCategory}`;
}

// Update the DOM with the fetched seafood meals data
function displayCategoriesSection(meals, category) {
  const mealCardHTML = meals
    .map(
      (meal) => `
  <article class="meal-card" data-meal-id="${meal.idMeal}">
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
    
  </article>
  `,
    )
    .join("");

  // Build and inject subsection wrapper into the page
  const categorySectionHTML = `
    <div class="category-group" data-category="${category}">
      <div class="category-header">
        <h3 class="category-title">${category}</h3>
        <a href="#${category.toLowerCase()}-all" class="view-all-link"> View All</a>
      </div>
      <div class="meal-grid">${mealCardHTML}</div>
    </div>
  `;
  categoriesContainer.insertAdjacentHTML("beforeend", categorySectionHTML);
}

getTodayMeal();
loadCategorySections();
