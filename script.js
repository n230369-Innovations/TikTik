
const intro = document.getElementById("intro");
const webpage = document.getElementById("webpage");

window.addEventListener("load", () => {
    setTimeout(() => {
        intro.classList.add("hidden");
        webpage.classList.remove("hidden");
    }, 1800);
});
const navButtons = document.querySelectorAll(".nav-btn");
const pages = document.querySelectorAll(".page");

navButtons.forEach(button => {
    button.addEventListener("click", () => {
        const target = button.dataset.active;

        navButtons.forEach(btn => btn.classList.remove("active"));
        pages.forEach(page => page.classList.remove("active"));

        button.classList.add("active");
        document.getElementById(target).classList.add("active");
    });
});
// ________________________________________
// for pwa _____________________________
// ____________________________
// Register Service Worker
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js")
            .then(registration => {
                console.log("PWA Service Worker registered!");
            })
            .catch(error => {
                console.error("Service Worker error:", error);
            });
    });
}