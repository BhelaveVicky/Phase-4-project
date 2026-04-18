const timeEl = document.getElementById("time");
const statusEl = document.getElementById("status");
const startPauseBtn = document.getElementById("startPauseBtn");
const lapBtn = document.getElementById("lapBtn");
const resetBtn = document.getElementById("resetBtn");
const clearLapsBtn = document.getElementById("clearLapsBtn");
const lapsEl = document.getElementById("laps");

let startTime = 0;
let elapsedTime = 0;
let timerId = null;
let isRunning = false;
let lapCount = 0;

function formatTime(ms) {
  const totalCentiseconds = Math.floor(ms / 10);
  const cs = totalCentiseconds % 100;
  const totalSeconds = Math.floor(totalCentiseconds / 100);
  const seconds = totalSeconds % 60;
  const totalMinutes = Math.floor(totalSeconds / 60);
  const minutes = totalMinutes % 60;
  const hours = Math.floor(totalMinutes / 60);

  const hh = String(hours).padStart(2, "0");
  const mm = String(minutes).padStart(2, "0");
  const ss = String(seconds).padStart(2, "0");
  const cc = String(cs).padStart(2, "0");

  return `${hh}:${mm}:${ss}.${cc}`;
}

function updateDisplay() {
  timeEl.textContent = formatTime(elapsedTime);
}

function updateButtons() {
  startPauseBtn.textContent = isRunning ? "Pause" : "Start";
  lapBtn.disabled = !isRunning;
  resetBtn.disabled = elapsedTime === 0 && !isRunning;
  clearLapsBtn.disabled = lapsEl.children.length === 0;
}

function startTimer() {
  if (isRunning) return;

  isRunning = true;
  startTime = Date.now() - elapsedTime;
  timerId = setInterval(() => {
    elapsedTime = Date.now() - startTime;
    updateDisplay();
  }, 10);

  statusEl.textContent = "Running";
  updateButtons();
}

function pauseTimer() {
  if (!isRunning) return;

  isRunning = false;
  clearInterval(timerId);
  timerId = null;

  statusEl.textContent = "Paused";
  updateButtons();
}

function resetTimer() {
  pauseTimer();
  elapsedTime = 0;
  lapCount = 0;
  lapsEl.innerHTML = "";
  statusEl.textContent = "Ready";
  updateDisplay();
  updateButtons();
}

function addLap() {
  if (!isRunning) return;

  lapCount += 1;

  const lapItem = document.createElement("li");
  const lapLabel = document.createElement("span");
  const lapTime = document.createElement("span");

  lapLabel.textContent = `Lap ${lapCount}`;
  lapTime.textContent = formatTime(elapsedTime);
  lapTime.className = "lap-time";

  lapItem.appendChild(lapLabel);
  lapItem.appendChild(lapTime);
  lapsEl.prepend(lapItem);

  updateButtons();
}

function toggleStartPause() {
  if (isRunning) {
    pauseTimer();
  } else {
    startTimer();
  }
}

startPauseBtn.addEventListener("click", toggleStartPause);
lapBtn.addEventListener("click", addLap);
resetBtn.addEventListener("click", resetTimer);
clearLapsBtn.addEventListener("click", () => {
  lapsEl.innerHTML = "";
  updateButtons();
});

updateDisplay();
updateButtons();