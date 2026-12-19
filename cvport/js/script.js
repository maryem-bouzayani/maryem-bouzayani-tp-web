
// 1. SELECT HTML ELEMENTS

const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");
const themeToggle = document.querySelector("#theme-toggle");
const backToTopButton = document.querySelector("#back-to-top");
const contactForm = document.querySelector("#contact-form");
const currentYear = document.querySelector("#current-year");


// 2. MOBILE NAVIGATION

menuToggle.addEventListener("click", function () {

    const menuIsOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", menuIsOpen);

});


// Close menu after clicking a link

navLinks.querySelectorAll("a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// 3. DARK AND LIGHT MODE

themeToggle.addEventListener("click", function () {

    const darkModeIsActive =
        document.body.classList.toggle("dark-theme");

    themeToggle.textContent = darkModeIsActive ? "☀" : "☾";

    themeToggle.setAttribute(
        "aria-label",
        darkModeIsActive ? "Switch to light mode" : "Switch to dark mode"
    );

});


// 4. BACK TO TOP BUTTON

window.addEventListener("scroll", function () {

    if (window.scrollY > 350) {

        backToTopButton.classList.add("visible");

    } else {

        backToTopButton.classList.remove("visible");

    }

});


// Return to the top when clicked

backToTopButton.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// 5. CONTACT FORM VALIDATION

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const nameInput = document.querySelector("#name");
    const emailInput = document.querySelector("#email");
    const messageInput = document.querySelector("#message");

    const nameError = document.querySelector("#name-error");
    const emailError = document.querySelector("#email-error");
    const messageError = document.querySelector("#message-error");
    const formFeedback = document.querySelector("#form-feedback");


    // Clear previous errors

    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    formFeedback.textContent = "";

    let formIsValid = true;


    // Check name

    if (nameInput.value.trim() === "") {

        nameError.textContent = "Please enter your name.";

        formIsValid = false;

    }


    // Check email

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(emailInput.value.trim())) {

        emailError.textContent = "Please enter a valid email address.";

        formIsValid = false;

    }


    // Check message

    if (messageInput.value.trim() === "") {

        messageError.textContent = "Please write a message.";

        formIsValid = false;

    }


    // If everything is correct

    if (formIsValid) {

        formFeedback.textContent =
            "The form is valid! This demo does not send the message.";

        contactForm.reset();

    }

});


// 6. AUTOMATIC CURRENT YEAR

currentYear.textContent = new Date().getFullYear();
