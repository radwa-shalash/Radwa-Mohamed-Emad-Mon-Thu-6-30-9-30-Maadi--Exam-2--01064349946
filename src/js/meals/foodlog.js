// ---------------------------------------------------------------------------------

const foodLogKey = "foodLog";
// store daily goals
const dailyGoals = {
  calories: 2000,
  protein: 50,
  carbs: 250,
  fat: 65,
};

// ---------------------------------------------------------------------------------
// get today date
function getTodayKey() {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

// ---------------------------------------------------------------------------------
// store meal in local storage when user clicked log meal btn

export function logMeal(meal) {
  const foodLog = getFoodLog();

  const today = getTodayKey();

  if (!foodLog[today]) {
    foodLog[today] = [];
  }

  let loggedMeal = {
    id: meal.id,
    name: meal.name,
    serving: meal.serving,
    type: meal.type,
    calories: meal.calories,
    protein: meal.protein,
    carbs: meal.carbs,
    fat: meal.fat,

    time: new Date().toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
    }),
  };

  foodLog[today].push(loggedMeal);

  localStorage.setItem(foodLogKey, JSON.stringify(foodLog));
}

// ---------------------------------------------------------------------------------
// get all foodlog from local storage
function getFoodLog() {
  return JSON.parse(localStorage.getItem(foodLogKey)) || {};
}
// ---------------------------------------------------------------------------------
// get today meals from local storage
function getTodayMeals() {
  let foodLog = getFoodLog();
  let today = getTodayKey();

  return foodLog[today] || [];
}

// ---------------------------------------------------------------------------------
// calculate today Nutrition of meals
function calculateDailyNutrition() {
  let meals = getTodayMeals();

  let total = {
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
  };

  for (let i = 0; i < meals.length; i++) {
    total.calories += Number(meals[i].calories);
    total.protein += Number(meals[i].protein);
    total.carbs += Number(meals[i].carbs);
    total.fat += Number(meals[i].fat);
  }

  return total;
}
//---------------------------------------------------------------------------------------
// get today Nutrition by percentage
function calculatePercentage(current, goal) {
  const percentage = (current / goal) * 100;

  return Math.min(percentage, 100);
}
//-------------------------------------------------------------------------------------------
// load it on progress bar
function displayDailyNutrition() {
  let nutrition = calculateDailyNutrition();

  // Calories
  let caloriesPercentage = calculatePercentage(
    nutrition.calories,
    dailyGoals.calories,
  );

  document.getElementById("calories-progress").style.width =
    `${caloriesPercentage}%`;

  document.getElementById("calories-text").textContent =
    `${nutrition.calories} / ${dailyGoals.calories} kcal`;

  // Protein
  let proteinPercentage = calculatePercentage(
    nutrition.protein,
    dailyGoals.protein,
  );

  document.getElementById("protein-progress").style.width =
    `${proteinPercentage}%`;

  document.getElementById("protein-text").textContent =
    `${nutrition.protein} / ${dailyGoals.protein} g`;

  // Carbs
  let carbsPercentage = calculatePercentage(nutrition.carbs, dailyGoals.carbs);

  document.getElementById("carbs-progress").style.width = `${carbsPercentage}%`;

  document.getElementById("carbs-text").textContent =
    `${nutrition.carbs} / ${dailyGoals.carbs} g`;

  // Fat
  let fatPercentage = calculatePercentage(nutrition.fat, dailyGoals.fat);

  document.getElementById("fat-progress").style.width = `${fatPercentage}%`;

  document.getElementById("fat-text").textContent =
    `${nutrition.fat} / ${dailyGoals.fat} g`;
}

//-------------------------------------------------------------------------------------------------
// display logged meals

function displayLoggedItems() {
  let meals = getTodayMeals();

  const clearFoodLog = document.getElementById("clear-foodlog");

  if (meals.length > 0) {
    clearFoodLog.style.display = "block";
  } else {
    clearFoodLog.style.display = "none";
  }

  let loggedItemsList = document.getElementById("logged-items-list");

  let loggedCount = document.getElementById("logged-count");

  loggedCount.textContent = `Logged Items (${meals.length})`;

  // found no meals
  if (meals.length === 0) {
    loggedItemsList.innerHTML = `
      <div class="text-center py-8 text-gray-500">

        <i
          class="fa-solid fa-utensils text-4xl mb-3 text-gray-300"
        ></i>

        <p class="font-medium">
          No meals logged today
        </p>

        <p class="text-sm">
          Add meals from the Meals page or scan products
        </p>

      </div>
    `;

    return;
  }

  let cartona = "";

  for (let i = 0; i < meals.length; i++) {
    cartona += `
      <div
        class="flex items-center justify-between
               bg-gray-50 rounded-xl p-4"
      >

        <!-- Meal Info -->
        <div class="flex items-center gap-4">

          <div
            class="w-12 h-12 rounded-xl
                   bg-blue-100
                   flex items-center justify-center"
          >
            <i
              class="fa-solid fa-bowl-food
                     text-blue-600 text-xl"
            ></i>
          </div>


          <div>

            <h5 class="font-semibold text-gray-900">
              ${meals[i].name ? meals[i].name : ""}
            </h5>

            <p class="text-sm text-gray-500">
            
              ${meals[i].type ? meals[i].type : "Meal"}
            </p>

            <p class="text-xs text-gray-400">
              ${meals[i].time}
            </p>

          </div>

        </div>


        <!-- Nutrition -->
        <div class="flex items-center gap-3">

          <div class="text-center">
            <p class="font-bold text-emerald-600">
              ${meals[i].calories}
            </p>

            <p class="text-xs text-gray-500">
              kcal
            </p>
          </div>


          <span
            class="px-3 py-1
                   bg-blue-50
                   text-blue-600
                   rounded-lg text-sm"
          >
            ${meals[i].protein}g P
          </span>


          <span
            class="px-3 py-1
                   bg-amber-50
                   text-amber-600
                   rounded-lg text-sm"
          >
            ${meals[i].carbs}g C
          </span>


          <span
            class="px-3 py-1
                   bg-purple-50
                   text-purple-600
                   rounded-lg text-sm"
          >
            ${meals[i].fat}g F
          </span>


          <button
            class="delete-foodlog text-gray-400
                   hover:text-red-500"
            data-index="${i}"
          >
            <i class="fa-solid fa-trash"></i>
          </button>

        </div>

      </div>
    `;
  }

  loggedItemsList.innerHTML = cartona;

  // Delete buttons
  let deleteButtons = document.querySelectorAll(".delete-foodlog");

  for (let i = 0; i < deleteButtons.length; i++) {
    deleteButtons[i].addEventListener("click", function () {
      const index = Number(this.getAttribute("data-index"));

      deleteFoodLogItem(index);
    });
  }
}

//--------------------------------------------------------------------------------------------

function deleteFoodLogItem(index) {
  const foodLog = getFoodLog();

  const today = getTodayKey();

  foodLog[today].splice(index, 1);

  localStorage.setItem(foodLogKey, JSON.stringify(foodLog));

  displayFoodLog();
}

//----------------------------------------------------------------------------------------------
// clear all today foodlog button
const clearFoodLog = document.getElementById("clear-foodlog");

clearFoodLog.addEventListener("click", function () {
  const foodLog = getFoodLog();

  const today = getTodayKey();

  foodLog[today] = [];

  localStorage.setItem(foodLogKey, JSON.stringify(foodLog));

  displayFoodLog();
});
//---------------------------------------------------------------------------------------------------------
// show date of today
function displayFoodLogDate() {
  let date = new Date();

  let formattedDate = date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  document.getElementById("foodlog-date").textContent = formattedDate;
}

// --------------------------------------------------------------------------------------------------------
// get date in aspecial format to used it in getting data from local srorage
function getDateKey(date) {
  let year = date.getFullYear();

  let month = String(date.getMonth() + 1).padStart(2, "0");

  let day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}
//-----------------------------------------------------------------------------------------------------------
//get calories and no of meals used through day along week
function getDayNutrition(date) {
  let foodLog = getFoodLog();

  let dateKey = getDateKey(date);

  let meals = foodLog[dateKey] || [];

  let calories = 0;

  for (let i = 0; i < meals.length; i++) {
    calories += Number(meals[i].calories) || 0;
  }

  return {
    calories: calories,
    mealCount: meals.length,
  };
}
//---------------------------------------------------------------------------------------------------------
// display meallog through week day by day
function displayWeeklyOverview() {
  let weeklyChart = document.getElementById("weekly-chart");

  let today = new Date();

  let cartona = `
    <div class="grid grid-cols-7 gap-2 w-full h-full p-4">
  `;

  for (let i = 6; i >= 0; i--) {
    let date = new Date(today);

    date.setDate(today.getDate() - i);

    let dayName = date.toLocaleDateString("en-US", {
      weekday: "short",
    });

    let dayData = getDayNutrition(date);
    let isToday;

    if (getDateKey(date) === getTodayKey()) {
      isToday = true;
    } else {
      isToday = false;
    }

    cartona += `

      <div
        class="
          flex flex-col
          items-center
          justify-center
          rounded-xl
          p-3
          ${isToday ? "bg-indigo-100" : ""}
        "
      >

        <span class="text-sm text-gray-500">
          ${dayName}
        </span>

        <span class="font-semibold text-gray-900">
          ${date.getDate()}
        </span>

        <span class="
          text-lg font-bold
          ${dayData.calories > 0 ? "text-emerald-600" : "text-gray-300"}
        ">
          ${dayData.calories}
        </span>

        <span class="text-xs text-gray-400">
          kcal
        </span>

        <span class="text-xs text-gray-400">
          ${dayData.items} items
        </span>

      </div>

    `;
  }

  cartona += `</div>`;

  weeklyChart.innerHTML = cartona;
}
//------------------------------------------------------------------------------------------------
// function call all the functions of foodlog page to load it
export function displayFoodLog() {
  displayFoodLogDate();

  displayDailyNutrition();

  displayLoggedItems();

  displayWeeklyOverview();
}
