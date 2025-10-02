function calculateCalories() {
  const age = document.getElementById("age").value;
  const height = document.getElementById("height").value;
  const weight = document.getElementById("weight").value;
  const activity = document.getElementById("activity").value;
  const gender = document.querySelector('input[name="gender"]:checked').value;

  // BMR calculation (Mifflin-St Jeor)
  let bmr;
  if (gender === "male") {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }

  // TDEE
  const tdee = bmr * activity;

  // Macronutrients (50% carbs, 20% protein, 30% fat)
  const carbs = (tdee * 0.5) / 4;
  const protein = (tdee * 0.2) / 4;
  const fat = (tdee * 0.3) / 9;

  // Animate numbers with bounce effect
  animateCounter("bmr", Math.round(bmr));
  animateCounter("tdee", Math.round(tdee));

  // Animate macros with "count up"
  animateCounterText("carbs", Math.round(carbs), "g");
  animateCounterText("protein", Math.round(protein), "g");
  animateCounterText("fat", Math.round(fat), "g");

  // Animate bars
  animateBar("carb-bar", 50);
  animateBar("protein-bar", 20);
  animateBar("fat-bar", 30);

  // Add pulse animation to results
  pulseElement("bmr");
  pulseElement("tdee");
}

// Animate number increment
function animateCounter(id, target) {
  let count = 0;
  const step = Math.ceil(target / 60);
  const element = document.getElementById(id);
  element.innerText = 0;
  const interval = setInterval(() => {
    count += step;
    if (count >= target) {
      count = target;
      clearInterval(interval);
    }
    element.innerText = count;
  }, 20);
}

// Animate text with suffix (e.g., grams)
function animateCounterText(id, target, suffix) {
  let count = 0;
  const step = Math.ceil(target / 50);
  const element = document.getElementById(id);
  const interval = setInterval(() => {
    count += step;
    if (count >= target) {
      count = target;
      clearInterval(interval);
    }
    element.innerText = count + suffix;
  }, 25);
}

// Animate bar filling
function animateBar(id, percent) {
  const element = document.getElementById(id);
  element.style.width = "0%";
  let width = 0;
  const interval = setInterval(() => {
    if (width >= percent) {
      width = percent;
      clearInterval(interval);
    }
    width++;
    element.style.width = width + "%";
  }, 15);
}

// Pulse effect on results
function pulseElement(id) {
  const element = document.getElementById(id);
  element.style.transition = "transform 0.2s ease";
  element.style.transform = "scale(1.2)";
  setTimeout(() => {
    element.style.transform = "scale(1)";
  }, 200);
}