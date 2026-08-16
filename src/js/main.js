/**
 * NutriPlan - Main Entry Point
 *
 * This is the main entry point for the application.
 * Import your modules and initialize the app here.
 */

import {
  getAreas,
  getCategories,
  getMeals,
  getMealsByCategory,
  getMealsByArea,
  getMealsById,
  getSearchedMeals,
  getAllProductsCategories,
  getProductsByCategory,
  getSearchedProducts,
  getSearchedProductsByBarcode,
} from "./api/mealdb.js";
import {
  displayAreas,
  displayCategoriesNames,
  displayMeals,
  displayMealsByCategory,
  displayMealsByArea,
  displayMealsId,
  displayAllProductsCategories,
  displayProducts,
  displayProductsByBarcode,
  loggedMeal,
} from "./meals/display.js";

import { logMeal, displayFoodLog } from "./meals/foodlog.js";

const homeSection = document.querySelectorAll("section[data-section='home']");
const mealDetails = document.getElementById("meal-details");
const productsSection = document.getElementById("products-section");
const foodlogSection = document.getElementById("foodlog-section");
const navTabs = document.querySelectorAll("nav ul li");
const navLinks = document.querySelectorAll("nav ul li a");
const sections = document.querySelectorAll("section[data-section]");

const productsGrid = document.getElementById("products-grid");

window.addEventListener("DOMContentLoaded", async function () {
  const currentPage = window.location.hash;

  if (currentPage === "#products") {
    await arrangeProductData();
    for (let i = 0; i < homeSection.length; i++) {
      homeSection[i].style.display = "none";
    }
    mealDetails.style.display = "none";
    productsSection.style.display = "";
    foodlogSection.style.display = "none";
    window.location.hash = "#products";

    for (let i = 0; i < navLinks.length; i++) {
      if (navLinks[i].getAttribute("data-link") === "products") {
        navLinks[i].classList.add("bg-emerald-50", "text-emerald-700");
        navLinks[i].classList.remove("text-gray-600", "hover:bg-gray-50");
      } else {
        navLinks[i].classList.add("text-gray-600", "hover:bg-gray-50");
        navLinks[i].classList.remove("bg-emerald-50", "text-emerald-700");
      }
    }
  } else if (currentPage === "#foodlog") {
    loadFoodLogData();
    for (let i = 0; i < homeSection.length; i++) {
      homeSection[i].style.display = "none";
    }
    mealDetails.style.display = "none";
    productsSection.style.display = "none";
    foodlogSection.style.display = "";
    window.location.hash = "#foodlog";

    for (let i = 0; i < navLinks.length; i++) {
      if (navLinks[i].getAttribute("data-link") === "foodlog") {
        navLinks[i].classList.add("bg-emerald-50", "text-emerald-700");
        navLinks[i].classList.remove("text-gray-600", "hover:bg-gray-50");
      } else {
        navLinks[i].classList.add("text-gray-600", "hover:bg-gray-50");
        navLinks[i].classList.remove("bg-emerald-50", "text-emerald-700");
      }
    }
  } else {
    await arrangeMealData();
    for (let i = 0; i < homeSection.length; i++) {
      homeSection[i].style.display = "";
    }
    mealDetails.style.display = "none";
    productsSection.style.display = "none";
    foodlogSection.style.display = "none";
    window.location.hash = "#home";

    for (let i = 0; i < navLinks.length; i++) {
      if (navLinks[i].getAttribute("data-link") === "home") {
        navLinks[i].classList.add("bg-emerald-50", "text-emerald-700");
        navLinks[i].classList.remove("text-gray-600", "hover:bg-gray-50");
      } else {
        navLinks[i].classList.add("text-gray-600", "hover:bg-gray-50");
        navLinks[i].classList.remove("bg-emerald-50", "text-emerald-700");
      }
    }
  }
});
//-------------------------------------------------------------------
// navigate between nav tabs

for (let i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", async function (e) {
    e.preventDefault();

    let dataLink = this.getAttribute("data-link");

    if (dataLink === "home") {
      await arrangeMealData();
    } else if (dataLink === "products") {
      await arrangeProductData();
    } else if (dataLink === "foodlog") {
      loadFoodLogData();
    }

    for (let j = 0; j < sections.length; j++) {
      if (sections[j].getAttribute("data-section") === dataLink) {
        sections[j].style.display = "";
      } else {
        sections[j].style.display = "none";
      }
    }

    for (let k = 0; k < navLinks.length; k++) {
      if (navLinks[k].getAttribute("data-link") === dataLink) {
        navLinks[k].classList.add("bg-emerald-50", "text-emerald-700");
        navLinks[k].classList.remove("text-gray-600", "hover:bg-gray-50");
      } else {
        navLinks[k].classList.add("text-gray-600", "hover:bg-gray-50");
        navLinks[k].classList.remove("bg-emerald-50", "text-emerald-700");
      }
    }
    mealDetails.style.display = "none";
    window.location.hash = dataLink;
  });
}

/************************************************meals section****************************************************** */

//------------------------------------------------------------------------
//toggle between view btn
const viewGrid = document.getElementById("view-toggle");
const viewBtns = document.querySelectorAll("#view-toggle button");

viewGrid.addEventListener("click", function (e) {
  for (let i = 0; i < viewBtns.length; i++) {
    viewBtns[i].classList.toggle("rounded-md");
    viewBtns[i].classList.toggle("bg-white");
    viewBtns[i].classList.toggle("shadow-sm");
  }

  const btn = e.target.closest("button");

  if (!btn) return;

  const btnId = btn.getAttribute("id");
  const gridSection = document.querySelector("#all-recipes-section .grid");
  const recipeCard = document.querySelectorAll(".recipe-card");
  const relativeSection = document.querySelectorAll(".recipe-card .relative");
  const absoluteSection = document.querySelector(
    ".recipe-card .relative div.absolute",
  );
  if (btnId === "grid-view-btn") {
    gridSection.classList.replace("grid-cols-2", "grid-cols-4");
    gridSection.classList.replace("gap-4", "gap-5");
    absoluteSection.classList.remove("hidden");

    for (let i = 0; i < recipeCard.length; i++) {
      recipeCard[i].classList.remove("flex", "flex-row", "h-40");
    }

    for (let i = 0; i < relativeSection.length; i++) {
      relativeSection[i].classList.add("h-48");
      relativeSection[i].classList.remove("w-48", "h-full");
    }
  } else {
    gridSection.classList.replace("grid-cols-4", "grid-cols-2");
    gridSection.classList.replace("gap-5", "gap-4");
    absoluteSection.classList.add("hidden");

    for (let i = 0; i < recipeCard.length; i++) {
      recipeCard[i].classList.add("flex", "flex-row", "h-40");
    }
    for (let i = 0; i < relativeSection.length; i++) {
      relativeSection[i].classList.remove("h-48");
      relativeSection[i].classList.add("w-48", "h-full");
    }
  }
});

// ------------------------------------------------------------------------
// Press back to meals or logged meal buttons
mealDetails.addEventListener("click", async function (e) {
  const backBtn = e.target.closest("#back-to-meals-btn");
  const logBtn = e.target.closest("#log-meal-btn");

  if (backBtn) {
    await loadData();

    for (let i = 0; i < homeSection.length; i++) {
      homeSection[i].style.display = "";
    }
    mealDetails.style.display = "none";
    productsSection.style.display = "none";
    foodlogSection.style.display = "none";
    window.location.hash = "#home";

    for (let i = 0; i < navLinks.length; i++) {
      if (navLinks[i].getAttribute("data-link") === "home") {
        navLinks[i].classList.add("bg-emerald-50", "text-emerald-700");
        navLinks[i].classList.remove("text-gray-600", "hover:bg-gray-50");
      } else {
        navLinks[i].classList.add("text-gray-600", "hover:bg-gray-50");
        navLinks[i].classList.remove("bg-emerald-50", "text-emerald-700");
      }
    }

    return;
  }

  if (logBtn) {
    const logSuccessModal = document.getElementById("log-success-modal");
    const loggedMealMessage = document.getElementById("logged-meal-message");
    const loggedMealCalories = document.getElementById("logged-meal-calories");

    logMeal(loggedMeal);

    loggedMealMessage.textContent = `${loggedMeal.serving}  has been added to your daily log.`;
    loggedMealCalories.textContent = `+${loggedMeal.calories} calories`;
    logSuccessModal.classList.remove("hidden");

    setTimeout(function () {
      logSuccessModal.classList.add("hidden");
    }, 2000);

    return;
  }
});

// ------------------------------------------------------------------------
// load Data in meal section
async function loadData() {
  await getAreas();
  displayAreas();

  await getCategories();
  displayCategoriesNames();

  await getMeals();
  displayMeals();
}
// ------------------------------------------------------------------------
// arrange function of meal section
async function arrangeMealData() {
  await loadData();

  // ------------------------------------------------------------------------
  // load meals by cateogry

  const categoriesGrid = document.getElementById("categories-grid");

  categoriesGrid.addEventListener("click", async function (e) {
    const card = e.target.closest(".category-card");

    if (!card) return;

    const category = card.getAttribute("data-category");

    await getMealsByCategory(category);
    displayMealsByCategory(category);
  });

  // ------------------------------------------------------------------------
  // load meals by area

  const areasSection = document.getElementById("areas-section");

  areasSection.addEventListener("click", async function (e) {
    const button = e.target.closest("button");

    if (!button) return;

    let areaId = button.getAttribute("id");

    if (areaId === "All") {
      displayMeals();
    } else {
      await getMealsByArea(areaId);
      displayMealsByArea(areaId);
    }
  });

  // ------------------------------------------------------------------------
  // load meals details by clicking on image
  const recipesGrid = document.getElementById("recipes-grid");

  recipesGrid.addEventListener("click", async function (e) {
    const card = e.target.closest(".recipe-card");

    if (!card) return;

    let mealId = card.getAttribute("data-meal-id");
    await getMealsById(mealId);
    await displayMealsId();

    mealDetails.style.display = "";
    for (let i = 0; i < homeSection.length; i++) {
      homeSection[i].style.display = "none";
    }
  });

  // ------------------------------------------------------------------------
  // search meals
  const searchInput = document.getElementById("search-input");

  let searchTimer;

  searchInput.addEventListener("input", async function () {
    clearTimeout(searchTimer);

    let searchValue = searchInput.value.trim();
    // set timeout to late send request to api until user finish typing data

    searchTimer = setTimeout(async function () {
      if (searchValue === "") {
        await getMeals();
        await displayMeals();
        return;
      }

      await getSearchedMeals(searchValue.toLowerCase());
      await displayMeals();
    }, 500);
  });
}

/************************************************products section****************************************************** */
async function loadProductData() {
  productsGrid.innerHTML = "";
  await getAllProductsCategories();
  displayAllProductsCategories();
}
async function arrangeProductData() {
  await loadProductData();

  // ------------------------------------------------------------------------
  // load products by cateogry

  const productCategories = document.getElementById("product-categories");

  productCategories.addEventListener("click", async function (e) {
    const catBtn = e.target.closest(".product-category-btn");

    if (!catBtn) return;

    const catId = catBtn.getAttribute("id");

    await getProductsByCategory(catId);
    displayProducts(catId);
  });

  // ------------------------------------------------------------------------
  // search meals by name
  const searchInput = document.getElementById("product-search-input");
  const searchBtn = document.getElementById("search-product-btn");

  searchBtn.addEventListener("click", async function () {
    let searchValue = searchInput.value.trim();

    if (searchValue === "") {
      productsGrid.innerHTML = `<div class="flex flex-col items-center justify-center py-12 text-center">
    <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
    <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
    </div>
    <p class="text-gray-500 text-lg">No products found</p>
    <p class="text-gray-400 text-sm mt-2">Try searching for something else</p>
    </div>`;
      return;
    }

    await getSearchedProducts(searchValue.toLowerCase());
    await displayProducts();
  });
  // ------------------------------------------------------------------------
  // search meals by barcode
  const barcodeInput = document.getElementById("barcode-input");
  const lookUpBtn = document.getElementById("lookup-barcode-btn");

  lookUpBtn.addEventListener("click", async function () {
    let searchValue = barcodeInput.value.trim();

    if (searchValue === "") {
      productsGrid.innerHTML = `<div class="flex flex-col items-center justify-center py-12 text-center">
    <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
    <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
    </div>
    <p class="text-gray-500 text-lg">No products found</p>
    <p class="text-gray-400 text-sm mt-2">Try searching for something else</p>
    </div>`;
      return;
    }

    await getSearchedProductsByBarcode(Number(searchValue));
    await displayProductsByBarcode();
  });
}
/********************************************FoodLog section************************************************ */
// ------------------------------------------------------------------------------------------------------

function loadFoodLogData() {
  displayFoodLog();
}
