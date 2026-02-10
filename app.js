// ============================================
// RECIPE DATA
// ============================================

const recipes = [
    {
        id: 1,
        title: "Classic Spaghetti Carbonara",
        time: 25,
        difficulty: "easy",
        description: "A creamy Italian pasta dish made with eggs, cheese, pancetta, and black pepper.",
        category: "pasta"
    },
    {
        id: 2,
        title: "Chicken Tikka Masala",
        time: 45,
        difficulty: "medium",
        description: "Tender chicken pieces in a creamy, spiced tomato sauce.",
        category: "curry"
    },
    {
        id: 3,
        title: "Homemade Croissants",
        time: 180,
        difficulty: "hard",
        description: "Buttery, flaky French pastries that require patience.",
        category: "baking"
    },
    {
        id: 4,
        title: "Greek Salad",
        time: 15,
        difficulty: "easy",
        description: "Fresh vegetables, feta cheese, and olives.",
        category: "salad"
    },
    {
        id: 5,
        title: "Beef Wellington",
        time: 120,
        difficulty: "hard",
        description: "Tender beef wrapped in puff pastry.",
        category: "meat"
    },
    {
        id: 6,
        title: "Vegetable Stir Fry",
        time: 20,
        difficulty: "easy",
        description: "Quick stir-fried vegetables in savory sauce.",
        category: "vegetarian"
    },
    {
        id: 7,
        title: "Pad Thai",
        time: 30,
        difficulty: "medium",
        description: "Thai rice noodles with shrimp and peanuts.",
        category: "noodles"
    },
    {
        id: 8,
        title: "Margherita Pizza",
        time: 60,
        difficulty: "medium",
        description: "Classic pizza with mozzarella and basil.",
        category: "pizza"
    }
];

// ============================================
// STATE
// ============================================

let currentFilter = "all";
let currentSort = "none";

// ============================================
// DOM
// ============================================

const recipeContainer = document.querySelector("#recipe-container");
const filterButtons = document.querySelectorAll(".filter-btn");
const sortButtons = document.querySelectorAll(".sort-btn");

// ============================================
// PURE FILTER FUNCTIONS
// ============================================

const filterByDifficulty = (recipes, level) =>
    recipes.filter(r => r.difficulty === level);

const filterByTime = (recipes, max) =>
    recipes.filter(r => r.time <= max);

const applyFilter = (recipes, filter) => {
    switch (filter) {
        case "easy": return filterByDifficulty(recipes, "easy");
        case "medium": return filterByDifficulty(recipes, "medium");
        case "hard": return filterByDifficulty(recipes, "hard");
        case "quick": return filterByTime(recipes, 30);
        default: return recipes;
    }
};

// ============================================
// PURE SORT FUNCTIONS
// ============================================

const sortByName = (recipes) =>
    [...recipes].sort((a, b) => a.title.localeCompare(b.title));

const sortByTime = (recipes) =>
    [...recipes].sort((a, b) => a.time - b.time);

const applySort = (recipes, sort) => {
    switch (sort) {
        case "name": return sortByName(recipes);
        case "time": return sortByTime(recipes);
        default: return recipes;
    }
};

// ============================================
// RENDER
// ============================================

const createRecipeCard = (recipe) => `
    <div class="recipe-card">
        <h3>${recipe.title}</h3>
        <div class="recipe-meta">
            <span>⏱️ ${recipe.time} min</span>
            <span class="difficulty ${recipe.difficulty}">
                ${recipe.difficulty}
            </span>
        </div>
        <p>${recipe.description}</p>
    </div>
`;

const renderRecipes = (list) => {
    recipeContainer.innerHTML = list.map(createRecipeCard).join("");
};

// ============================================
// UPDATE DISPLAY
// ============================================

const updateDisplay = () => {
    let result = applyFilter(recipes, currentFilter);
    result = applySort(result, currentSort);
    renderRecipes(result);
};

// ============================================
// UI HELPERS
// ============================================

const updateActiveButtons = () => {
    filterButtons.forEach(btn =>
        btn.classList.toggle("active", btn.dataset.filter === currentFilter)
    );
    sortButtons.forEach(btn =>
        btn.classList.toggle("active", btn.dataset.sort === currentSort)
    );
};

// ============================================
// EVENT HANDLERS
// ============================================

const handleFilterClick = (e) => {
    currentFilter = e.target.dataset.filter;
    updateActiveButtons();
    updateDisplay();
};

const handleSortClick = (e) => {
    currentSort = e.target.dataset.sort;
    updateActiveButtons();
    updateDisplay();
};

// ============================================
// INIT
// ============================================

filterButtons.forEach(btn => btn.addEventListener("click", handleFilterClick));
sortButtons.forEach(btn => btn.addEventListener("click", handleSortClick));

updateDisplay();
