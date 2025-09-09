var startTime;
var elapsedTime = 0;
var timeRunning = false;
var stopwatchInterval;

function startTimer(){
    if(!timeRunning){
        startTime = new Date().getTime();
        timeRunning = true;
        stopwatchInterval = setInterval(updateTimer, 1000);
    }
}

function stopTimer(){
    clearInterval(stopwatchInterval);
    timeRunning = false;
    elapsedTime = 0;
    document.getElementById("display").textContent = "00:00:00";
}

function resumeTimer() {
    if (!timeRunning) {
        startTime = new Date().getTime();
        timeRunning = true;
        stopwatchInterval = setInterval(updateTimer, 1000);
    }
}

function pausedTimer(){
    if(timeRunning);
    clearInterval(stopwatchInterval);
    timeRunning = false;
    elapsedTime += new Date() .getTime()-startTime;
}

function updateTimer() {
  const now = new Date().getTime();
  const diff = now - startTime + elapsedTime; 
  document.getElementById("display").textContent = formatTime(diff);
}

function formatTime(ms) {
  let totalSeconds = Math.floor(ms / 1000);
  let hours = Math.floor(totalSeconds / 3600);
  let minutes = Math.floor((totalSeconds % 3600) / 60);
  let seconds = totalSeconds % 60;

  return (
    String(hours).padStart(2, "0") +
    ":" +
    String(minutes).padStart(2, "0") +
    ":" +
    String(seconds).padStart(2, "0")
  );
}
window.onload = function () {
  document.getElementById("startBtn").addEventListener("click", startTimer);
  document.getElementById("stopBtn").addEventListener("click", stopTimer);
  document.getElementById("pauBtn").addEventListener("click", pausedTimer);
  document.getElementById("pauBtn").addEventListener("dbclick", resumeTimer);
};