let cafeName = "Smart Café";

function welcomeCustomer() {
    alert("Welcome to " + cafeName + "!");
}

document.getElementById("welcomeBtn")
    .addEventListener("click", welcomeCustomer);


let detailButtons =
    document.querySelectorAll(".detailsBtn");

detailButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let itemName = button.dataset.item;

        document.getElementById("itemInfo").textContent =
            "You selected: " + itemName;

    });

});
let menuBtn = document.getElementById("menuBtn");
let navigation = document.getElementById("mainNav");

menuBtn.addEventListener("click", function() {

    navigation.classList.toggle("hidden");

});

let orderForm = document.getElementById("orderForm");

orderForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let customer = document.getElementById("customerName").value;
    let price = Number(document.getElementById("item").value);
    let quantity = Number(document.getElementById("quantity").value);

    let result = document.getElementById("result");

    if (customer === "" || price === 0 || quantity <= 0) {

        result.textContent = "Please complete all fields correctly.";
        result.style.color = "red";

    } else {

        let total = price * quantity;

        result.textContent =
            "Thank you " + customer +
            "! Your total order is " + total + " JD.";

        result.style.color = "green";

    }

});