// ========================================
// VASLIDDIN'S PERSONAL PORTFOLIO
// JavaScript Functionality
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    // 1. DARK / LIGHT MODE
    const themeButton = document.querySelector("#theme-toggle");

    // Load saved theme
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme) {
        document.documentElement.setAttribute("data-theme", savedTheme);
    }

    // Toggle theme
    if (themeButton) {
        themeButton.addEventListener("click", function () {

            const currentTheme =
                document.documentElement.getAttribute("data-theme");

            const newTheme =
                currentTheme === "dark" ? "light" : "dark";

            document.documentElement.setAttribute(
                "data-theme",
                newTheme
            );

            localStorage.setItem("theme", newTheme);

            // Update button text
            themeButton.textContent =
                newTheme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";
        });

        // Set initial button text
        themeButton.textContent =
            document.documentElement.getAttribute("data-theme") === "dark"
                ? "☀️ Light Mode"
                : "🌙 Dark Mode";
    }


    // 2. MOBILE NAVIGATION
    const menuButton = document.querySelector("#menu-toggle");
    const navigation = document.querySelector(".nav-links");

    if (menuButton && navigation) {

        menuButton.addEventListener("click", function () {

            navigation.classList.toggle("active");

            const isOpen = navigation.classList.contains("active");

            menuButton.setAttribute("aria-expanded", isOpen);
            menuButton.textContent = isOpen ? "✕" : "☰";
        });

        // Close menu after clicking a link
        navigation.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {
                navigation.classList.remove("active");
                menuButton.textContent = "☰";
                menuButton.setAttribute("aria-expanded", "false");
            });

        });
    }


    // 3. BACK TO TOP BUTTON
    const backToTop = document.querySelector("#back-to-top");

    if (backToTop) {

        window.addEventListener("scroll", function () {
            backToTop.style.display =
                window.scrollY > 300 ? "block" : "none";
        });

        backToTop.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }


    // 4. CURRENT YEAR IN FOOTER
    const yearElement = document.querySelector("#year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // 5. CONSOLE MESSAGE
    console.log("Welcome to Vasliddin's Personal Portfolio!");
    console.log("Website successfully loaded.");

});
