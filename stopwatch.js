const stopwatchDisplay = document.getElementById("stopwatchDisplay");
const stopwatchStart = document.getElementById("stopwatchStart");
const stopwatchReset = document.getElementById("stopwatchReset");
const stopwatchStatus = document.getElementById("stopwatchStatus");
let startTime = 0;
let elapsedTime = 0;
let stopwatchInterval = null;
let isStopwatchRunning = false;

function setButtonIcon(button, iconName) {
    const icon = button.querySelector("i");
    if (icon) {
        icon.className = `fa-solid ${iconName}`;
    }
}

function updateStopwatch() {
    const currentTime = Date.now() - startTime + elapsedTime;
    const hours = Math.floor(currentTime / 3600000);
    const minutes = Math.floor((currentTime % 3600000) / 60000);
    const seconds = Math.floor((currentTime % 60000) / 1000);
    const milliseconds = Math.floor((currentTime % 1000) / 10);
    stopwatchDisplay.textContent =
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0") + "." +
        String(milliseconds).padStart(2, "0");
}

stopwatchStart.addEventListener("click", () => {
    if (!isStopwatchRunning) {
        startTime = Date.now();
        isStopwatchRunning = true;
        stopwatchInterval = setInterval(updateStopwatch, 30);
        setButtonIcon(stopwatchStart, "fa-pause");
        stopwatchStatus.textContent = "Stopwatch running";
    } else {
        elapsedTime += Date.now() - startTime;
        clearInterval(stopwatchInterval);
        stopwatchInterval = null;
        isStopwatchRunning = false;
        setButtonIcon(stopwatchStart, "fa-play");
        stopwatchStatus.textContent = "Stopwatch paused";
        updateStopwatch();
    }
});

stopwatchReset.addEventListener("click", () => {
    clearInterval(stopwatchInterval);
    stopwatchInterval = null;
    startTime = 0;
    elapsedTime = 0;
    isStopwatchRunning = false;

    stopwatchDisplay.textContent = "00:00:00.00";

    setButtonIcon(stopwatchStart, "fa-play");
    stopwatchStatus.textContent = "Ready to start";
});
