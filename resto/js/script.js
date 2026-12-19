
/* =========================================
   TOONIVERSE
   Complete Website JavaScript
========================================= */


/* =========================================
   1. MOBILE NAVIGATION
========================================= */

// Select the hamburger button
const menuToggle = document.querySelector(".menu-toggle");

// Select the navigation menu
const navigation = document.querySelector(".navigation");

// Check that both elements exist
if (menuToggle && navigation) {

    // Open or close the menu when clicking the button
    menuToggle.addEventListener("click", function () {

        // Add or remove the "active" class
        navigation.classList.toggle("active");

        // Check whether the menu is currently open
        const isOpen = navigation.classList.contains("active");

        // Update accessibility information
        menuToggle.setAttribute("aria-expanded", isOpen);

        // Update the button's accessible name
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    // Close the menu after clicking a navigation link
    const navigationLinks = navigation.querySelectorAll("a");

    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navigation.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );
        });

    });
}


/* =========================================
   2. MENU FILTERING
========================================= */

// Select all food cards
const foodCards = document.querySelectorAll(".food-card");

// Select all studio checkboxes
const studioCheckboxes = document.querySelectorAll(
    "[data-studio-filter]"
);

// Select the food category dropdown
const categorySelect = document.querySelector("#food-category");


// Function that filters the food cards
function filterMenu() {

    // Get all checked studio checkboxes
    const selectedStudios = Array.from(studioCheckboxes)
        .filter(function (checkbox) {
            return checkbox.checked;
        })
        .map(function (checkbox) {
            return checkbox.value;
        });

    // Get the selected food category
    const selectedCategory = categorySelect.value;


    // Check every food card
    foodCards.forEach(function (card) {

        // Read the studio and category of this card
        const cardStudio = card.dataset.studio;
        const cardCategory = card.dataset.category;


        // Check whether the studio matches
        const studioMatches =
            selectedStudios.length === 0 ||
            selectedStudios.includes(cardStudio);


        // Check whether the category matches
        const categoryMatches =
            selectedCategory === "all" ||
            selectedCategory === cardCategory;


        // A card appears only if BOTH conditions match
        if (studioMatches && categoryMatches) {

            card.classList.remove("hidden");

        } else {

            card.classList.add("hidden");

        }

    });

}


// Listen for changes in the studio checkboxes
studioCheckboxes.forEach(function (checkbox) {

    checkbox.addEventListener("change", filterMenu);

});


// Listen for changes in the category dropdown
if (categorySelect) {

    categorySelect.addEventListener("change", filterMenu);

}


/* =========================================
   3. RESERVATION FORM
========================================= */

// Select the reservation form
const reservationForm = document.querySelector("#reservation-form");

// Select the date input
const reservationDate = document.querySelector("#reservation-date");


// Prevent users from selecting a date in the past
if (reservationDate) {

    // Get today's date using the user's local date
    const today = new Date();

    const year = today.getFullYear();

    const month = String(today.getMonth() + 1).padStart(2, "0");

    const day = String(today.getDate()).padStart(2, "0");

    // Create a date in YYYY-MM-DD format
    const minimumDate = `${year}-${month}-${day}`;

    // Set today's date as the minimum allowed date
    reservationDate.min = minimumDate;

}


// Handle form submission
if (reservationForm) {

    reservationForm.addEventListener("submit", function (event) {

        // Stop the browser from refreshing the page
        event.preventDefault();


        // Get the values entered by the customer
        const customerName = document
            .querySelector("#customer-name")
            .value.trim();

        const selectedDate = reservationDate.value;

        const numberOfPeople = Number(
            document.querySelector("#people").value
        );


        // Check that the name is not empty
        if (customerName === "") {

            alert("Please enter your name.");

            return;

        }


        // Check that a date has been selected
        if (selectedDate === "") {

            alert("Please select a reservation date.");

            return;

        }


        // Check that the number of people is valid
        if (
            !Number.isInteger(numberOfPeople) ||
            numberOfPeople < 1 ||
            numberOfPeople > 20
        ) {

            alert("Please enter a number of guests between 1 and 20.");

            return;

        }


        // Check that the selected date is not in the past
        if (selectedDate < reservationDate.min) {

            alert("Please select today or a future date.");

            return;

        }


        // Display a confirmation message
        alert(
            "Thank you, " + customerName +
            "! Your reservation request for " +
            numberOfPeople + " person(s) has been received."
        );


        // Clear the form after successful validation
        reservationForm.reset();

    });

}
