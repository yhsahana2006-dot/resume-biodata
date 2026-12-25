/* ==========================================================================
   BCSL504 Assignment 1 - Main JavaScript & jQuery (script.js)
   Handles: Theme persistence, Mobile Menu, Fade-in, Project toggles, Print & Form Validation
   ========================================================================== */

// Apply saved theme immediately to avoid flash of wrong theme
(function () {
    const savedTheme = localStorage.getItem("siteTheme") || "light";
    if (savedTheme === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
    }
})();

$(document).ready(function () {

    // 1. Dark / Light Mode Toggle (persisted in localStorage across all pages)
    const $themeBtn = $("#theme-toggle");

    function updateThemeButtonText() {
        const currentTheme = document.documentElement.getAttribute("data-theme");
        if (currentTheme === "dark") {
            $themeBtn.text("☀️ Light");
        } else {
            $themeBtn.text("🌙 Dark");
        }
    }

    updateThemeButtonText();

    $themeBtn.on("click", function () {
        const currentTheme = document.documentElement.getAttribute("data-theme");
        if (currentTheme === "dark") {
            document.documentElement.removeAttribute("data-theme");
            localStorage.setItem("siteTheme", "light");
        } else {
            document.documentElement.setAttribute("data-theme", "dark");
            localStorage.setItem("siteTheme", "dark");
        }
        updateThemeButtonText();
    });

    // 2. jQuery Mobile Hamburger Menu Toggle
    $("#menu-toggle").on("click", function () {
        $("#nav-links").slideToggle(250);
    });

    // 3. jQuery Fade-in Effect for Page Sections
    $(".fade-section").hide().fadeIn(600);

    // 4. jQuery Show/Hide Project Details (on projects.html)
    $(".toggle-details-btn").on("click", function () {
        const $details = $(this).siblings(".project-details");
        $details.slideToggle(250);

        // Update button label cleanly
        if ($(this).text().trim() === "View Details") {
            $(this).text("Hide Details");
        } else {
            $(this).text("View Details");
        }
    });

    // 5. Print / Download Resume Button (uses @media print in style.css)
    $("#print-btn").on("click", function () {
        window.print();
    });

    // 6. Front-end Contact Form Validation (on contact.html)
    $("#contact-form").on("submit", function (event) {
        event.preventDefault(); // Prevent actual form submission (front-end only)

        // Clear previous messages
        $(".error-msg").text("");
        $("#form-success").hide();

        const name = $("#name").val().trim();
        const email = $("#email").val().trim();
        const message = $("#message").val().trim();

        let isValid = true;

        // Validate Name
        if (name.length < 2) {
            $("#name-error").text("Please enter your name (at least 2 characters).");
            isValid = false;
        }

        // Validate Email using a simple regular expression
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            $("#email-error").text("Please enter a valid email address.");
            isValid = false;
        }

        // Validate Message
        if (message.length < 10) {
            $("#message-error").text("Please enter a message of at least 10 characters.");
            isValid = false;
        }

        // If all checks pass, show confirmation and reset form
        if (isValid) {
            $("#form-success")
                .text("Thank you, " + name + "! Your message has been validated (front-end demo).")
                .fadeIn(300);
            this.reset();
        }
    });

});
