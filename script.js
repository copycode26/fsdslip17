  document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let emailError = document.getElementById("emailError");
    let passError = document.getElementById("passError");
    let successMsg = document.getElementById("successMsg");

    emailError.innerText = "";
    passError.innerText = "";
    successMsg.innerText = "";

    let valid = true;

    if (email === "" || !email.includes("@")) {
        emailError.innerText = "Enter valid email";
        valid = false;
    }

    if (password.length < 6) {
        passError.innerText = "Password must be at least 6 characters";
        valid = false;
    }

    // Success
    if (valid) {
        successMsg.innerText = "Login Successful!";
    }
});