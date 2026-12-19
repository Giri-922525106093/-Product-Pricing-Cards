const billingToggle = document.getElementById("billingToggle");

const prices = document.querySelectorAll(".amount");

const periods = document.querySelectorAll(".period");

billingToggle.addEventListener("change", function () {

    prices.forEach(function (price) {

        if (billingToggle.checked) {

            price.textContent = price.dataset.yearly;

        } else {

            price.textContent = price.dataset.monthly;

        }

    });

    periods.forEach(function (period) {

        period.textContent = "/month";

    });

});

// Get Started button

const buttons = document.querySelectorAll(".plan-btn");

buttons.forEach(function (button) {

    button.addEventListener("click", function () {

        const plan = button.closest(".pricing-card")
                           .querySelector("h2").textContent;

        alert("Thank you for choosing the " + plan + " plan!");

    });

});