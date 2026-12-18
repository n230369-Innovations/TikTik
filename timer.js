const timerDisplay = document.getElementById("timerDisplay");

const hoursInput = document.getElementById("hours");
const minutesInput = document.getElementById("minutes");
const secondsInput = document.getElementById("seconds");

const startPause = document.getElementById("startPause");
const resetTimer = document.getElementById("resetTimer");

const timerStatus = document.getElementById("timerStatus");
const timerSound = document.getElementById("timerSound");

const presets = document.querySelectorAll(".presets button");

let remainingSeconds = 0;
let endTime = null;
let timerInterval = null;
let isRunning = false;

// BUTTON ICON

function setTimerIcon(iconName) {
    const icon = startPause.querySelector("i");

    if (icon) {
        icon.className = `fa-solid ${iconName}`;
    }
}
function formatTime(totalSeconds) {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return (
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0")
    );
}


function updateDisplay() {
    timerDisplay.textContent = formatTime(remainingSeconds);
}

// GET INPUT TIME

function getInputSeconds() {
    const hours = Number(hoursInput.value) || 0;
    const minutes = Number(minutesInput.value) || 0;
    const seconds = Number(secondsInput.value) || 0;

    if (
        !Number.isInteger(hours) ||
        !Number.isInteger(minutes) ||
        !Number.isInteger(seconds) ||
        hours < 0 || hours > 99 ||
        minutes < 0 || minutes > 59 ||
        seconds < 0 || seconds > 59
    ) {
        timerStatus.textContent = "Please enter valid values";
        return null;
    }

    return hours * 3600 + minutes * 60 + seconds;
}

// STOP SOUND

function stopSound() {
    timerSound.pause();
    timerSound.currentTime = 0;
    timerSound.loop = false;
}

// FINISH TIMER

function finishTimer() {
    clearInterval(timerInterval);

    timerInterval = null;
    isRunning = false;
    endTime = null;
    remainingSeconds = 0;

    updateDisplay();

    setTimerIcon("fa-play");

    timerStatus.textContent = "Time is up!";

    timerSound.loop = true;

    timerSound.play().catch(() => {
        timerStatus.textContent =
            "Time is up! Tap the page to enable sound.";
    });
}

// UPDATE TIMER

function updateTimer() {
    if (!isRunning) return;

    remainingSeconds = Math.max(0,Math.ceil((endTime - Date.now()) / 1000));

    updateDisplay();

    if (remainingSeconds <= 0) {
        finishTimer();
    }
}

// START / PAUSE

startPause.addEventListener("click", () => {

    if (isRunning) {
        updateTimer();

        if (!isRunning) return;

        clearInterval(timerInterval);
        timerInterval = null;

        isRunning = false;
        endTime = null;

        setTimerIcon("fa-play");
        timerStatus.textContent = "Timer paused";

        return;
    }

    if (remainingSeconds <= 0) {
        const inputSeconds = getInputSeconds();

        if (inputSeconds === null) return;

        if (inputSeconds === 0) {
            timerStatus.textContent =
                "Enter a time greater than zero";
            return;
        }

        remainingSeconds = inputSeconds;
    }

    stopSound();

    endTime = Date.now() + remainingSeconds * 1000;
    isRunning = true;

    setTimerIcon("fa-pause");
    timerStatus.textContent = "Timer running";

    updateTimer();

    if (isRunning) {
        timerInterval = setInterval(updateTimer, 200);
    }
});

// RESET TIMER

resetTimer.addEventListener("click", () => {
    clearInterval(timerInterval);

    timerInterval = null;
    isRunning = false;
    endTime = null;
    remainingSeconds = 0;

    stopSound();

    hoursInput.value = "";
    minutesInput.value = "";
    secondsInput.value = "";

    updateDisplay();

    setTimerIcon("fa-play");
    timerStatus.textContent = "Ready to start";
});

// PRESET BUTTONS

presets.forEach(button => {
    button.addEventListener("click", () => {
        if (isRunning) return;

        clearInterval(timerInterval);
        timerInterval = null;

        stopSound();

        const minutes = Number(button.dataset.minutes);

        remainingSeconds = minutes * 60;
        endTime = null;

        hoursInput.value = 0;
        minutesInput.value = minutes;
        secondsInput.value = 0;

        updateDisplay();

        setTimerIcon("fa-play");
        timerStatus.textContent =
            `${minutes} minute timer selected`;
    });
});

// UPDATE AFTER RETURNING TO PAGE

document.addEventListener("visibilitychange", () => {
    if (!document.hidden && isRunning) {
        updateTimer();
    }
});

updateDisplay();
