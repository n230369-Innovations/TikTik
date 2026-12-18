const worldClockDisplay = document.getElementById("worldClockDisplay");
const timezone = document.getElementById("timezone");
const timezoneName = document.getElementById("timezoneName");
function updateWorldClock() {
    const selectedZone = timezone.value;
    const now = new Date();
    worldClockDisplay.textContent =
        new Intl.DateTimeFormat("en-GB", {
            timeZone: selectedZone,
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false
        }).format(now);
    timezoneName.textContent =
        timezone.options[timezone.selectedIndex].text;
}

timezone.addEventListener("change", updateWorldClock);
updateWorldClock();
setInterval(updateWorldClock, 1000);
