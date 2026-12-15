// Get form elements by ID
const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
const mealView = document.querySelector("#meal-view");
const errorMessage = document.querySelector(".error-message");
const errorBanner = document.getElementById("error-banner");

// Get hero-meal section element's by ID
const heroMealCard = document.querySelector(".meal-card");
const dailyMealImage = document.getElementById("daily-meal-img");
const dailyMealTitle = document.getElementById("daily-meal-title");
const dailyMealArea = document.getElementById("daily-meal-area");
const dailyMealCategory = document.getElementById("daily-meal-category");

// Get explore by category section elements by ID
const categoriesContainer = document.getElementById("categories-container");
const categories = ["Seafood", "Beef", "Chicken"];
const mealsPerCategory = 10;

//Get search result container elements
const searchResultContainer = document.querySelector(
  "#search-result-container",
);
const searchResultTag = document.getElementById("search-result-tag");
const searchResultSection = document.querySelector(".search-result-sections");

// Get recipe details section elements by ID
const detailsSection = document.querySelector("#recipe-details-section");
const detailsContent = document.querySelector(".meal-details-content");
const backBtn = document.querySelector("#back-btn");

// Fetch Today's meal (hero meal) from TheMealDB API
async function getHeroMeal() {
  try {
    const response = await fetch(
      "https://www.themealdb.com/api/json/v1/1/random.php",
    );
    if (!response.ok) {
      throw new Error(`HTTP error status: ${response.status}`);
    }
    const meal = await response.json();
    displayHeroMeal(meal);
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
function displayHeroMeal(meal) {
  const {
    meals: [
      {
        idMeal: mealId,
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
  heroMealCard.dataset.mealId = `${mealId}`;
  dailyMealArea.innerHTML = `<strong>Oregon:</strong> ${mealCountry}`;
  dailyMealCategory.innerHTML = `<strong>Category:</strong> ${mealCategory}`;
}

//Create a meal card
function createMealCard(meals) {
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
  return mealCardHTML;
}
// Add event-listener to meal card
function mealCardEventListener() {
  const card = event.target.closest(".meal-card");
  if (!card) return;
  const mealId = card.dataset.mealId;
  fetchRecipeDetails(mealId);
}

// Fetch meals by categories from TheMealDB API
async function loadCategoryCards() {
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
      displayCategoryCards(meals, category);
    }
  } catch (error) {
    console.error("Failed to load category meals:", error);
    categoriesContainer.innerHTML = "<p>Unable to load meals right now.</p>";
  }
}

// Display meals by categories
function displayCategoryCards(meals, category) {
  const mealCardHTML = createMealCard(meals);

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
    const meal = data.meals[0];
    renderRecipeDetails(meal);
    // Swap view and scroll to top
    swapView("detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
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

//Display error message to user
function displayErrorMessage(msg) {
  errorMessage.textContent = msg;
  searchInput.value = "";
  errorBanner.hidden = false;
}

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
    displaySearchCards(meals);
    searchInput.value = "";
    errorBanner.hidden = true;
    // Show search-result section & hide other sections
    swapView("search");
  } catch (error) {
    displayErrorMessage(
      "Oops! No recipes matched your search. Try something else!",
    );
    console.log("Failed to load meal by name", error);
  }
}

// Display search result
function displaySearchCards(meals) {
  const searchCardsHTML = createMealCard(meals);
  searchResultContainer.innerHTML = searchCardsHTML;
  errorBanner.hidden = true;
}

// Helper function to hide all sections before showing the selected one
function hideAllSections() {
  mealView.hidden = true;
  detailsSection.hidden = true;
  aboutSection.hidden = true;
  searchResultSection.hidden = true;
  contactSection.hidden = true;
}

function swapView(viewName) {
  switch (viewName) {
    case "home":
      hideAllSections();
      mealView.hidden = false;
      document.title = "Tasty Table";
      break;
    case "detail":
      hideAllSections();
      detailsSection.hidden = false;
      //keep search result window open when showing meal-details
      searchResultSection.hidden = false;
      document.title = "Meal Details";
      break;
    case "contact":
      hideAllSections();
      contactSection.hidden = false;
      document.title = "Contact Us";
      break;
    case "about":
      hideAllSections();
      aboutSection.hidden = false;
      document.title = "About Tasty Table";
      break;
    case "search":
      hideAllSections();
      searchResultSection.hidden = false;
      document.title = "Search Recipes";
      break;
    default:
      break;
  }
}

// Return to the main meals grid
backBtn.addEventListener("click", () => {
  swapView("home");
  //Hide error banner
  errorBanner.hidden = true;
});

const aboutLink = document.querySelector('.site-nav a[href="#about"]');
const aboutSection = document.querySelector(".about-section");
//Add event-listener to -about- section
aboutLink.addEventListener("click", () => {
  swapView("about");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/**
 * Contact section code (contact us)
 */

//Add event-listener to -contact- section
const contactSection = document.querySelector(".contact-section");
const contactForm = document.querySelector(".contact-form");
const contactLink = document.querySelector('.site-nav a[href="#contact"]');
contactLink.addEventListener("click", (event) => {
  event.preventDefault();
  swapView("contact");
  contactSection.scrollIntoView({ behavior: "smooth" });
});

//Function to send emails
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

function showStatus(text, type) {
  const formStatus = document.getElementById("form-status");
  formStatus.textContent = text;
  formStatus.className = `form-status ${type}`;
}
contactForm.addEventListener("click", sendEmail);

//Add event-listener to search button
searchBtn.addEventListener("click", getMealByName);
// Add event-listener categories section meal cards
mealView.addEventListener("click", mealCardEventListener);
// Add event-listener to search result meal's cards
searchResultContainer.addEventListener("click", mealCardEventListener);
getHeroMeal();
loadCategoryCards();
