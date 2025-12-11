const recipeBtn = document.getElementById("try-another-recipe");
const mealTitle = document.getElementById("receipt-title-name");
const mealDesc = document.getElementById("receipt-desc");
const reviewRating = document.getElementById("current-meal-rate");
const reviewQuantity = document.getElementById("current-reviews");
const preparationTime = document.getElementById("meal-prepration-time");
const cookingTime = document.getElementById("meal-cooking-time");
const servingQuantity = document.getElementById("meal-serving-quantity");
const ingredients = document.getElementById("ingredients");
const instructions = document.getElementById("instructions");
const mealImage = document.querySelector(".recipe-img img");
const badges = document.querySelectorAll(".badge");
const extendedPreparation = document.getElementById("extended-preparation");
const calories = document.getElementById("calories");
const protein = document.getElementById("protein");
const carbohydrates = document.getElementById("carbohydrates");
const fat = document.getElementById("fat");
const fiber = document.getElementById("fiber");
const sodium = document.getElementById("sodium");
const chefTips = document.getElementById("chef");

var currentRecipeIndex = 0;
let recipes = [];
seed();
UpdateMeal();

function GetRandomMeal() {
  if (recipes.length <= 1) return recipes[0];

  var randomRecipeIndex;

  do {
    randomRecipeIndex = Math.floor(Math.random() * recipes.length);
  } while (currentRecipeIndex === randomRecipeIndex);

  currentRecipeIndex = randomRecipeIndex;
  return recipes[randomRecipeIndex];
}

function ChangeReview(recipe) {
  reviewRating.innerHTML = `${recipe.reviewRating}`;
  reviewQuantity.innerHTML = `(${recipe.reviewQuantity} reviews)`;
}
function ChangeSummary(recipe) {
  preparationTime.innerHTML = `${recipe.preparationTime} min`;
  cookingTime.innerHTML = `${recipe.cookingTime} min`;
  servingQuantity.innerHTML = `${recipe.servingQuantity} people`;
}
function UpdateMealInfo(recipe) {
  ChangeReview(recipe);
  ChangeSummary(recipe);
  mealImage.src = recipe.img;
}

function ChangeTitleandBadges(recipe) {
  badges[0].innerHTML = recipe.badges.firstBadgeTitle;
  badges[1].innerHTML = recipe.badges.secondBadgeTitle;
  mealTitle.innerHTML = recipe.title;
  mealDesc.innerHTML = recipe.desc;

  if (recipe.cookingTime > 45) {
    extendedPreparation.classList.replace("d-none", "d-block");
  } else {
    extendedPreparation.classList.replace("d-block", "d-none");
  }
}
function ChangeIngredients(recipe) {
  var ingredientItem = "";
  for (var i = 0; i < recipe.ingredients.length; i++) {
    ingredientItem += `<div class="ingredient-item d-flex gap-2">
                          <div
                            class="ingredients-item-icon rounded-circle d-flex bg-orange-500 align-items-center justify-content-center"
                          >
                            <span class="text-white">${i + 1}</span>
                          </div>
                          <p class="text-gray-700"> ${recipe.ingredients[i]}</p>
                        </div>`;
  }
  ingredients.innerHTML = ingredientItem;
}

function ChangeInstructions(recipe) {
  var instructionItems = "";
  for (var i = 0; i < recipe.instructions.length; i++) {
    instructionItems += `  <div class="instructions-item d-flex gap-3 mb-4">
                          <div
                            class="instructions-item-icon flex-shrink-0 rounded-4 d-flex bg-orange-500 align-items-center justify-content-center"
                          >
                            <span class="text-white fs-5">${i + 1}</span>
                          </div>
                          <span class="text-gray-700 pt-2">
                            ${recipe.instructions[i]}
                          </span>
                        </div>`;
  }
  instructions.innerHTML = instructionItems;
}

function UpdateNutrition(recipe) {
  calories.innerHTML = recipe.nutrition.calories;
  protein.innerHTML = recipe.nutrition.protein;
  carbohydrates.innerHTML = recipe.nutrition.carbohydrates;
  fat.innerHTML = recipe.nutrition.fat;
  fiber.innerHTML = recipe.nutrition.fiber;
  sodium.innerHTML = recipe.nutrition.sodium;
}

function ChangeChefTips(recipe) {
  var chefTipsItems = "";
  for (var i = 0; i < recipe.chef.length; i++) {
    chefTipsItems += `    <div
                          class="chef-item d-flex gap-2 bg-amber-50 p-3 rounded-4 mb-3 border-amber-400"
                        >
                          <i
                            class="fa-solid fa-circle-check text-amber-600 fs-5 mt-2"
                          ></i>

                          <span class="text-gray-700">
                            ${recipe.chef[i]}
                          </span>
                        </div>`;
  }
  chefTips.innerHTML = chefTipsItems;
}
function UpdateMeal() {
  var recipe = GetRandomMeal();
  UpdateMealInfo(recipe);
  UpdateRecipe(recipe);
}

function UpdateRecipe(recipe) {
  ChangeTitleandBadges(recipe);
  ChangeIngredients(recipe);
  ChangeInstructions(recipe);
  UpdateNutrition(recipe);
  ChangeChefTips(recipe);
}

recipeBtn.addEventListener("click", function () {
  UpdateMeal();
});

function seed() {
  const data = [
    {
      title: "Greek Moussaka",
      desc: "Traditional layered eggplant casserole with lamb",
      reviewRating: 4.6,
      reviewQuantity: 278,
      img: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=800&q=80",
      preparationTime: 30,
      cookingTime: 40,
      servingQuantity: 4,
      badges: {
        firstBadgeTitle: "Intermediate",
        secondBadgeTitle: "Mediterranean",
      },
      ingredients: [
        "3 large eggplants, sliced",
        "500g ground lamb",
        "400g canned tomatoes",
        "1 onion, diced",
        "3 cloves garlic, minced",
        "500ml bechamel sauce",
        "100g parmesan cheese",
        "Cinnamon and oregano",
        "Olive oil",
        "Salt and pepper",
      ],
      instructions: [
        "Salt eggplant slices for 30 minutes, rinse and dry.",
        "Brush eggplants with oil and grill.",
        "Cook lamb with onion, garlic, tomatoes, and spices.",
        "Preheat oven and layer eggplant and meat sauce.",
        "Top with béchamel and parmesan.",
        "Bake 45 minutes and rest 15 minutes.",
        "Garnish with fresh parsley before serving.",
      ],
      nutrition: {
        calories: "580 kcal",
        protein: "26g",
        carbohydrates: "34g",
        fat: "38g",
        fiber: "6g",
        sodium: "820mg",
      },
      chef: [
        "Salt eggplant to remove bitterness",
        "Rest after baking for firm layers",
        "You can use beef instead of lamb",
        "Use fresh herbs for better aroma",
        "Grill eggplants lightly to enhance flavor",
      ],
    },

    {
      title: "Chicken Alfredo Pasta",
      desc: "Creamy fettuccine pasta with chicken and parmesan",
      reviewRating: 4.8,
      reviewQuantity: 412,
      img: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=800&q=80",
      preparationTime: 15,
      cookingTime: 60,
      servingQuantity: 3,
      badges: {
        firstBadgeTitle: "Easy",
        secondBadgeTitle: "Italian",
      },
      ingredients: [
        "250g fettuccine",
        "2 chicken breasts, sliced",
        "300ml heavy cream",
        "1 cup parmesan cheese",
        "2 cloves garlic",
        "Butter",
        "Salt & pepper",
        "Fresh parsley",
        "Olive oil",
      ],
      instructions: [
        "Cook pasta until al dente.",
        "Sear chicken slices in butter.",
        "Add garlic, cream, and parmesan.",
        "Simmer until thick.",
        "Mix pasta with sauce and serve.",
        "Garnish with parsley before serving.",
      ],
      nutrition: {
        calories: "720 kcal",
        protein: "42g",
        carbohydrates: "60g",
        fat: "32g",
        fiber: "3g",
        sodium: "780mg",
      },
      chef: [
        "Add pasta water to adjust sauce",
        "Sear chicken well for flavor",
        "Use freshly grated parmesan",
        "Do not overcook the pasta",
        "Cook sauce on low heat for creaminess",
      ],
    },

    {
      title: "Beef Tacos",
      desc: "Crispy tacos filled with seasoned beef and toppings",
      reviewRating: 4.9,
      reviewQuantity: 520,
      img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      preparationTime: 10,
      cookingTime: 15,
      servingQuantity: 4,
      badges: {
        firstBadgeTitle: "Easy",
        secondBadgeTitle: "Mexican",
      },
      ingredients: [
        "500g ground beef",
        "Taco seasoning",
        "Tortillas",
        "Lettuce",
        "Tomatoes",
        "Cheese",
        "Sour cream",
        "Avocado slices",
        "Onion",
        "Cilantro",
      ],
      instructions: [
        "Brown the beef and add seasoning.",
        "Warm tortillas.",
        "Assemble with toppings and serve.",
        "Add sour cream and avocado on top.",
        "Serve immediately while warm.",
        "Squeeze lime over tacos for extra flavor.",
      ],
      nutrition: {
        calories: "450 kcal",
        protein: "28g",
        carbohydrates: "35g",
        fat: "20g",
        fiber: "4g",
        sodium: "650mg",
      },
      chef: [
        "Toast tortillas for extra flavor",
        "Add lime for freshness",
        "Use fresh vegetables for best taste",
        "Serve tacos immediately after assembly",
        "Mix toppings evenly for consistent taste",
      ],
    },

    {
      title: "Pad Thai",
      desc: "Authentic Thai stir-fried noodles with shrimp",
      reviewRating: 4.7,
      reviewQuantity: 389,
      img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      preparationTime: 20,
      cookingTime: 10,
      servingQuantity: 2,
      badges: {
        firstBadgeTitle: "Intermediate",
        secondBadgeTitle: "Asian",
      },
      ingredients: [
        "Rice noodles",
        "Shrimp",
        "Tamarind paste",
        "Fish sauce",
        "Eggs",
        "Peanuts",
        "Beansprouts",
        "Garlic",
        "Spring onions",
        "Carrots",
      ],
      instructions: [
        "Soak noodles.",
        "Stir-fry garlic and shrimp.",
        "Add egg, noodles, sauces.",
        "Stir in peanuts and sprouts.",
        "Garnish with spring onions before serving.",
        "Serve with lime wedges on the side.",
      ],
      nutrition: {
        calories: "520 kcal",
        protein: "25g",
        carbohydrates: "62g",
        fat: "17g",
        fiber: "3g",
        sodium: "980mg",
      },
      chef: [
        "Do not overcook the noodles",
        "Use real tamarind for best flavor",
        "Toast peanuts lightly for aroma",
        "Serve immediately for best texture",
        "Add chili flakes for extra spice if desired",
      ],
    },

    {
      title: "Margherita Pizza",
      desc: "Classic Italian pizza with tomato, mozzarella, and basil",
      reviewRating: 4.9,
      reviewQuantity: 602,
      img: "https://images.unsplash.com/photo-1552611052-33e04de081de?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      preparationTime: 20,
      cookingTime: 15,
      servingQuantity: 2,
      badges: {
        firstBadgeTitle: "Intermediate",
        secondBadgeTitle: "Italian",
      },
      ingredients: [
        "Pizza dough",
        "Tomato sauce",
        "Fresh mozzarella",
        "Basil leaves",
        "Olive oil",
        "Garlic powder",
        "Salt",
        "Cornmeal",
        "Oregano",
      ],
      instructions: [
        "Stretch dough.",
        "Add sauce and cheese.",
        "Bake at high heat.",
        "Add basil after baking.",
        "Brush crust with olive oil before serving.",
        "Sprinkle oregano for extra flavor.",
      ],
      nutrition: {
        calories: "600 kcal",
        protein: "24g",
        carbohydrates: "72g",
        fat: "18g",
        fiber: "4g",
        sodium: "900mg",
      },
      chef: [
        "Use a pizza stone for best crust",
        "Do not overload with cheese",
        "Preheat oven well before baking",
        "Use fresh basil for aroma",
        "Stretch dough evenly for uniform baking",
      ],
    },

    {
      title: "Butter Chicken",
      desc: "Creamy Indian curry with tender chicken pieces",
      reviewRating: 4.8,
      reviewQuantity: 744,
      img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      preparationTime: 25,
      cookingTime: 50,
      servingQuantity: 4,
      badges: {
        firstBadgeTitle: "Intermediate",
        secondBadgeTitle: "Indian",
      },
      ingredients: [
        "Chicken thighs",
        "Tomato puree",
        "Cream",
        "Butter",
        "Garam masala",
        "Garlic",
        "Ginger",
        "Onion",
        "Cilantro",
        "Cumin",
      ],
      instructions: [
        "Marinate chicken.",
        "Cook in butter.",
        "Add tomato puree and spices.",
        "Simmer with cream.",
        "Garnish with cilantro before serving.",
        "Serve with naan or rice.",
      ],
      nutrition: {
        calories: "650 kcal",
        protein: "36g",
        carbohydrates: "28g",
        fat: "44g",
        fiber: "3g",
        sodium: "740mg",
      },
      chef: [
        "Use chicken thighs for juiciness",
        "Balance acidity with a bit of sugar",
        "Cook on low heat for tender meat",
        "Serve with naan or rice",
        "Adjust spices to taste",
      ],
    },

    {
      title: "Sushi Bowl",
      desc: "Deconstructed sushi with rice, salmon, and veggies",
      reviewRating: 4.6,
      reviewQuantity: 260,
      img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      preparationTime: 20,
      cookingTime: 10,
      servingQuantity: 2,
      badges: {
        firstBadgeTitle: "Easy",
        secondBadgeTitle: "Japanese",
      },
      ingredients: [
        "Sushi rice",
        "Salmon",
        "Soy sauce",
        "Cucumber",
        "Avocado",
        "Sesame seeds",
        "Pickled ginger",
        "Seaweed sheets",
        "Carrots",
        "Radish",
      ],
      instructions: [
        "Cook sushi rice.",
        "Slice vegetables and salmon.",
        "Assemble bowl and drizzle soy sauce.",
        "Top with sesame seeds.",
        "Add pickled ginger on the side.",
        "Garnish with seaweed strips before serving.",
      ],
      nutrition: {
        calories: "480 kcal",
        protein: "30g",
        carbohydrates: "55g",
        fat: "12g",
        fiber: "3g",
        sodium: "620mg",
      },
      chef: [
        "Use fresh sushi-grade fish",
        "Add seaweed for extra flavor",
        "Do not overcook rice",
        "Serve chilled for best taste",
        "Arrange ingredients aesthetically for presentation",
      ],
    },
  ];

  for (let i = 0; i < data.length; i++) {
    recipes.push(data[i]);
  }
}
