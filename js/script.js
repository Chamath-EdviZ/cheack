// Rotating hero slogans
const slogans = [
  "Live Better with GREENBITE",
  "Your Health, Your Wealth",
  "Fuel Your Body, Feed Your Mind",
  "Healthy Living Starts Here"
];
let sloganIndex = 0;
function rotateSlogan() {
  const heroQuote = document.getElementById("heroQuote");
  heroQuote.textContent = slogans[sloganIndex];
  sloganIndex = (sloganIndex + 1) % slogans.length;
}
setInterval(rotateSlogan, 3000); // change every 3 seconds



// Newsletter Subscription (store in localStorage)
document.getElementById("newsletterForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const email = document.getElementById("emailInput").value;
  if (email) {
    localStorage.setItem("subscribedEmail", email);
    document.getElementById("subscribeMessage").textContent = "✅ Thanks for subscribing!";
    document.getElementById("emailInput").value = "";
  }
});

// Hamburger Menu Toggle
const hamburger = document.getElementById("hamburger");
const navMenu = document.querySelector(".nav-menu");
hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

// =========================
// NEW CODE BELOW THIS LINE
// =========================

// Daily Tips Carousel
const tips = [
  "Drink at least 8 glasses of water.",
  "Take a 15-minute walk today.",
  "Add an extra fruit to your meal.",
  "Stretch for 5 minutes every hour.",
  "Practice mindful breathing.",
  "Get 7-8 hours of quality sleep.",
  "Limit processed sugar intake."
];
let tipIndex = 0;
const dailyTip = document.getElementById("dailyTip");
function updateTip() {
  dailyTip.textContent = tips[tipIndex];
}
document.getElementById("prevTip").addEventListener("click", () => {
  tipIndex = (tipIndex - 1 + tips.length) % tips.length;
  updateTip();
});
document.getElementById("nextTip").addEventListener("click", () => {
  tipIndex = (tipIndex + 1) % tips.length;
  updateTip();
});
setInterval(() => {
  tipIndex = (tipIndex + 1) % tips.length;
  updateTip();
}, 5000);
updateTip();

// Features Rotating Cards
const features = [
  { title: "Healthy Recipes", desc: "Discover delicious recipes tailored to your dietary goals.", link: "recipes.html", text: "View Recipes →" },
  { title: "Workouts", desc: "Find effective routines for all fitness levels.", link: "workouts.html", text: "Get Started →" },
  { title: "Mindfulness", desc: "Cultivate mental well-being with mindfulness practices.", link: "mindfulness.html", text: "Learn More →" },
  { title: "Calorie Calculator", desc: "Calculate your daily calorie needs and nutrition breakdown.", link: "calculator.html", text: "Calculate Now →" }
];

let featureIndex = 0;
const featureContainer = document.getElementById("featureCards");

function showFeatures() {
  featureContainer.innerHTML = "";
  const visibleFeatures = features.slice(featureIndex, featureIndex + 3);
  visibleFeatures.forEach(f => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<h3>${f.title}</h3><p>${f.desc}</p><a href="${f.link}">${f.text}</a>`;
    featureContainer.appendChild(card);
  });
  featureIndex = (featureIndex + 1) % (features.length - 2);
}
showFeatures();
setInterval(showFeatures, 7000);
