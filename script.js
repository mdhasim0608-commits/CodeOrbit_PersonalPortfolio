
// Wait until the website is fully loaded
document.addEventListener("DOMContentLoaded", function () {
 
    console.log("Welcome to Mohammed Hasim's Portfolio!");

    // Automatically update the footer year
    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Dark mode and light mode
    const themeButton = document.getElementById("theme-toggle");

    // Load previously selected theme
    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
    }

    function updateThemeButton() {
        if (document.body.classList.contains("light-mode")) {
            themeButton.textContent = "🌙 Dark Mode";
        } else {
            themeButton.textContent = "☀️ Light Mode";
        }
    }

    updateThemeButton();

    themeButton.addEventListener("click", function () {
        document.body.classList.toggle("light-mode");

        const currentTheme =
            document.body.classList.contains("light-mode")
                ? "light"
                : "dark";

        localStorage.setItem("portfolio-theme", currentTheme);

        updateThemeButton();
    });

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function (event) {
            const target = document.querySelector(
                this.getAttribute("href")
            );

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

    // Welcome message in the browser console
    console.log("Thanks for visiting my portfolio!");
});
