document.addEventListener("DOMContentLoaded", function () {
    const loginBtn = document.querySelector(".login-btn");

    loginBtn.addEventListener("click", function (event) {
        event.preventDefault(); // stops form from refreshing
        window.location.href = "pages/dashboard.html"; // redirect
    });
});
