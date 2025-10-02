// Recipe Data
const recipes = {
  kiribath: {
    title: "Milk Rice (Kiribath)",
    image: "https://www.themealdb.com/images/media/meals/xqwwpy1483908697.jpg",
    ingredients: [
      "2 cups rice",
      "4 cups coconut milk",
      "1 tsp salt"
    ],
    steps: [
      "Wash the rice and add to a pot with water.",
      "Cook until rice is almost done.",
      "Add coconut milk and salt, simmer until thick.",
      "Flatten in a tray and cut into diamond shapes."
    ],
    nutrition: { Calories: 350, Protein: "6g", Carbs: "70g", Fat: "8g" }
  },
  dhal: {
    title: "Dhal Curry (Parippu)",
    image: "https://www.themealdb.com/images/media/meals/wai9bw1619788844.jpg",
    ingredients: ["1 cup red lentils", "1 onion", "1 tomato", "Curry leaves", "Spices", "Coconut milk"],
    steps: [
      "Wash and boil lentils until soft.",
      "Fry onion, curry leaves, spices.",
      "Add tomato and cook.",
      "Mix with lentils, add coconut milk, simmer."
    ],
    nutrition: { Calories: 250, Protein: "12g", Carbs: "40g", Fat: "6g" }
  },
  chicken: {
    title: "Chicken Curry",
    image: "https://www.themealdb.com/images/media/meals/uwxqwy1483389553.jpg",
    ingredients: ["500g chicken", "Curry powder", "Onion", "Garlic", "Ginger", "Coconut milk"],
    steps: [
      "Marinate chicken with spices.",
      "Fry onion, garlic, ginger.",
      "Add chicken and cook.",
      "Pour in coconut milk and simmer until done."
    ],
    nutrition: { Calories: 450, Protein: "35g", Carbs: "15g", Fat: "25g" }
  },
  roti: {
    title: "Vegetable Roti",
    image: "https://www.themealdb.com/images/media/meals/qxytrx1511304021.jpg",
    ingredients: ["Flour", "Coconut", "Potato", "Carrot", "Green chilies", "Spices"],
    steps: [
      "Prepare dough with flour and coconut.",
      "Cook vegetable filling with spices.",
      "Stuff filling into dough, fold and cook on pan."
    ],
    nutrition: { Calories: 300, Protein: "8g", Carbs: "55g", Fat: "10g" }
  },
  lassi: {
    title: "Mango Lassi",
    image: "https://www.themealdb.com/images/media/meals/wuvryu1468232995.jpg",
    ingredients: ["1 cup mango pulp", "1 cup yogurt", "2 tbsp sugar", "Ice cubes"],
    steps: [
      "Blend mango pulp, yogurt, and sugar.",
      "Add ice cubes and blend again.",
      "Serve chilled."
    ],
    nutrition: { Calories: 180, Protein: "5g", Carbs: "35g", Fat: "3g" }
  },
  avocado_toast: {
    title: "Avocado Toast with Egg",
    image: "https://via.placeholder.com/300x200.png?text=Avocado+Toast",
    ingredients: ["1 slice whole-grain toast", "1/2 avocado", "1 egg", "Salt and pepper to taste"],
    steps: [
      "Toast the bread.",
      "Mash the avocado and spread on the toast.",
      "Cook the egg to your liking (fried or poached) and place it on top.",
      "Season with salt and pepper."
    ],
    nutrition: { Calories: 250, Protein: "10g", Carbs: "25g", Fat: "15g" }
  },
  yogurt_parfait: {
    title: "Greek Yogurt Parfait",
    image: "https://via.placeholder.com/300x200.png?text=Greek+Yogurt",
    ingredients: ["1 cup Greek yogurt", "1/2 cup mixed berries", "1/4 cup granola"],
    steps: [
      "In a glass, layer yogurt, berries, and granola.",
      "Repeat the layers until the glass is full.",
      "Serve immediately or chill for later."
    ],
    nutrition: { Calories: 300, Protein: "20g", Carbs: "35g", Fat: "10g" }
  },
  kurakkan_porridge: {
    title: "Kurakkan Porridge",
    image: "https://via.placeholder.com/300x200.png?text=Kurakkan+Porridge",
    ingredients: ["1/2 cup finger millet flour (kurakkan)", "2 cups water", "1/2 cup coconut milk", "Jaggery or honey to taste"],
    steps: [
      "Mix millet flour with water until smooth.",
      "Bring to a boil, stirring constantly.",
      "Add coconut milk and jaggery, and simmer until thick.",
      "Serve warm."
    ],
    nutrition: { Calories: 280, Protein: "8g", Carbs: "50g", Fat: "5g" }
  },
  oatmeal: {
    title: "Oatmeal with Almonds and Banana",
    image: "https://via.placeholder.com/300x200.png?text=Oatmeal",
    ingredients: ["1/2 cup rolled oats", "1 cup milk or water", "1/2 banana, sliced", "1/4 cup almonds"],
    steps: [
      "Cook oats with milk or water until creamy.",
      "Top with sliced banana and almonds.",
      "Serve warm."
    ],
    nutrition: { Calories: 320, Protein: "12g", Carbs: "45g", Fat: "10g" }
  },
  omelette: {
    title: "Spinach and Feta Omelette",
    image: "https://via.placeholder.com/300x200.png?text=Omelette",
    ingredients: ["2 eggs", "1/2 cup spinach", "1/4 cup crumbled feta cheese", "1 tsp olive oil"],
    steps: [
      "Whisk eggs with salt and pepper.",
      "Heat oil in a pan and add spinach; cook until wilted.",
      "Pour in eggs and cook until set.",
      "Sprinkle feta cheese on top before folding."
    ],
    nutrition: { Calories: 270, Protein: "18g", Carbs: "5g", Fat: "20g" }
  },
  chicken_stirfry: {
    title: "Quick Chicken Stir-fry",
    image: "https://via.placeholder.com/300x200.png?text=Chicken+Stir-fry",
    ingredients: ["200g chicken breast", "1 cup mixed vegetables", "2 tbsp soy sauce", "1 tbsp olive oil", "1/2 cup brown rice"],
    steps: [
      "Slice chicken and vegetables.",
      "Stir-fry chicken in oil until cooked.",
      "Add vegetables and stir-fry for 3-5 minutes.",
      "Add soy sauce and serve over brown rice."
    ],
    nutrition: { Calories: 400, Protein: "30g", Carbs: "45g", Fat: "10g" }
  },
  quinoa_salad: {
    title: "Quinoa Salad with Black Beans",
    image: "https://via.placeholder.com/300x200.png?text=Quinoa+Salad",
    ingredients: ["1 cup cooked quinoa", "1/2 cup black beans", "1/2 cup corn", "1/4 red onion, diced", "Lime juice"],
    steps: [
      "Combine all ingredients in a bowl.",
      "Mix with a dressing of lime juice and olive oil.",
      "Serve chilled."
    ],
    nutrition: { Calories: 320, Protein: "14g", Carbs: "50g", Fat: "8g" }
  },
  salmon: {
    title: "Grilled Salmon with Asparagus",
    image: "https://via.placeholder.com/300x200.png?text=Grilled+Salmon",
    ingredients: ["1 salmon fillet", "1 bunch asparagus", "1 tbsp olive oil", "Lemon wedges"],
    steps: [
      "Season salmon and asparagus with salt and pepper.",
      "Grill salmon and asparagus until cooked.",
      "Squeeze fresh lemon juice on top before serving."
    ],
    nutrition: { Calories: 450, Protein: "30g", Carbs: "10g", Fat: "30g" }
  },
  lentil_soup: {
    title: "Lentil and Vegetable Soup",
    image: "https://via.placeholder.com/300x200.png?text=Lentil+Soup",
    ingredients: ["1 cup lentils", "1 onion, chopped", "2 carrots, sliced", "2 celery stalks, sliced", "4 cups vegetable broth"],
    steps: [
      "Sauté onion, carrots, and celery in a pot.",
      "Add lentils and broth; bring to a boil.",
      "Reduce heat and simmer until lentils are tender."
    ],
    nutrition: { Calories: 280, Protein: "15g", Carbs: "45g", Fat: "4g" }
  },
  saag_paneer: {
    title: "Saag Paneer",
    image: "https://via.placeholder.com/300x200.png?text=Saag+Paneer",
    ingredients: ["200g paneer cubes", "2 cups spinach", "1 onion, chopped", "Ginger-garlic paste", "Spices"],
    steps: [
      "Blend spinach to a smooth paste.",
      "Fry paneer cubes until golden.",
      "Sauté onion and ginger-garlic paste with spices.",
      "Add spinach paste and paneer, simmer until flavors combine."
    ],
    nutrition: { Calories: 380, Protein: "20g", Carbs: "15g", Fat: "25g" }
  },
  kurakkan_thalapa: {
    title: "Kurakkan Thalapa",
    image: "https://via.placeholder.com/300x200.png?text=Kurakkan+Thalapa",
    ingredients: ["2 cups finger millet flour (kurakkan)", "Water", "Salt"],
    steps: [
      "Boil water with salt.",
      "Gradually add millet flour while stirring vigorously to form a dough.",
      "Knead the dough and shape into a ball.",
      "Serve warm with a spicy curry."
    ],
    nutrition: { Calories: 300, Protein: "8g", Carbs: "60g", Fat: "2g" }
  },
  kadhai_murghi: {
    title: "Kadhai Murghi",
    image: "https://via.placeholder.com/300x200.png?text=Kadhai+Murghi",
    ingredients: ["500g chicken pieces", "2 onions, sliced", "2 tomatoes, chopped", "Ginger-garlic paste", "Bell peppers", "Spices"],
    steps: [
      "Sauté onions, ginger, and garlic.",
      "Add chicken and cook until browned.",
      "Add tomatoes, bell peppers, and spices; simmer until a thick gravy forms."
    ],
    nutrition: { Calories: 420, Protein: "35g", Carbs: "15g", Fat: "20g" }
  },
  tofu_stirfry: {
    title: "Broccoli and Tofu Stir-fry",
    image: "https://via.placeholder.com/300x200.png?text=Tofu+Stir-fry",
    ingredients: ["200g firm tofu", "1 cup broccoli florets", "2 tbsp soy sauce", "1 tbsp cornstarch", "Sesame oil"],
    steps: [
      "Press and cut tofu into cubes.",
      "Coat tofu in cornstarch and pan-fry until crispy.",
      "Stir-fry broccoli until tender-crisp.",
      "Add tofu and soy sauce; cook for a minute."
    ],
    nutrition: { Calories: 280, Protein: "20g", Carbs: "20g", Fat: "15g" }
  },
  sweet_potato_curry: {
    title: "Chicken and Sweet Potato Curry",
    image: "https://via.placeholder.com/300x200.png?text=Chicken+Curry",
    ingredients: ["300g chicken pieces", "1 large sweet potato", "1 can coconut milk", "Curry powder", "Onion"],
    steps: [
      "Sauté onion and spices.",
      "Add chicken and cook until browned.",
      "Add diced sweet potato and coconut milk; simmer until the potato is soft."
    ],
    nutrition: { Calories: 480, Protein: "28g", Carbs: "40g", Fat: "25g" }
  },
  moringa_drink: {
    title: "Moringa Drink",
    image: "https://via.placeholder.com/300x200.png?text=Moringa+Drink",
    ingredients: ["1 tsp moringa powder", "1 cup warm water", "1 tsp honey or lemon juice"],
    steps: [
      "Dissolve moringa powder in warm water.",
      "Stir until there are no clumps.",
      "Add honey or lemon juice to taste."
    ],
    nutrition: { Calories: 20, Protein: "2g", Carbs: "3g", Fat: "0.5g" }
  },
  berry_smoothie: {
    title: "Berry Blast Smoothie",
    image: "https://via.placeholder.com/300x200.png?text=Berry+Smoothie",
    ingredients: ["1 cup mixed berries", "1/2 cup Greek yogurt", "1/2 cup milk", "1 tbsp honey"],
    steps: [
      "Combine all ingredients in a blender.",
      "Blend until smooth.",
      "Pour into a glass and serve immediately."
    ],
    nutrition: { Calories: 220, Protein: "15g", Carbs: "35g", Fat: "4g" }
  },
  egg_grapes: {
    title: "Hard-Boiled Egg and Grapes",
    image: "https://via.placeholder.com/300x200.png?text=Hard-Boiled+Egg",
    ingredients: ["1 hard-boiled egg", "1/2 cup grapes"],
    steps: [
      "Peel the hard-boiled egg.",
      "Serve the egg with a side of fresh grapes."
    ],
    nutrition: { Calories: 150, Protein: "8g", Carbs: "15g", Fat: "8g" }
  },
  apple_almond: {
    title: "Apple Slices with Almond Butter",
    image: "https://via.placeholder.com/300x200.png?text=Apple+Slices",
    ingredients: ["1 apple, sliced", "2 tbsp almond butter"],
    steps: [
      "Slice the apple into thin wedges.",
      "Serve with a side of almond butter for dipping."
    ],
    nutrition: { Calories: 250, Protein: "7g", Carbs: "28g", Fat: "15g" }
  },
  chia_pudding: {
    title: "Chia Seed Pudding",
    image: "https://via.placeholder.com/300x200.png?text=Chia+Seed+Pudding",
    ingredients: ["3 tbsp chia seeds", "1 cup milk or milk alternative", "1 tbsp maple syrup or honey", "Berries for topping"],
    steps: [
      "Mix chia seeds, milk, and sweetener in a jar.",
      "Refrigerate for at least 4 hours or overnight until a pudding consistency forms.",
      "Top with berries and serve."
    ],
    nutrition: { Calories: 210, Protein: "8g", Carbs: "25g", Fat: "10g" }
  }
};

// Open recipe modal
function openRecipe(id) {
  const recipe = recipes[id];
  document.getElementById("recipeTitle").textContent = recipe.title;
  document.getElementById("recipeImage").src = recipe.image;

  // Ingredients
  const ingList = document.getElementById("recipeIngredients");
  ingList.innerHTML = "";
  recipe.ingredients.forEach(ing => {
    const li = document.createElement("li");
    li.textContent = ing;
    ingList.appendChild(li);
  });

  // Steps
  const stepList = document.getElementById("recipeSteps");
  stepList.innerHTML = "";
  recipe.steps.forEach(step => {
    const li = document.createElement("li");
    li.textContent = step;
    stepList.appendChild(li);
  });

  // Nutrition table
  const nutritionTable = document.getElementById("nutritionTable");
  nutritionTable.innerHTML = "<tr><th>Nutrient</th><th>Amount</th></tr>";
  for (let key in recipe.nutrition) {
    const row = `<tr><td>${key}</td><td>${recipe.nutrition[key]}</td></tr>`;
    nutritionTable.innerHTML += row;
  }

  document.getElementById("recipeModal").style.display = "flex";
}

// Close modal
function closeModal() {
  document.getElementById("recipeModal").style.display = "none";
}

// Filter recipes
const filterBtns = document.querySelectorAll(".filter-btn");
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    btn.classList.add("active");

    const category = btn.dataset.category;
    document.querySelectorAll(".recipe-card").forEach(card => {
      if (category === "all" || card.dataset.category === category) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});


const searchBar = document.getElementById("searchBar");
if (searchBar) {
  searchBar.addEventListener("input", function() {
    const query = this.value.toLowerCase();
    document.querySelectorAll(".recipe-card").forEach(card => {
      const title = card.querySelector("h3").textContent.toLowerCase();
      card.style.display = title.includes(query) ? "block" : "none";
    });
  });
}