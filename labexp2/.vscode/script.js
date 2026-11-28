
const form = document.getElementById("registration-form");

const message = document.getElementById("form-message");

const interestCheckboxes = document.querySelectorAll(
    'input[name="interests"]'
);

// Form submission
form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Check whether at least one interest is selected
    const selectedInterest = Array.from(interestCheckboxes)
        .some(function(checkbox) {
            return checkbox.checked;
        });

    if (!selectedInterest) {

        message.textContent =
            "Please select at least one interest.";

        message.style.color = "#c0392b";

        interestCheckboxes[0].focus();

        return;
    }

    // Display success message
    message.textContent =
        "Registration submitted successfully!";

    message.style.color = "#16834a";

    // Reset form
    form.reset();

});
