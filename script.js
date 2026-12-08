// Get form elements by ID
const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");

// Get hero-meal section element's by ID
const dailyMealImage = document.getElementById("daily-meal-img");
const dailyMealTitle = document.getElementById("daily-meal-title");
const dailyMealArea = document.getElementById("daily-meal-area");
const dailyMealCategory = document.getElementById("daily-meal-category");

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

getTodayMeal();
