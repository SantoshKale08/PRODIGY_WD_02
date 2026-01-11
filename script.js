let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let running = false;
let lapCount = 1;

const display = document.getElementById("display");
const startPauseBtn = document.getElementById("startPause");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const laps = document.getElementById("laps")


function formatTime(ms) {
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  const milliseconds = Math.floor((ms % 1000) / 10);

  return `${String(minutes).padStart(2, "0")}:` +
         `${String(seconds).padStart(2, "0")}:` +
         `${String(milliseconds).padStart(2, "0")}`;
}


function updateDisplay() {
  elapsedTime = Date.now() - startTime;
  display.textContent = formatTime(elapsedTime);
}


startPauseBtn.addEventListener("click", () => {
  if (!running) {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(updateDisplay, 10);
    startPauseBtn.textContent = "Pause";
    running = true;
  } else {
    clearInterval(timerInterval);
    running = false;
    startPauseBtn.textContent = "Start";
  }
});


resetBtn.addEventListener("click", () => {
  clearInterval(timerInterval);
  elapsedTime = 0;
  running = false;
  lapCount = 1;
  display.textContent = "00:00:00";
  startPauseBtn.textContent = "Start";
  laps.innerHTML = "";
});


lapBtn.addEventListener("click", () => {
  if (!running) return; // lap only when running

  const li = document.createElement("li");
  li.textContent = `Lap ${lapCount++}  —  ${display.textContent}`;
  laps.appendChild(li);
});
