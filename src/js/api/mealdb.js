// fetch data from api
/********************************************meal section************************************************ */
// -----------------------------------------------------------------------------------------------------------
//get all areas data
export let areas = [];
export async function getAreas() {
  try {
    let res = await fetch(`https://nutriplan-api.vercel.app/api/meals/areas`);
    let data = await res.json();
    areas = data.results;
  } catch (error) {
    alert("no data to show");
  }
}

// -----------------------------------------------------------------------------------------------------------
//get all cateogories data
export let categories = [];
export async function getCategories() {
  try {
    let res = await fetch(
      `https://nutriplan-api.vercel.app/api/meals/categories`,
    );
    let data = await res.json();
    categories = data.results;
  } catch (error) {
    alert("no data to show");
  }
}
// -----------------------------------------------------------------------------------------------------------
//get all 25 meals
export let meals = [];
export async function getMeals() {
  try {
    let res = await fetch(
      `https://nutriplan-api.vercel.app/api/meals/random?count=25`,
    );
    let data = await res.json();
    meals = data.results;
  } catch (error) {
    alert("no data to show");
  }
}

// -----------------------------------------------------------------------------------------------------------
//get all 25 meals filter by cateogry
export let categoryMeals = [];
export async function getMealsByCategory(cateogName) {
  try {
    let res = await fetch(
      `https://nutriplan-api.vercel.app/api/meals/filter?category=${cateogName}&page=1&limit=25`,
    );
    let data = await res.json();
    categoryMeals = data.results;
  } catch (error) {
    alert("no data to show");
  }
}
// -----------------------------------------------------------------------------------------------------------
//get all 25 meals filter by area
export let areaMeals = [];
export async function getMealsByArea(areaName) {
  try {
    let res = await fetch(
      `https://nutriplan-api.vercel.app/api/meals/filter?area=${areaName}&page=1&limit=25`,
    );
    let data = await res.json();
    areaMeals = data.results;
  } catch (error) {
    alert("no data to show");
  }
}

// -----------------------------------------------------------------------------------------------------------
//get  meals details filter by id
export let idMeals = {};
export async function getMealsById(id) {
  try {
    let res = await fetch(`https://nutriplan-api.vercel.app/api/meals/${id}`);
    let data = await res.json();
    idMeals = data.result;
  } catch (error) {
    alert("no data to show");
  }
}

// -----------------------------------------------------------------------------------------------------------
//get  meals nutrition by send meal content
export let nutriMeals = {};
export async function getNutriMeals(content) {
  try {
    let res = await fetch(
      "https://nutriplan-api.vercel.app/api/nutrition/analyze",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          "x-api-key": "bziDMsmtkypFWC1HJp7ic6hXhOcRLAqPEsvwivb1",
        },

        body: JSON.stringify(content),
      },
    );
    let data = await res.json();
    nutriMeals = data.data;
    
  } catch (error) {
    alert("no data to show");
  }
}
// -----------------------------------------------------------------------------------------------------------
//get searched meals 
export async function getSearchedMeals(searchValue) {
  try {
    let res = await fetch(
      `https://nutriplan-api.vercel.app/api/meals/search?q=${searchValue}&page=1&limit=25`
    );
    let data = await res.json();
    meals = data.results;
    
  } catch (error) {
    alert("no data to show");
  }
}
/********************************************products section************************************************ */
// -----------------------------------------------------------------------------------------------------------
//get all products categories
 export let ProdCateogries = [];
export async function getAllProductsCategories() {
  try {
    let res = await fetch(
      `https://nutriplan-api.vercel.app/api/products/categories`
    );
    let data = await res.json();
    ProdCateogries = data.results;
    
  } catch (error) {
    alert("no data to show");
  }
}

// -----------------------------------------------------------------------------------------------------------
//get all products filtererd by category
 export let products = [];
export async function getProductsByCategory(catId) {
  try {
    let res = await fetch(
      `https://nutriplan-api.vercel.app/api/products/category/${catId}`
    );
    let data = await res.json();
    products = data.results;
    
  } catch (error) {
    alert("no data to show");
  }
}
// -----------------------------------------------------------------------------------------------------------
//get searched products 

export async function getSearchedProducts(searchValue) {
  try {
    let res = await fetch(
      `https://nutriplan-api.vercel.app/api/products/search?q=${searchValue}&page=1&limit=24`
    );
    let data = await res.json();
    products = data.results;
    
  } catch (error) {
    alert("no data to show");
  }
}
// -----------------------------------------------------------------------------------------------------------
//get searched products by barcode
export let barcodeProducts={}

export async function getSearchedProductsByBarcode(searchValue) {
  try {
    let res = await fetch(
      `https://nutriplan-api.vercel.app/api/products/barcode/${searchValue}`
    );
    let data = await res.json();
    barcodeProducts = data.result;
    
  } catch (error) {
    alert("no data to show");
  }
}

