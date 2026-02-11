const RecipeApp = (() => {
'use strict';

const recipes = [
  { id:1, title:"Spaghetti Carbonara", time:25, difficulty:"easy",
    description:"Classic creamy Italian pasta.",
    ingredients:["Pasta","Eggs","Cheese","Pepper"] },

  { id:2, title:"Chicken Tikka Masala", time:45, difficulty:"medium",
    description:"Spiced Indian curry.",
    ingredients:["Chicken","Yogurt","Spices"] },

  { id:3, title:"Homemade Croissants", time:180, difficulty:"hard",
    description:"Flaky French pastry.",
    ingredients:["Flour","Butter","Yeast"] },

  { id:4, title:"Greek Salad", time:15, difficulty:"easy",
    description:"Fresh vegetable salad.",
    ingredients:["Tomato","Cucumber","Feta"] },

  { id:5, title:"Beef Wellington", time:120, difficulty:"hard",
    description:"Tender beef wrapped in pastry.",
    ingredients:["Beef","Mushroom","Pastry"] },

  { id:6, title:"Vegetable Stir Fry", time:20, difficulty:"easy",
    description:"Quick mixed vegetable dish.",
    ingredients:["Carrot","Broccoli","Soy Sauce"] },

  { id:7, title:"Pad Thai", time:30, difficulty:"medium",
    description:"Thai rice noodles with peanuts.",
    ingredients:["Noodles","Peanuts","Shrimp"] },

  { id:8, title:"Margherita Pizza", time:60, difficulty:"medium",
    description:"Classic Italian pizza.",
    ingredients:["Flour","Tomato","Mozzarella"] }
];

let currentFilter = "all";
let currentSort = "none";
let searchQuery = "";
let favorites = JSON.parse(localStorage.getItem("recipeFavorites")) || [];
let debounceTimer;

const recipeContainer = document.querySelector("#recipe-container");
const filterButtons = document.querySelectorAll(".filter-btn");
const sortButtons = document.querySelectorAll(".sort-btn");
const searchInput = document.querySelector("#search-input");
const clearBtn = document.querySelector("#clear-search");
const recipeCount = document.querySelector("#recipe-count");

const filterBySearch = (list, query) => {
  if (!query) return list;
  const lower = query.toLowerCase();
  return list.filter(r =>
    r.title.toLowerCase().includes(lower) ||
    r.description.toLowerCase().includes(lower) ||
    r.ingredients.some(i => i.toLowerCase().includes(lower))
  );
};

const filterFavorites = list =>
  list.filter(r => favorites.includes(r.id));

const applyFilter = list => {
  if (currentFilter === "favorites") return filterFavorites(list);
  if (currentFilter === "quick") return list.filter(r => r.time <= 30);
  if (currentFilter === "all") return list;
  return list.filter(r => r.difficulty === currentFilter);
};

const applySort = list => {
  if (currentSort === "name") return [...list].sort((a,b)=>a.title.localeCompare(b.title));
  if (currentSort === "time") return [...list].sort((a,b)=>a.time - b.time);
  return list;
};

const updateCounter = (showing,total) => {
  recipeCount.textContent = `Showing ${showing} of ${total} recipes`;
};

const createCard = r => {
  const isFav = favorites.includes(r.id);
  return `
  <div class="recipe-card">
    <button class="favorite-btn" data-id="${r.id}">
      ${isFav ? "❤️" : "🤍"}
    </button>
    <h3>${r.title}</h3>
    <p>${r.description}</p>
    <p>⏱ ${r.time} min | ${r.difficulty}</p>
  </div>
  `;
};

const updateDisplay = () => {
  let list = filterBySearch(recipes, searchQuery);
  list = applyFilter(list);
  list = applySort(list);
  updateCounter(list.length, recipes.length);
  recipeContainer.innerHTML = list.map(createCard).join("");
};

const saveFavorites = () => {
  localStorage.setItem("recipeFavorites", JSON.stringify(favorites));
};

const toggleFavorite = id => {
  id = parseInt(id);
  if (favorites.includes(id)) {
    favorites = favorites.filter(f => f !== id);
  } else {
    favorites.push(id);
  }
  saveFavorites();
  updateDisplay();
};

recipeContainer.addEventListener("click", e => {
  if (e.target.classList.contains("favorite-btn")) {
    toggleFavorite(e.target.dataset.id);
  }
});

filterButtons.forEach(btn =>
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    updateDisplay();
  })
);

sortButtons.forEach(btn =>
  btn.addEventListener("click", () => {
    currentSort = btn.dataset.sort;
    sortButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    updateDisplay();
  })
);

searchInput.addEventListener("input", e => {
  clearTimeout(debounceTimer);
  clearBtn.style.display = e.target.value ? "block" : "none";
  debounceTimer = setTimeout(() => {
    searchQuery = e.target.value;
    updateDisplay();
  },300);
});

clearBtn.addEventListener("click", () => {
  searchInput.value = "";
  searchQuery = "";
  clearBtn.style.display = "none";
  updateDisplay();
});

return { init: updateDisplay };

})();

RecipeApp.init();
