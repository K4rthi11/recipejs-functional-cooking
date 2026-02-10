const RecipeApp = (() => {

  const recipes = [
    {
      id: 1,
      title: "Classic Spaghetti Carbonara",
      time: 25,
      difficulty: "easy",
      description: "Creamy Italian pasta dish.",
      ingredients: ["Pasta", "Eggs", "Cheese", "Pepper"],
      steps: [
        "Boil pasta",
        {
          text: "Prepare sauce",
          substeps: ["Beat eggs", "Add cheese"]
        },
        "Mix and serve"
      ]
    },
    {
      id: 2,
      title: "Chicken Tikka Masala",
      time: 45,
      difficulty: "medium",
      description: "Spiced creamy curry.",
      ingredients: ["Chicken", "Yogurt", "Spices", "Cream"],
      steps: [
        "Marinate chicken",
        {
          text: "Cook gravy",
          substeps: [
            "Heat oil",
            {
              text: "Add spices",
              substeps: ["Cumin", "Chili powder"]
            }
          ]
        },
        "Combine and cook"
      ]
    },
    {
      id: 3,
      title: "Homemade Croissants",
      time: 180,
      difficulty: "hard",
      description: "Buttery flaky pastry.",
      ingredients: ["Flour", "Butter", "Yeast", "Milk"],
      steps: ["Prepare dough", "Layer butter", "Bake"]
    },
    {
      id: 4,
      title: "Greek Salad",
      time: 15,
      difficulty: "easy",
      description: "Fresh salad with feta.",
      ingredients: ["Tomatoes", "Cucumber", "Feta", "Olives"],
      steps: ["Chop vegetables", "Mix dressing", "Combine"]
    },
    {
      id: 5,
      title: "Beef Wellington",
      time: 120,
      difficulty: "hard",
      description: "Beef wrapped in pastry.",
      ingredients: ["Beef", "Mushroom", "Pastry"],
      steps: ["Prepare beef", "Wrap pastry", "Bake"]
    },
    {
      id: 6,
      title: "Vegetable Stir Fry",
      time: 20,
      difficulty: "easy",
      description: "Quick veggie dish.",
      ingredients: ["Vegetables", "Soy sauce", "Oil"],
      steps: ["Heat pan", "Add vegetables", "Stir fry"]
    },
    {
      id: 7,
      title: "Pad Thai",
      time: 30,
      difficulty: "medium",
      description: "Thai noodles.",
      ingredients: ["Noodles", "Shrimp", "Sauce"],
      steps: ["Soak noodles", "Cook shrimp", "Mix"]
    },
    {
      id: 8,
      title: "Margherita Pizza",
      time: 60,
      difficulty: "medium",
      description: "Classic Italian pizza.",
      ingredients: ["Dough", "Tomato", "Cheese"],
      steps: ["Prepare dough", "Add toppings", "Bake"]
    }
  ];

  let currentFilter = "all";
  let currentSort = "none";

  const recipeContainer = document.querySelector("#recipe-container");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const sortButtons = document.querySelectorAll(".sort-btn");

  const applyFilter = list => {
    if (currentFilter === "quick") return list.filter(r => r.time <= 30);
    if (currentFilter === "all") return list;
    return list.filter(r => r.difficulty === currentFilter);
  };

  const applySort = list => {
    if (currentSort === "name") return [...list].sort((a,b)=>a.title.localeCompare(b.title));
    if (currentSort === "time") return [...list].sort((a,b)=>a.time - b.time);
    return list;
  };

  const renderSteps = (steps, level = 0) => {
    const cls = level === 0 ? "steps-list" : "substeps-list";
    let html = `<ol class="${cls}">`;
    steps.forEach(step => {
      if (typeof step === "string") {
        html += `<li>${step}</li>`;
      } else {
        html += `<li>${step.text}`;
        html += renderSteps(step.substeps, level + 1);
        html += `</li>`;
      }
    });
    html += `</ol>`;
    return html;
  };

  const createCard = r => `
    <div class="recipe-card">
      <h3>${r.title}</h3>
      <div class="recipe-meta">
        <span>⏱️ ${r.time} min</span>
        <span class="difficulty ${r.difficulty}">${r.difficulty}</span>
      </div>
      <p>${r.description}</p>

      <div class="card-actions">
        <button class="toggle-btn" data-id="${r.id}" data-type="steps">Show Steps</button>
        <button class="toggle-btn" data-id="${r.id}" data-type="ingredients">Show Ingredients</button>
      </div>

      <div class="ingredients-container" data-id="${r.id}">
        <ul>${r.ingredients.map(i => `<li>${i}</li>`).join("")}</ul>
      </div>

      <div class="steps-container" data-id="${r.id}">
        ${renderSteps(r.steps)}
      </div>
    </div>
  `;

  const updateDisplay = () => {
    let list = applyFilter(recipes);
    list = applySort(list);
    recipeContainer.innerHTML = list.map(createCard).join("");
  };

  recipeContainer.addEventListener("click", e => {
    if (!e.target.classList.contains("toggle-btn")) return;
    const id = e.target.dataset.id;
    const type = e.target.dataset.type;
    const box = document.querySelector(`.${type}-container[data-id="${id}"]`);
    box.classList.toggle("visible");
  });

  filterButtons.forEach(b => b.onclick = () => {
    currentFilter = b.dataset.filter;
    filterButtons.forEach(x => x.classList.remove("active"));
    b.classList.add("active");
    updateDisplay();
  });

  sortButtons.forEach(b => b.onclick = () => {
    currentSort = b.dataset.sort;
    sortButtons.forEach(x => x.classList.remove("active"));
    b.classList.add("active");
    updateDisplay();
  });

  return { init: updateDisplay };

})();

RecipeApp.init();
