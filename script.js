
// Access the HTML form
const orderForm = document.getElementById("orderForm");

// Handle the form submission
orderForm.addEventListener("submit", function(event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Collect customer information
    let customerName = document.getElementById("customerName").value.trim();

    let menuItem = document.getElementById("menuItem");

    let itemName = menuItem.options[menuItem.selectedIndex].text;

    let price = parseFloat(menuItem.value);

    let quantity = parseInt(document.getElementById("quantity").value);

    let orderType = document.querySelector(
        'input[name="orderType"]:checked'
    ).value;

    let instructions = document.getElementById("instructions").value.trim();

    // Access the order summary section
    let result = document.getElementById("orderResult");

    // Validate customer information
    if (customerName === "" || isNaN(price) ||
        !Number.isInteger(quantity) || quantity < 1 || quantity > 20) {

        result.textContent = "Please complete all required fields.";

        return;
    }

    // Calculate the order total
    let total = price * quantity;

    // Check for special instructions
    if (instructions === "") {
        instructions = "None";
    }

    // Clear the previous order summary
    result.textContent = "";

    // Create the order summary
    let summary = [
        "Customer: " + customerName,
        "Selected Item: " + itemName,
        "Quantity: " + quantity,
        "Order Type: " + orderType,
        "Special Instructions: " + instructions,
        "Total: $" + total.toFixed(2),
        "Thank you for visiting Cosmic Midnight Café!"
    ];

    // Display each line of the order summary
    for (let i = 0; i < summary.length; i++) {

        let paragraph = document.createElement("p");

        paragraph.textContent = summary[i];

        result.appendChild(paragraph);
    }

    // Change the result text color
    result.style.color = "lightblue";
});

// Handle the reset button
orderForm.addEventListener("reset", function() {

    let result = document.getElementById("orderResult");

    result.textContent = "Your order summary will appear here.";

    result.style.color = "white";
});
