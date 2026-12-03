/* ==========================================
   WAYWARD HOUSE GAMES
   Main JavaScript
========================================== */


/* ==========================================
   1. THEME MANAGEMENT
========================================== */

const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;


// Load saved theme preference
const savedTheme = localStorage.getItem("siteTheme");

if (savedTheme) {
    root.setAttribute("data-theme", savedTheme);
    updateThemeButton(savedTheme);
}


// Toggle between light and dark themes
if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        const currentTheme = root.getAttribute("data-theme");

        const newTheme =
            currentTheme === "light" ? "dark" : "light";

        root.setAttribute("data-theme", newTheme);

        localStorage.setItem("siteTheme", newTheme);

        updateThemeButton(newTheme);

    });

}


// Update theme toggle appearance
function updateThemeButton(theme) {

    if (!themeToggle) return;

    if (theme === "light") {
        themeToggle.textContent = "☾";
        themeToggle.setAttribute("aria-pressed", "true");
    } else {
        themeToggle.textContent = "☀";
        themeToggle.setAttribute("aria-pressed", "false");
    }

}


/* ==========================================
   2. FOOTER YEAR
========================================== */

const yearElement = document.getElementById("currentYear");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* ==========================================
   3. FUTURE SITE-WIDE FUNCTIONALITY
========================================== */

// Add future site-wide functionality here.
// Individual games should have their own
// JavaScript files inside js/games/.
