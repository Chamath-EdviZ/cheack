// ===============================
// CONTACT FORM SUBMISSION
// ===============================
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    status.textContent = "⚠ Please fill out all fields.";
    status.style.color = "red";
    return;
  }

  // Simulate sending
  status.textContent = "Sending...";
  status.style.color = "blue";

  setTimeout(() => {
    status.textContent = "✅ Message sent successfully!";
    status.style.color = "green";

    // Save message in localStorage
    let submissions = JSON.parse(localStorage.getItem("contactMessages")) || [];
    submissions.push({
      name,
      email,
      message,
      date: new Date().toLocaleString()
    });
    localStorage.setItem("contactMessages", JSON.stringify(submissions));

    form.reset();
  }, 1200);
});

// ===============================
// FAQ ACCORDION
// ===============================
const accordions = document.querySelectorAll(".accordion-header");

accordions.forEach(btn => {
  btn.addEventListener("click", () => {
    const body = btn.nextElementSibling;
    const isOpen = body.classList.contains("open");

    // Close all
    document.querySelectorAll(".accordion-body").forEach(b => {
      b.classList.remove("open");
      b.style.maxHeight = null;
    });

    // Toggle selected
    if (!isOpen) {
      body.classList.add("open");
      body.style.maxHeight = body.scrollHeight + "px";
    }
  });
});

// ===============================
// DARK MODE TOGGLE
// ===============================
const darkToggle = document.createElement("button");
darkToggle.textContent = "🌙 Toggle Dark Mode";
darkToggle.style.position = "fixed";
darkToggle.style.bottom = "20px";
darkToggle.style.right = "20px";
darkToggle.style.padding = "10px";
darkToggle.style.border = "none";
darkToggle.style.borderRadius = "6px";
darkToggle.style.cursor = "pointer";
darkToggle.style.background = "#2ecc71";
darkToggle.style.color = "#fff";
document.body.appendChild(darkToggle);

// Apply dark mode from storage
if (localStorage.getItem("darkMode") === "true") {
  document.body.classList.add("dark");
}

darkToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("darkMode", document.body.classList.contains("dark"));
});

// ===============================
// MAP PLACEHOLDER INTERACTION
// ===============================
const mapPlaceholder = document.querySelector(".map-placeholder");
mapPlaceholder.addEventListener("click", () => {
  alert("📍 Our HQ: 123 Wellness Drive, Green Valley, CA 90210");
});