
const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const username = document.getElementById("uname");
    const email = document.getElementById("email");
    const password = document.getElementById("pwd");
    const message = document.getElementById("message");

    username.setCustomValidity("");
    email.setCustomValidity("");
    password.setCustomValidity("");
    message.setCustomValidity("");

    if (username.value === "") {
        username.setCustomValidity("Username is required.");
    }
    else if (!username.checkValidity()) {
        username.setCustomValidity("Username must contain at least 4 letters or numbers.");
    }

    if (email.value === "") {
        email.setCustomValidity("Email is required.");
    }
    else if (!email.checkValidity()) {
        email.setCustomValidity("Please enter a valid email address.");
    }

   
    if (password.value === "") {
    password.setCustomValidity("Password is required.");
}
else if (!/(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{5,}/.test(password.value)) {
    password.setCustomValidity("Password must contain at least 5 characters, one capital letter and one special character.");
}

    if (message.value.trim() === "") {
        message.setCustomValidity("Please enter your message.");
    }

    form.reportValidity();

});
