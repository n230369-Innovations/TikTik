
const alarmClock = document.getElementById("alarmClock");
const alarmTime = document.getElementById("alarmTime");
const setAlarm = document.getElementById("setAlarm");
const clearAlarm = document.getElementById("clearAlarm");
const alarmStatus = document.getElementById("alarmStatus");
const alarmSound = document.getElementById("alarmSound");
let alarmTarget = null;
let alarmInterval = null;
let alarmTriggered = false;

// CURRENT TIME
function getCurrentTime() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");
    return `${hours}:${minutes}:${seconds}`;
}

function updateAlarmClock() {
    alarmClock.textContent = getCurrentTime();
}

updateAlarmClock();
setInterval(updateAlarmClock, 1000);

// DEFAULT ALARM TIME
function setDefaultAlarmTime() {
    const now = new Date();
    alarmTime.value =
        String(now.getHours()).padStart(2, "0") + ":" +
        String(now.getMinutes()).padStart(2, "0");
}

setDefaultAlarmTime();

// PLAY ALARM

function playAlarm() {
    if (alarmTriggered) return;
    alarmTriggered = true;
    alarmTarget = null;
    clearInterval(alarmInterval);
    alarmInterval = null;
    alarmStatus.textContent = "Alarm is ringing!";
    alarmSound.loop = true;
    alarmSound.currentTime = 0;
    alarmSound.play().catch(() => {
        alarmStatus.textContent =
            "Sound blocked. Check browser audio permissions.";
    });
}

// CHECK ALARM
function checkAlarm() {
    if (!alarmTarget || alarmTriggered) return;

    if (Date.now() >= alarmTarget) {
        playAlarm();
    }
}

// SET ALARM

setAlarm.addEventListener("click", () => {
    if (!alarmTime.value) {
        alarmStatus.textContent = "Please select a time";
        return;
    }

    const [hours, minutes] = alarmTime.value.split(":").map(Number);

    const now = new Date();
    const target = new Date();

    target.setHours(hours, minutes, 0, 0);

    if (target.getTime() <= now.getTime()) {
        target.setDate(target.getDate() + 1);
    }

    alarmTarget = target.getTime();
    alarmTriggered = false;

    alarmSound.pause();
    alarmSound.currentTime = 0;
    alarmSound.loop = false;

    clearInterval(alarmInterval);

    alarmStatus.textContent = `Alarm set for ${alarmTime.value}`;

    checkAlarm();
    alarmInterval = setInterval(checkAlarm, 500);
});

// CLEAR ALARM

clearAlarm.addEventListener("click", () => {
    clearInterval(alarmInterval);

    alarmInterval = null;
    alarmTarget = null;
    alarmTriggered = false;

    alarmSound.pause();
    alarmSound.currentTime = 0;
    alarmSound.loop = false;

    alarmStatus.textContent = "No alarm set";
});

// CHECK WHEN RETURNING TO PAGE

document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
        updateAlarmClock();
        checkAlarm();
    }
});
