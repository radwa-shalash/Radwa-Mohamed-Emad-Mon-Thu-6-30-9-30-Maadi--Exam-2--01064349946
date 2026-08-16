import {
  areas,
  categories,
  meals,
  categoryMeals,
  areaMeals,
  idMeals,
  nutriMeals,
  getNutriMeals,
  ProdCateogries,
  products,
  barcodeProducts,
} from "../api/mealdb.js";

export let loggedMeal = {};
/********************************************meal section************************************************ */
// ------------------------------------------------------------------------------------------------------
// display all areas

const areasSection = document.getElementById("areas-section");
export function displayAreas() {
  let cartona = `<button
              class="px-4 py-2 bg-emerald-600 text-white rounded-full font-medium text-sm whitespace-nowrap hover:bg-emerald-700 transition-all" id="All"
            >
              All Recipes
            </button>`;
  for (let i = 0; i < areas.length; i++) {
    cartona += `  <button
              class="px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all" id="${areas[i].name}"
            >
              ${areas[i].name}
            </button>`;
  }

  areasSection.innerHTML = cartona;
}

// --------------------------------------------------------------------------------------------------------
// display all categories names
const categoriesGrid = document.getElementById("categories-grid");
export function displayCategoriesNames() {
  let cartona = "";
  for (let i = 0; i < categories.length; i++) {
    if (categories[i].name.toLowerCase() === "Beef".toLowerCase()) {
      cartona += ` <div
              class="category-card bg-gradient-to-br from-red-50 to-rose-50 rounded-xl p-3 border border-red-200 hover:border-red-400 hover:shadow-md cursor-pointer transition-all group"
              data-category="${categories[i].name}"
            >
              <div class="flex items-center gap-2.5">
                <div
                  class="text-white w-9 h-9 bg-gradient-to-br from-red-400 to-rose-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                  ${loadCateogriesShape(categories[i].name)}
                </div>
                <div>
                  <h3 class="text-sm font-bold text-gray-900">${categories[i].name}</h3>
                </div>
              </div>
            </div>`;
    } else if (categories[i].name.toLowerCase() === "Chicken".toLowerCase()) {
      cartona += ` <div
              class="category-card bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-3 border border-amber-200 hover:border-amber-400 hover:shadow-md cursor-pointer transition-all group"
              data-category="${categories[i].name}"
            >
              <div class="flex items-center gap-2.5">
                <div
                  class="text-white w-9 h-9 bg-gradient-to-br from-amber-400 to-orange-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                  ${loadCateogriesShape(categories[i].name)}
                </div>
                <div>
                  <h3 class="text-sm font-bold text-gray-900">${categories[i].name}</h3>
                </div>
              </div>
            </div>`;
    } else if (categories[i].name.toLowerCase() === "Dessert".toLowerCase()) {
      cartona += ` <div
              class="category-card bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl p-3 border border-pink-200 hover:border-pink-400 hover:shadow-md cursor-pointer transition-all group"
              data-category="${categories[i].name}"
            >
              <div class="flex items-center gap-2.5">
                <div
                  class="text-white w-9 h-9 bg-gradient-to-br from-pink-400 to-rose-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                  ${loadCateogriesShape(categories[i].name)}
                </div>
                <div>
                  <h3 class="text-sm font-bold text-gray-900">${categories[i].name}</h3>
                </div>
              </div>
            </div>`;
    } else if (categories[i].name.toLowerCase() === "Lamb".toLowerCase()) {
      cartona += ` <div
              class="category-card bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-3 border border-orange-200 hover:border-orange-400 hover:shadow-md cursor-pointer transition-all group"
              data-category="${categories[i].name}"
            >
              <div class="flex items-center gap-2.5">
                <div
                  class="text-white w-9 h-9 bg-gradient-to-br from-orange-400 to-amber-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                  ${loadCateogriesShape(categories[i].name)}
                </div>
                <div>
                  <h3 class="text-sm font-bold text-gray-900">${categories[i].name}</h3>
                </div>
              </div>
            </div>`;
    } else if (
      categories[i].name.toLowerCase() === "Miscellaneous".toLowerCase()
    ) {
      cartona += ` <div
              class="category-card bg-gradient-to-br from-slate-50 to-gray-50 rounded-xl p-3 border border-slate-200 hover:border-slate-400 hover:shadow-md cursor-pointer transition-all group"
              data-category="${categories[i].name}"
            >
              <div class="flex items-center gap-2.5">
                <div
                  class="text-white w-9 h-9 bg-gradient-to-br from-slate-400 to-gray-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                  ${loadCateogriesShape(categories[i].name)}
                </div>
                <div>
                  <h3 class="text-sm font-bold text-gray-900">${categories[i].name}</h3>
                </div>
              </div>
            </div>`;
    } else if (categories[i].name.toLowerCase() === "Pasta".toLowerCase()) {
      cartona += ` <div
              class="category-card bg-gradient-to-br from-yellow-50 to-amber-50 rounded-xl p-3 border border-yellow-200 hover:border-yellow-400 hover:shadow-md cursor-pointer transition-all group"
              data-category="${categories[i].name}"
            >
              <div class="flex items-center gap-2.5">
                <div
                  class="text-white w-9 h-9 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                  ${loadCateogriesShape(categories[i].name)}
                </div>
                <div>
                  <h3 class="text-sm font-bold text-gray-900">${categories[i].name}</h3>
                </div>
              </div>
            </div>`;
    } else if (categories[i].name.toLowerCase() === "Pork".toLowerCase()) {
      cartona += ` <div
              class="category-card bg-gradient-to-br from-rose-50 to-red-50 rounded-xl p-3 border border-rose-200 hover:border-rose-400 hover:shadow-md cursor-pointer transition-all group"
              data-category="${categories[i].name}"
            >
              <div class="flex items-center gap-2.5">
                <div
                  class="text-white w-9 h-9 bg-gradient-to-br from-rose-400 to-red-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                  ${loadCateogriesShape(categories[i].name)}
                </div>
                <div>
                  <h3 class="text-sm font-bold text-gray-900">${categories[i].name}</h3>
                </div>
              </div>
            </div>`;
    } else if (categories[i].name.toLowerCase() === "Seafood".toLowerCase()) {
      cartona += ` <div
              class="category-card bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-3 border border-cyan-200 hover:border-cyan-400 hover:shadow-md cursor-pointer transition-all group"
              data-category="${categories[i].name}"
            >
              <div class="flex items-center gap-2.5">
                <div
                  class="text-white w-9 h-9 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                  ${loadCateogriesShape(categories[i].name)}
                </div>
                <div>
                  <h3 class="text-sm font-bold text-gray-900">${categories[i].name}</h3>
                </div>
              </div>
            </div>`;
    } else if (categories[i].name.toLowerCase() === "Side".toLowerCase()) {
      cartona += ` <div
              class="category-card bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-3 border border-green-200 hover:border-green-400 hover:shadow-md cursor-pointer transition-all group"
              data-category="${categories[i].name}"
            >
              <div class="flex items-center gap-2.5">
                <div
                  class="text-white w-9 h-9 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                  ${loadCateogriesShape(categories[i].name)}
                </div>
                <div>
                  <h3 class="text-sm font-bold text-gray-900">${categories[i].name}</h3>
                </div>
              </div>
            </div>`;
    } else if (categories[i].name.toLowerCase() === "Starter".toLowerCase()) {
      cartona += ` <div
              class="category-card bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-3 border border-teal-200 hover:border-teal-400 hover:shadow-md cursor-pointer transition-all group"
              data-category="${categories[i].name}"
            >
              <div class="flex items-center gap-2.5">
                <div
                  class="text-white w-9 h-9 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                  ${loadCateogriesShape(categories[i].name)}
                </div>
                <div>
                  <h3 class="text-sm font-bold text-gray-900">${categories[i].name}</h3>
                </div>
              </div>
            </div>`;
    } else if (categories[i].name.toLowerCase() === "Vegan".toLowerCase()) {
      cartona += ` <div
              class="category-card bg-gradient-to-br from-emerald-50 to-green-50 rounded-xl p-3 border border-emerald-200 hover:border-emerald-400 hover:shadow-md cursor-pointer transition-all group"
              data-category="${categories[i].name}"
            >
              <div class="flex items-center gap-2.5">
                <div
                  class="text-white w-9 h-9 bg-gradient-to-br from-emerald-400 to-green-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                  ${loadCateogriesShape(categories[i].name)}
                </div>
                <div>
                  <h3 class="text-sm font-bold text-gray-900">${categories[i].name}</h3>
                </div>
              </div>
            </div>`;
    } else if (
      categories[i].name.toLowerCase() === "Vegetarian".toLowerCase()
    ) {
      cartona += ` <div
              class="category-card bg-gradient-to-br from-lime-50 to-green-50 rounded-xl p-3 border border-lime-200 hover:border-lime-400 hover:shadow-md cursor-pointer transition-all group"
              data-category="${categories[i].name}"
            >
              <div class="flex items-center gap-2.5">
                <div
                  class="text-white w-9 h-9 bg-gradient-to-br from-lime-400 to-green-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                  ${loadCateogriesShape(categories[i].name)}
                </div>
                <div>
                  <h3 class="text-sm font-bold text-gray-900">${categories[i].name}</h3>
                </div>
              </div>
            </div>`;
    } else if (
      categories[i].name.toLowerCase() === "Breakfast".toLowerCase() ||
      categories[i].name.toLowerCase() === "Goat".toLowerCase()
    ) {
      cartona += ` <div
              class="category-card bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-3 border border-emerald-200 hover:border-emerald-400 hover:shadow-md cursor-pointer transition-all group"
              data-category="${categories[i].name}"
            >
              <div class="flex items-center gap-2.5">
                <div
                  class="text-white w-9 h-9 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                  ${loadCateogriesShape(categories[i].name)}
                </div>
                <div>
                  <h3 class="text-sm font-bold text-gray-900">${categories[i].name}</h3>
                </div>
              </div>
            </div>`;
    }
  }
  categoriesGrid.innerHTML = cartona;
}

// --------------------------------------------------------------------------------------------------------------------
// get shape icon for each category
function loadCateogriesShape(cateogName) {
  let shape = "";
  if (
    cateogName.toLowerCase() === "Beef".toLowerCase() ||
    cateogName.toLowerCase() === "Chicken".toLowerCase() ||
    cateogName.toLowerCase() === "Lamb".toLowerCase() ||
    cateogName.toLowerCase() === "Goat".toLowerCase()
  ) {
    shape = `<i class="fa-solid fa-drumstick-bite"></i>`;
  } else if (cateogName.toLowerCase() === "Dessert".toLowerCase()) {
    shape = `<i class="fa-solid fa-cake-candles"></i>`;
  } else if (cateogName.toLowerCase() === "Miscellaneous".toLowerCase()) {
    shape = `<i class="fa-solid fa-bowl-rice"></i>`;
  } else if (cateogName.toLowerCase() === "Pasta".toLowerCase()) {
    shape = `<i class="fa-solid fa-bowl-food"></i>`;
  } else if (cateogName.toLowerCase() === "Pork".toLowerCase()) {
    shape = `<i class="fa-solid fa-bacon"></i>`;
  } else if (cateogName.toLowerCase() === "Seafood".toLowerCase()) {
    shape = `<i class="fa-solid fa-fish"></i>`;
  } else if (
    cateogName.toLowerCase() === "Side".toLowerCase() ||
    cateogName.toLowerCase() === "Breakfast".toLowerCase()
  ) {
    shape = `<i class="fa-solid fa-plate-wheat"></i>`;
  } else if (cateogName.toLowerCase() === "Starter".toLowerCase()) {
    shape = `<i class="fa-solid fa-utensils"></i>`;
  } else if (cateogName.toLowerCase() === "Vegan".toLowerCase()) {
    shape = `<i class="fa-solid fa-leaf"></i>`;
  } else if (cateogName.toLowerCase() === "Vegetarian".toLowerCase()) {
    shape = `<i class="fa-solid fa-seedling"></i>`;
  }
  return shape;
}

// -----------------------------------------------------------------------------------------------------------------------------
// display all 25 meals
const recipesGrid = document.getElementById("recipes-grid");
const recipesCount = document.getElementById("recipes-count");
export function displayMeals() {
  let cartona = "";
  for (let i = 0; i < meals.length; i++) {
    cartona += ` <div
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id="${meals[i].id}"
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src="${meals[i].thumbnail ? meals[i].thumbnail : ""}"
                  alt="${meals[i].name ? meals[i].name : ""}"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                  ${meals[i].category ? meals[i].category : ""}
                  </span>
                  ${
                    meals[i].area
                      ? `<span 
                         class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                            >
                           ${meals[i].area}
                            </span>`
                      : ""
                  }
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                   ${meals[i].name ? meals[i].name : ""}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                 ${meals[i].instructions[0]}
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                       ${meals[i].category ? meals[i].category : ""}
                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                       ${meals[i].area ? meals[i].area : "International"}
                  </span>
                </div>
              </div>
            </div>`;
  }

  if (cartona === "") {
    recipesGrid.innerHTML = `<div class="flex flex-col items-center justify-center py-12 text-center">
    <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
    </div>
    <p class="text-gray-500 text-lg">No recipes found</p>
    <p class="text-gray-400 text-sm mt-2">Try searching for something else</p>
</div>`;

    recipesCount.innerHTML = ` Showing 0 recipes`;
  } else {
    recipesGrid.innerHTML = cartona;
    recipesCount.innerHTML = ` Showing ${meals.length} recipes`;
  }
}
// -----------------------------------------------------------------------------------------------------------------------------
// display all 25 meals filtererd by category
export function displayMealsByCategory(cateogName) {
  let cartona = "";
  for (let i = 0; i < categoryMeals.length; i++) {
    cartona += ` <div
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id="${categoryMeals[i].id}"
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src="${categoryMeals[i].thumbnail ? categoryMeals[i].thumbnail : ""}"
                  alt="${categoryMeals[i].name ? categoryMeals[i].name : ""}"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                  ${categoryMeals[i].category ? categoryMeals[i].category : ""}
                  </span>
                  ${
                    categoryMeals[i].area
                      ? `<span 
                         class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                            >
                           ${categoryMeals[i].area}
                            </span>`
                      : ""
                  }
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                   ${categoryMeals[i].name ? categoryMeals[i].name : ""}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                 ${categoryMeals[i].instructions[0]}
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                       ${categoryMeals[i].category ? categoryMeals[i].category : ""}
                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                       ${categoryMeals[i].area ? categoryMeals[i].area : "International"}
                  </span>
                </div>
              </div>
            </div>`;
  }

  if (cartona === "") {
    recipesGrid.innerHTML = `<div class="flex flex-col items-center justify-center py-12 text-center">
    <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
    </div>
    <p class="text-gray-500 text-lg">No recipes found</p>
    <p class="text-gray-400 text-sm mt-2">Try searching for something else</p>
</div>`;
    recipesCount.innerHTML = ` Showing 0 recipes`;
  } else {
    recipesGrid.innerHTML = cartona;
    recipesCount.innerHTML = ` Showing ${categoryMeals.length} ${cateogName.toLowerCase()} recipes`;
  }
}
// -----------------------------------------------------------------------------------------------------------------------------
// display all 25 meals filtererd by area
export function displayMealsByArea(areaName) {
  let cartona = "";
  for (let i = 0; i < areaMeals.length; i++) {
    cartona += ` <div
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id="${areaMeals[i].id}"
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src="${areaMeals[i].thumbnail ? areaMeals[i].thumbnail : ""}"
                  alt="${areaMeals[i].name ? areaMeals[i].name : ""}"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                  ${areaMeals[i].category ? areaMeals[i].category : ""}
                  </span>
                  ${
                    areaMeals[i].area
                      ? `<span 
                         class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                            >
                           ${areaMeals[i].area}
                            </span>`
                      : ""
                  }
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                   ${areaMeals[i].name ? areaMeals[i].name : ""}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                 ${areaMeals[i].instructions[0]}
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                       ${areaMeals[i].category ? areaMeals[i].category : ""}
                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                       ${areaMeals[i].area ? areaMeals[i].area : "International"}
                  </span>
                </div>
              </div>
            </div>`;
  }

  if (cartona === "") {
    recipesGrid.innerHTML = `<div class="flex flex-col items-center justify-center py-12 text-center">
    <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
    </div>
    <p class="text-gray-500 text-lg">No recipes found</p>
    <p class="text-gray-400 text-sm mt-2">Try searching for something else</p>
</div>`;
    recipesCount.innerHTML = ` Showing 0 recipes`;
  } else {
    recipesGrid.innerHTML = cartona;
    recipesCount.innerHTML = ` Showing ${areaMeals.length} ${areaName.toLowerCase()} recipes`;
  }
}

// -----------------------------------------------------------------------------------------------------------------------------
//get  meals details filter by id
const mealDetails = document.getElementById("meal-details");
export async function displayMealsId() {
  let videoId;
  if (idMeals.youtube) {
    let videoUrl = new URL(idMeals.youtube);
    videoId = videoUrl.searchParams.get("v");
  } else {
    videoId = "";
  }

  /**********************************************************************************************************/
  let ingredients = idMeals.ingredients
    .map(function (item) {
      return ` <div
                    class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors"
                  >
                    <input
                      type="checkbox"
                      class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300"
                    />
                    <span class="text-gray-700">
                      <span class="font-medium text-gray-900">${item.measure}</span> ${item.ingredient}
                    </span>
                  </div>`;
    })
    .join("");
  /**********************************************************************************************************/
  let instructions = idMeals.instructions
    .map(function (item, index) {
      return `   <div
                    class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    <div
                      class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0"
                    >
                      ${index + 1}
                    </div>
                    <p class="text-gray-700 leading-relaxed pt-2">
                      ${item}
                    </p>
                  </div>`;
    })
    .join("");
  /**********************************************************************************************************/

  let ingredientsContent = idMeals.ingredients.map(function (item) {
    return `${item.measure} ${item.ingredient}`;
  });
  /**********************************************************************************************************/
  let content = {
    recipeName: idMeals.name,
    ingredients: ingredientsContent,
  };
  /**********************************************************************************************************/
  await getNutriMeals(content);
  let cartona = "";
  /**********************************************************************************************************/
  cartona = ` <div class="max-w-7xl mx-auto">
          <!-- Back Button -->
          <button
            id="back-to-meals-btn"
            class="flex items-center gap-2 text-gray-600 hover:text-emerald-600 font-medium mb-6 transition-colors"
          >
            <i class="fa-solid fa-arrow-left"></i>
            <span>Back to Recipes</span>
          </button>

          <!-- Hero Section -->
          <div class="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
            <div class="relative h-80 md:h-96">
              <img
                src="${idMeals.thumbnail ? idMeals.thumbnail : ""}"
                alt="${idMeals.name ? idMeals.name : ""}"
                class="w-full h-full object-cover"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
              ></div>
              <div class="absolute bottom-0 left-0 right-0 p-8">
                <div class="flex items-center gap-3 mb-3">
                  <span
                    class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full"
                    >${idMeals.category ? idMeals.category : ""}</span
                  >
              
                  ${
                    idMeals.area
                      ? `<span 
                         class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full"
                            >
                           ${idMeals.area}
                            </span>`
                      : ""
                  }

                 
                </div>
                <h1 class="text-3xl md:text-4xl font-bold text-white mb-2">
                 ${idMeals.name ? idMeals.name : ""}
                </h1>
                <div class="flex items-center gap-6 text-white/90">
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-clock"></i>
                    <span>30 min</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-utensils"></i>
                    <span id="hero-servings">${nutriMeals.servings ? nutriMeals.servings : ""}</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-fire"></i>
                    <span id="hero-calories">${nutriMeals.perServing.protein ? nutriMeals.perServing.protein : "0"} cal/serving</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-wrap gap-3 mb-8">
            <button
              id="log-meal-btn"
              class="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all"
              data-meal-id="${idMeals.id}"
            >
              <i class="fa-solid fa-clipboard-list"></i>
              <span>Log This Meal</span>
            </button>
          </div>

          <!-- Main Content Grid -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Left Column - Ingredients & Instructions -->
            <div class="lg:col-span-2 space-y-8">
              <!-- Ingredients -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-list-check text-emerald-600"></i>
                  Ingredients
                  <span class="text-sm font-normal text-gray-500 ml-auto"
                    >${idMeals.ingredients.length} items</span
                  >
                </h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                 ${ingredients ? ingredients : ""}
                </div>
              </div>
              <!-- Instructions -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-shoe-prints text-emerald-600"></i>
                  Instructions
                </h2>
                <div class="space-y-4">
                   ${instructions ? instructions : ""}
                </div>
              </div>

              <!-- Video Section -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-video text-red-500"></i>
                  Video Tutorial
                </h2>
                <div
                  class="relative aspect-video rounded-xl overflow-hidden bg-gray-100"
                >
                  <iframe
                  ${videoId ? `src="https://www.youtube.com/embed/${videoId}"` : ""}
                    class="absolute inset-0 w-full h-full"
                    frameborder="0"
                    allow="
                      accelerometer;
                      autoplay;
                      clipboard-write;
                      encrypted-media;
                      gyroscope;
                      picture-in-picture;
                    "
                    allowfullscreen
                  >
                  </iframe>
                </div>
              </div>
            </div>

            <!-- Right Column - Nutrition -->
            <div class="space-y-6">
              <!-- Nutrition Facts -->
              <div class="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-chart-pie text-emerald-600"></i>
                  Nutrition Facts
                </h2>
                <div id="nutrition-facts-container">
                  <p class="text-sm text-gray-500 mb-4">Per serving</p>

                  <div
                    class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl"
                  >
                    <p class="text-sm text-gray-600">Calories per serving</p>
                    <p class="text-4xl font-bold text-emerald-600">${nutriMeals.perServing.calories ? nutriMeals.perServing.calories : "0"}</p>
                    <p class="text-xs text-gray-500 mt-1">Total: ${nutriMeals.totals.calories ? nutriMeals.totals.calories : "0"} cal</p>
                  </div>

                  <div class="space-y-4">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                        <span class="text-gray-700">Protein</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutriMeals.perServing.protein ? nutriMeals.perServing.protein : "0"}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-emerald-500 h-2 rounded-full"
                        style="width: ${Math.min((nutriMeals.perServing.protein / 50) * 100, 100)}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-blue-500"></div>
                        <span class="text-gray-700">Carbs</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutriMeals.perServing.carbs ? nutriMeals.perServing.carbs : "0"}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-blue-500 h-2 rounded-full"
                        style="width: ${Math.min((nutriMeals.perServing.carbs / 300) * 100, 100)}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-purple-500"></div>
                        <span class="text-gray-700">Fat</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutriMeals.perServing.fat ? nutriMeals.perServing.fat : "0"}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-purple-500 h-2 rounded-full"
                        style="width: ${Math.min((nutriMeals.perServing.fat / 70) * 100, 100)}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-orange-500"></div>
                        <span class="text-gray-700">Fiber</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutriMeals.perServing.fiber ? nutriMeals.perServing.fiber : "0"}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-orange-500 h-2 rounded-full"
                        style="width: ${Math.min((nutriMeals.perServing.fiber / 30) * 100, 100)}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-pink-500"></div>
                        <span class="text-gray-700">Sugar</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutriMeals.perServing.sugar ? nutriMeals.perServing.sugar : "0"}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-pink-500 h-2 rounded-full"
                        style="width: ${Math.min((nutriMeals.perServing.sugar / 50) * 100, 100)}%"
                      ></div>
                    </div>
                  </div>

                  <div class="mt-6 pt-6 border-t border-gray-100">
                    <h3 class="text-sm font-semibold text-gray-900 mb-3">
                      Vitamins & Minerals (% Daily Value)
                    </h3>
                    <div class="grid grid-cols-2 gap-3 text-sm">
                      <div class="flex justify-between">
                        <span class="text-gray-600">Vitamin A</span>
                        <span class="font-medium">15%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Vitamin C</span>
                        <span class="font-medium">25%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Calcium</span>
                        <span class="font-medium">4%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Iron</span>
                        <span class="font-medium">12%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>`;

  if (cartona === "") {
    mealDetails.innerHTML = `<div class="flex flex-col items-center justify-center py-12 text-center">
    <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
    </div>
    <p class="text-gray-500 text-lg">No recipes found</p>
    <p class="text-gray-400 text-sm mt-2">Try searching for something else</p>
</div>`;
  } else {
    mealDetails.innerHTML = cartona;

    // variable to hold all meal dat to be used by foodlog
    loggedMeal = {
      id: idMeals.id,
      name: idMeals.name,
      serving: nutriMeals.servings,
      type: "Recipe",

      calories: nutriMeals.perServing.calories,
      protein: nutriMeals.perServing.protein,
      carbs: nutriMeals.perServing.carbs,
      fat: nutriMeals.perServing.fat,

     
    };
  }
}
/********************************************products section************************************************ */
// ------------------------------------------------------------------------------------------------------
// display all products categories

const productCategories = document.getElementById("product-categories");
export function displayAllProductsCategories() {
  let cartona = "";
  for (let i = 0; i < ProdCateogries.length; i++) {
    cartona += `     <button class="product-category-btn flex-shrink-0 px-5 py-3 bg-gradient-to-r ${getProductsCategoriesColor(ProdCateogries[i].id)} text-white rounded-xl font-semibold hover:shadow-lg transition-all"
            id="${ProdCateogries[i].id}"  >
                <i class="fa-solid fa-cookie mr-1.5"></i>${ProdCateogries[i].name}
              </button>`;
  }

  productCategories.innerHTML = cartona;
}

function getProductsCategoriesColor(catId) {
  let color = "";
  if (catId === "snacks") {
    color = "from-amber-500 to-orange-500";
  } else if (catId === "beverages") {
    color = "from-blue-500 to-cyan-500";
  } else if (catId === "dairies") {
    color = "from-purple-500 to-pink-500";
  } else if (catId === "snacks") {
    color = "from-purple-500 to-pink-500";
  } else if (catId === "dairies") {
    color = "from-sky-400 to-blue-500";
  } else if (catId === "cheeses") {
    color = "from-red-500 to-rose-500";
  } else if (catId === "yogurts") {
    color = "from-green-500 to-emerald-500";
  } else if (catId === "chocolates") {
    color = "from-amber-600 to-yellow-500";
  } else if (catId === "biscuits") {
    color = "from-red-600 to-rose-600";
  } else if (catId === "ice-creams") {
    color = "from-cyan-500 to-blue-600";
  } else if (catId === "breakfast-cereals") {
    color = "from-orange-500 to-red-500";
  } else {
    color = "from-amber-500 to-orange-500";
  }
  return color;
}
//-------------------------------------------------------------------------------------------------------------------------------
// display all products filtererd by category
const productsGrid = document.getElementById("products-grid");
export function displayProducts() {
  let cartona = "";
  for (let i = 0; i < products.length; i++) {
    cartona += `<div
                class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                data-barcode="${products[i].barcode ? products[i].barcode : ""}"
              >
                <div
                  class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
                >
                  <img
                    class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    src="${products[i].image ? products[i].image : ""}"
                    alt="${products[i].name ? products[i].name : ""}"
                    loading="lazy"
                  />

                  <!-- Nutri-Score Badge -->
                  <div
                    class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase"
                  >
                    Nutri-Score ${products[i].nutritionGrade ? products[i].nutritionGrade : ""}
                  </div>

                  <!-- NOVA Badge -->
                  <div
                    class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                    title="NOVA ${products[i].novaGroup ? products[i].novaGroup : ""}"
                  >
                    ${products[i].novaGroup ? products[i].novaGroup : ""}
                  </div>
                </div>

                <div class="p-4">
                  <p
                    class="text-xs text-emerald-600 font-semibold mb-1 truncate"
                  >
                    ${products[i].brand ? products[i].brand : ""}
                  </p>
                  <h3
                    class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors"
                  >
                    ${products[i].name ? products[i].name : ""}
                  </h3>

                  <div
                    class="flex items-center gap-3 text-xs text-gray-500 mb-3"
                  >
                    <span
                      ><i class="fa-solid fa-weight-scale mr-1"></i>250g</span
                    >
                    <span
                      ><i class="fa-solid fa-fire mr-1"></i>${products[i].nutrients.calories ? products[i].nutrients.calories : "0"} kcal/100g</span
                    >
                  </div>

                  <!-- Mini Nutrition -->
                  <div class="grid grid-cols-4 gap-1 text-center">
                    <div class="bg-emerald-50 rounded p-1.5">
                      <p class="text-xs font-bold text-emerald-700">${products[i].nutrients.protein ? products[i].nutrients.protein : "0"}g</p>
                      <p class="text-[10px] text-gray-500">Protein</p>
                    </div>
                    <div class="bg-blue-50 rounded p-1.5">
                      <p class="text-xs font-bold text-blue-700">${products[i].nutrients.carbs ? products[i].nutrients.carbs : "0"}g</p>
                      <p class="text-[10px] text-gray-500">Carbs</p>
                    </div>
                    <div class="bg-purple-50 rounded p-1.5">
                      <p class="text-xs font-bold text-purple-700">${products[i].nutrients.fat ? products[i].nutrients.fat : "0"}g</p>
                      <p class="text-[10px] text-gray-500">Fat</p>
                    </div>
                    <div class="bg-orange-50 rounded p-1.5">
                      <p class="text-xs font-bold text-orange-700">${products[i].nutrients.sugar ? products[i].nutrients.sugar : "0"}g</p>
                      <p class="text-[10px] text-gray-500">Sugar</p>
                    </div>
                  </div>
                </div>
              </div> `;
  }

  if (cartona === "") {
    productsGrid.innerHTML = `<div class="flex flex-col items-center justify-center py-12 text-center">
    <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
    </div>
    <p class="text-gray-500 text-lg">No products found</p>
    <p class="text-gray-400 text-sm mt-2">Try searching for something else</p>
</div>`;
  } else {
    productsGrid.innerHTML = cartona;
  }
}

//----------------------------------------------------------------------------------------------
//display products by barcode
export function displayProductsByBarcode() {
  let cartona = "";

  cartona = `<div
                class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                data-barcode="${barcodeProducts.barcode ? barcodeProducts.barcode : ""}"
              >
                <div
                  class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
                >
                  <img
                    class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    src="${barcodeProducts.image ? barcodeProducts.image : ""}"
                    alt="${barcodeProducts.name ? barcodeProducts.name : ""}"
                    loading="lazy"
                  />

                  <!-- Nutri-Score Badge -->
                  <div
                    class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase"
                  >
                    Nutri-Score ${barcodeProducts.nutritionGrade ? barcodeProducts.nutritionGrade : ""}
                  </div>

                  <!-- NOVA Badge -->
                  <div
                    class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                    title="NOVA ${barcodeProducts.novaGroup ? barcodeProducts.novaGroup : ""}"
                  >
                    ${barcodeProducts.novaGroup ? barcodeProducts.novaGroup : ""}
                  </div>
                </div>

                <div class="p-4">
                  <p
                    class="text-xs text-emerald-600 font-semibold mb-1 truncate"
                  >
                    ${barcodeProducts.brand ? barcodeProducts.brand : ""}
                  </p>
                  <h3
                    class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors"
                  >
                    ${barcodeProducts.name ? barcodeProducts.name : ""}
                  </h3>

                  <div
                    class="flex items-center gap-3 text-xs text-gray-500 mb-3"
                  >
                    <span
                      ><i class="fa-solid fa-weight-scale mr-1"></i>250g</span
                    >
                    <span
                      ><i class="fa-solid fa-fire mr-1"></i>${barcodeProducts.nutrients.calories ? barcodeProducts.nutrients.calories : "0"} kcal/100g</span
                    >
                  </div>

                  <!-- Mini Nutrition -->
                  <div class="grid grid-cols-4 gap-1 text-center">
                    <div class="bg-emerald-50 rounded p-1.5">
                      <p class="text-xs font-bold text-emerald-700">${barcodeProducts.nutrients.protein ? barcodeProducts.nutrients.protein : "0"}g</p>
                      <p class="text-[10px] text-gray-500">Protein</p>
                    </div>
                    <div class="bg-blue-50 rounded p-1.5">
                      <p class="text-xs font-bold text-blue-700">${barcodeProducts.nutrients.carbs ? barcodeProducts.nutrients.carbs : "0"}g</p>
                      <p class="text-[10px] text-gray-500">Carbs</p>
                    </div>
                    <div class="bg-purple-50 rounded p-1.5">
                      <p class="text-xs font-bold text-purple-700">${barcodeProducts.nutrients.fat ? barcodeProducts.nutrients.fat : "0"}g</p>
                      <p class="text-[10px] text-gray-500">Fat</p>
                    </div>
                    <div class="bg-orange-50 rounded p-1.5">
                      <p class="text-xs font-bold text-orange-700">${barcodeProducts.nutrients.sugar ? barcodeProducts.nutrients.sugar : "0"}g</p>
                      <p class="text-[10px] text-gray-500">Sugar</p>
                    </div>
                  </div>
                </div>
              </div> `;

  if (cartona === "") {
    productsGrid.innerHTML = `<div class="flex flex-col items-center justify-center py-12 text-center">
    <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
    </div>
    <p class="text-gray-500 text-lg">No products found</p>
    <p class="text-gray-400 text-sm mt-2">Try searching for something else</p>
</div>`;
  } else {
    productsGrid.innerHTML = cartona;
  }
}
