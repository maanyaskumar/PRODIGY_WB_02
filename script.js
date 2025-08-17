let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let running = false;

const display = document.getElementById("display");
const bgWatermark = document.getElementById("bgWatermark");
const startStopBtn = document.getElementById("startStopBtn");
const lapBtn = document.getElementById("lapBtn");
const resetBtn = document.getElementById("resetBtn");
const lapsList = document.getElementById("lapsList");

function timeToString(time) {
  let diffInHrs = Math.floor(time / 3600000);
  let diffInMin = Math.floor((time % 3600000) / 60000);
  let diffInSec = Math.floor((time % 60000) / 1000);
  let diffInMs = time % 1000;

  let formattedHrs = diffInHrs.toString().padStart(2, "0");
  let formattedMin = diffInMin.toString().padStart(2, "0");
  let formattedSec = diffInSec.toString().padStart(2, "0");
  let formattedMs = diffInMs.toString().padStart(3, "0");

  return `${formattedHrs}:${formattedMin}:${formattedSec}.${formattedMs}`;
}

function print(txt) {
  display.innerHTML = txt;
  bgWatermark.innerHTML = txt;
}

function start() {
  startTime = Date.now() - elapsedTime;
  timerInterval = setInterval(function () {
    elapsedTime = Date.now() - startTime;
    print(timeToString(elapsedTime));
  }, 10);
  running = true;
  startStopBtn.textContent = "Pause";
  lapBtn.disabled = false;
  resetBtn.disabled = false;
}

function pause() {
  clearInterval(timerInterval);
  running = false;
  startStopBtn.textContent = "Resume";
}

function reset() {
  clearInterval(timerInterval);
  print("00:00:00.000");
  elapsedTime = 0;
  running = false;
  startStopBtn.textContent = "Start";
  lapBtn.disabled = true;
  resetBtn.disabled = true;
  lapsList.innerHTML = "";
}

function lap() {
  let lapTime = timeToString(elapsedTime);
  let li = document.createElement("li");
  li.textContent = lapTime;
  lapsList.appendChild(li);
}

startStopBtn.addEventListener("click", () => {
  if (!running) {
    start();
  } else {
    pause();
  }
});

resetBtn.addEventListener("click", reset);
lapBtn.addEventListener("click", lap);
