/* ==========================================================================
   BCSL504 Assignment 1 - Main JavaScript & jQuery (script.js)
   Handles: Theme persistence, Mobile Menu, Scroll Fade-in, Skill Bars,
            Project toggles, Print & Contact Form Validation
   ========================================================================== */

// Apply saved Dark/Light theme immediately to prevent colour flash
(function () {
    const savedTheme = localStorage.getItem("siteTheme") || "light";
    if (savedTheme === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
    }
})();

$(document).ready(function () {

    // 1. Dark / Light Mode Toggle (persisted across pages in localStorage)
    const $themeBtn = $("#theme-toggle");

    function updateThemeButtonText() {
        const currentTheme = document.documentElement.getAttribute("data-theme");
        $themeBtn.text(currentTheme === "dark" ? "☀️ Light" : "🌙 Dark");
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

    // 3. Smooth Scroll Fade-in Effect for Sections
    function revealSectionsOnScroll() {
        const windowBottom = $(window).scrollTop() + $(window).height();

        $(".fade-section").each(function () {
            const sectionTop = $(this).offset().top;
            if (sectionTop < windowBottom - 40) {
                $(this).addClass("visible");
            }
        });
    }

    // Run once on load (reveals top sections) and again while scrolling
    revealSectionsOnScroll();
    $(window).on("scroll", revealSectionsOnScroll);

    // 4. Animate Coloured Skill Bars on Load (skills.html)
    setTimeout(function () {
        $(".skill-bar-fill").each(function () {
            const level = $(this).attr("data-level");
            $(this).css("width", level);
        });
    }, 200);

    // 5. jQuery Show/Hide Project Details (projects.html)
    $(".toggle-details-btn").on("click", function () {
        const $details = $(this).siblings(".project-details");
        $details.slideToggle(250);

        if ($(this).text().trim() === "View Details") {
            $(this).text("Hide Details");
        } else {
            $(this).text("View Details");
        }
    });

    // 6. Print / Download Resume Button (uses @media print in style.css)
    $("#print-btn").on("click", function () {
        window.print();
    });

    // 7. Front-end Contact Form Validation (contact.html)
    $("#contact-form").on("submit", function (event) {
        event.preventDefault();

        $(".error-msg").text("");
        $("#form-success").hide();

        const name = $("#name").val().trim();
        const email = $("#email").val().trim();
        const message = $("#message").val().trim();

        let isValid = true;

        if (name.length < 2) {
            $("#name-error").text("Please enter your name (at least 2 characters).");
            isValid = false;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            $("#email-error").text("Please enter a valid email address.");
            isValid = false;
        }

        if (message.length < 10) {
            $("#message-error").text("Please enter a message of at least 10 characters.");
            isValid = false;
        }

        if (isValid) {
            $("#form-success")
                .text("Thank you, " + name + "! Your message has been validated (front-end demo).")
                .fadeIn(300);
            this.reset();
        }
    });

});
