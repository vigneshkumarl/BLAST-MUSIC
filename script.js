let festivalDate = new Date("December 20, 2026 18:00:00").getTime();
let countdown = setInterval(function () {
    let now = new Date().getTime();
    let difference = festivalDate - now;
    if (difference <= 0) {
        clearInterval(countdown);
        document.querySelector(".timer").innerHTML =
            "<h2>MusicBlast Festival Has Started!</h2>";
        return;
    }
    let days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );
    let hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );
    let minutes = Math.floor(
        (difference % (1000 * 60 * 60)) /
        (1000 * 60)
    );
    let seconds = Math.floor(
        (difference % (1000 * 60)) / 1000
    );

    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hours;
    document.getElementById("minutes").innerHTML = minutes;
    document.getElementById("seconds").innerHTML = seconds;

}, 1000);


// Search Events

function searchEvents() {

    let input = document.getElementById("searchInput")
        .value.toLowerCase();

    let events = document.querySelectorAll(".event-card");

    let found = false;

    events.forEach(function(event) {

        let eventName = event.querySelector("h3")
            .innerText.toLowerCase();

        if (eventName.includes(input) && input !== "") {
            event.style.display = "block";
            found = true;
        }
        else if (input === "") {
            event.style.display = "block";
        }
        else {
            event.style.display = "none";
        }

    });

    if (input !== "" && !found) {
        alert("No matching music events found!");
    }

}
// Registration Form Validation

let form = document.getElementById("registrationForm");

if (form) {

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("name").value.trim();

        let email = document.getElementById("email").value.trim();

        let phone = document.getElementById("phone").value.trim();

        let category = document.getElementById("category").value;

        let tickets = document.getElementById("tickets").value;

        let terms = document.getElementById("terms").checked;

        let error = document.getElementById("errorMessage");


        // Name Validation

        if (!/^[A-Za-z ]{3,}$/.test(name)) {

            error.innerText = "Enter a valid name (minimum 3 letters).";

            return;

        }


        // Email Validation

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

            error.innerText = "Enter a valid email address.";

            return;

        }


        // Phone Validation

        if (!/^[6-9][0-9]{9}$/.test(phone)) {

            error.innerText = "Enter a valid 10-digit Indian phone number.";

            return;

        }


        // Category Validation

        if (category === "") {

            error.innerText = "Please select a music category.";

            return;

        }


        // Ticket Validation

        if (tickets < 1 || tickets > 5 || tickets === "") {

            error.innerText = "Select between 1 and 5 tickets.";

            return;

        }


        // Terms Validation

        if (!terms) {

            error.innerText = "Please accept the terms and conditions.";

            return;

        }


        // Save Registration Details

        localStorage.setItem("userName", name);

        localStorage.setItem("userEmail", email);

        localStorage.setItem("userCategory", category);

        localStorage.setItem("userTickets", tickets);


        // Redirect to Confirmation Page

        window.location.href = "confirmation.html";

    });
}
    // Registration Popup

let modal = document.getElementById("registrationModal");

let openButtons = document.querySelectorAll(".open-registration");

let closeButton = document.getElementById("closeModal");

// Open popup
if (modal && closeButton) {

    openButtons.forEach(function(button) {

        button.addEventListener("click", function(event) {

            event.preventDefault();

            modal.style.display = "flex";

        });

    });

    // Close popup using X button
    closeButton.addEventListener("click", function() {

        modal.style.display = "none";

    });

    // Close popup by clicking outside the form
    modal.addEventListener("click", function(event) {

        if (event.target === modal) {

            modal.style.display = "none";

        }

    });

    // Close popup using Escape key
    document.addEventListener("keydown", function(event) {

        if (event.key === "Escape") {

            modal.style.display = "none";

        }

    });

}