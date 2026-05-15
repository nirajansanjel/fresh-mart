//  CONTACT FORM VALIDATION 

// Select form element
const contactForm = document.getElementById("contactForm");

// Add submit event listener
contactForm.addEventListener("submit", function (event) {

    // Prevent form submission
    event.preventDefault();

    // Get input values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    // Email validation pattern
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    // Validate Name
    if (name === "") {
        alert("Please enter your name.");
        return;
    }

    // Validate Email
    if (email === "") {
        alert("Please enter your email.");
        return;
    }

    if (!email.match(emailPattern)) {
        alert("Please enter a valid email address.");
        return;
    }

    // Validate Subject
    if (subject === "") {
        alert("Please enter the subject.");
        return;
    }

    // Validate Message
    if (message === "") {
        alert("Please enter your message.");
        return;
    }

    // Success Message
    alert("Form submitted successfully!");

    // Reset form
    contactForm.reset();

});