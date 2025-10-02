// ===============================
// Mindfulness / Breathing App
// Plays two separate sounds on phase switch (inhale/exhale)
// ===============================

// Elements
const circle = document.getElementById("breathingCircle");
const timeDisplay = document.getElementById("timeDisplay");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const meditationBtn = document.getElementById("meditationBtn");
const pomodoroBtn = document.getElementById("pomodoroBtn");
const trackerBody = document.getElementById("trackerBody");

// Inhale / Exhale audio (must exist in HTML)
const inhaleAudio = document.getElementById("inhaleAudio");
const exhaleAudio = document.getElementById("exhaleAudio");

// State
let mode = "Meditation";      // "Meditation" | "Pomodoro"
let time = 10 * 60;           // seconds (default 10:00)
let timer = null;
let running = false;
let phase = "inhale";         // "inhale" | "exhale"

// Helpers
function initialTimeFor(m) {
  return m === "Pomodoro" ? 25 * 60 : 10 * 60;
}
function formatTime(s) {
  const m = Math.floor(s / 60).toString().padStart(2, "0");
  const sec = (s % 60).toString().padStart(2, "0");
  return `${m}:${sec}`;
}
function updateTime() {
  if (timeDisplay) timeDisplay.textContent = formatTime(time);
}

// Play once utility (satisfies browser autoplay since Start is a user gesture)
function playOnce(audioEl) {
  if (!audioEl) return;
  audioEl.currentTime = 0;
  audioEl.play().catch(() => { /* ignore — should be allowed after Start click */ });
}

// Breathing animation & audio trigger
// 8s cycle: 4s inhale, 4s exhale (based on remaining time)
function animateBreathing() {
  if (!circle) return;

  const newPhase = (time % 8 < 4) ? "inhale" : "exhale";

  // If phase changed, play the appropriate sound once
  if (newPhase !== phase) {
    phase = newPhase;
    if (phase === "inhale") playOnce(inhaleAudio);
    else playOnce(exhaleAudio);
  }

  if (phase === "inhale") {
    circle.textContent = "INHALE";
    circle.style.transform = "scale(1.3)";
  } else {
    circle.textContent = "EXHALE";
    circle.style.transform = "scale(0.8)";
  }
}

// Controls
function startTimer() {
  if (running) return;
  running = true;

  // Trigger an initial inhale sound immediately at start
  playOnce(inhaleAudio);

  // Initial UI update
  animateBreathing();
  updateTime();

  timer = setInterval(() => {
    if (time > 0) {
      time -= 1;
      updateTime();
      animateBreathing();
    } else {
      clearInterval(timer);
      running = false;
      if (circle) {
        circle.textContent = "DONE ✅";
        circle.style.transform = "scale(1)";
      }
      logSession();
    }
  }, 1000);
}

function pauseTimer() {
  if (!running) return;
  running = false;
  clearInterval(timer);
  // stop any currently playing sound
  [inhaleAudio, exhaleAudio].forEach(a => { if (a) { a.pause(); a.currentTime = 0; } });
}

function resetTimer() {
  pauseTimer();
  time = initialTimeFor(mode);
  updateTime();
  phase = "inhale";
  if (circle) {
    circle.textContent = "INHALE";
    circle.style.transform = "scale(1)";
  }
}

// Mode switching
meditationBtn.addEventListener("click", () => {
  mode = "Meditation";
  meditationBtn.classList.add("active");
  pomodoroBtn.classList.remove("active");
  resetTimer();
});
pomodoroBtn.addEventListener("click", () => {
  mode = "Pomodoro";
  pomodoroBtn.classList.add("active");
  meditationBtn.classList.remove("active");
  resetTimer();
});

// Simple tracker (localStorage)
function logSession() {
  try {
    const logs = JSON.parse(localStorage.getItem("mindfulnessLogs") || "[]");
    logs.push({
      date: new Date().toLocaleString(),
      mode,
      duration: initialTimeFor(mode),
    });
    localStorage.setItem("mindfulnessLogs", JSON.stringify(logs));

    if (trackerBody) {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${logs[logs.length - 1].date}</td>
        <td>${mode}</td>
        <td>${formatTime(initialTimeFor(mode))}</td>
      `;
      trackerBody.prepend(tr);
    }
  } catch (_) { /* ignore storage errors */ }
}

// Events
startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

// Init
updateTime();
if (circle) {
  circle.textContent = "INHALE";
  circle.style.transform = "scale(1)";
}
