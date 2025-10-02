// ===============================
// Workout Data Bank
// (same as before)
// ===============================

const form = document.getElementById("workoutForm");
const result = document.getElementById("generatedWorkout");
const lastWorkoutBtn = document.getElementById("loadLastWorkout");
const historyEl = document.getElementById("workoutHistory");

// ===============================
// Generate Workout Plan
// ===============================
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const bodyPart = document.getElementById("bodyPart").value;
  const equipment = document.getElementById("equipment").value;

  // Pick workouts
  const workoutList = exercises[bodyPart][equipment];
  displayWorkout(workoutList, `${bodyPart.toUpperCase()} Workout`);

  // Save last workout
  localStorage.setItem("lastWorkout", JSON.stringify(workoutList));
});

// ===============================
// Display Workout Function
// ===============================
function displayWorkout(workoutList, title = "Workout") {
  result.innerHTML = <h3>${title}</h3>;
  
  workoutList.forEach((ex, index) => {
    const card = document.createElement("div");
    card.classList.add("exercise-card");
    card.innerHTML = `
      <h4>${ex.name}</h4>
      <p>${ex.sets} sets × ${ex.reps} reps</p>
      <div class="timer" id="timer-${index}">
        <svg>
          <circle cx="30" cy="30" r="28"></circle>
          <circle class="progress" cx="30" cy="30" r="28"></circle>
        </svg>
        <span class="time">60</span>
      </div>
      <button onclick="startTimer(${index}, 60)">Start Rest Timer</button>
      <button onclick="markComplete(this)">✅ Mark Complete</button>
    `;
    result.appendChild(card);
  });

  // Add save button
  const saveBtn = document.createElement("button");
  saveBtn.textContent = "Save Workout to History";
  saveBtn.onclick = () => saveWorkout(workoutList);
  result.appendChild(saveBtn);
}

// ===============================
// Timer with Circle
// ===============================
function startTimer(index, duration) {
  let time = duration;
  const timerEl = document.querySelector(`#timer-${index} .time`);
  const circle = document.querySelector(`#timer-${index} .progress`);
  const radius = circle.r.baseVal.value;
  const circumference = 2 * Math.PI * radius;
  circle.style.strokeDasharray = circumference;

  let interval = setInterval(() => {
    timerEl.textContent = time;
    const offset = circumference - (time / duration) * circumference;
    circle.style.strokeDashoffset = offset;

    if (time <= 0) {
      clearInterval(interval);
      timerEl.textContent = "Done!";
      showMotivation();
    }
    time--;
  }, 1000);
}

// ===============================
// Mark Complete
// ===============================
function markComplete(button) {
  button.parentElement.classList.add("completed");
  button.disabled = true;
}

// ===============================
// Save & Load Workout History
// ===============================
function saveWorkout(workoutList) {
  let history = JSON.parse(localStorage.getItem("workoutHistory")) || [];
  history.push({
    date: new Date().toLocaleString(),
    workout: workoutList
  });
  localStorage.setItem("workoutHistory", JSON.stringify(history));
  alert("Workout saved!");
  loadHistory();
}

function loadHistory() {
  historyEl.innerHTML = "<h3>Workout History</h3>";
  let history = JSON.parse(localStorage.getItem("workoutHistory")) || [];
  history.slice(-5).forEach((entry) => {
    let div = document.createElement("div");
    div.classList.add("history-item");
    div.innerHTML = `
      <p><strong>${entry.date}</strong></p>
      <ul>
        ${entry.workout.map(w => <li>${w.name} - ${w.sets} sets × ${w.reps}</li>).join("")}
      </ul>
    `;
    historyEl.appendChild(div);
  });
}

// Load last workout
lastWorkoutBtn?.addEventListener("click", () => {
  const last = JSON.parse(localStorage.getItem("lastWorkout"));
  if (last) {
    displayWorkout(last, "Last Workout (Loaded)");
  } else {
    alert("No saved workout found.");
  }
});

// ===============================
// Motivation Messages
// ===============================
const messages = [
  "🔥 Keep pushing, you're stronger than you think!",
  "💪 One more rep, one step closer to your goal!",
  "✨ Consistency beats perfection!",
  "🏋 Great job! Every set counts!"
];

function showMotivation() {
  const msg = messages[Math.floor(Math.random() * messages.length)];
  alert(msg);
}

// Auto-load history on page load
window.addEventListener("load", loadHistory);