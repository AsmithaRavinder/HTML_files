
const form = document.getElementById("appointment-form");
const message = document.getElementById("form-message");
const appointmentDate = document.getElementById("appointment-date");

// Prevent selecting past dates
const today = new Date();
const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

appointmentDate.min = localDate;

// Form validation
form.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    message.textContent =
        "Appointment request submitted successfully!";

    form.reset();

    // Restore minimum date after resetting
    appointmentDate.min = localDate;

});
