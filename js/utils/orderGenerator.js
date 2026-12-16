const orderForm = document.querySelector(".deed__order-form");

if ()

// Generates an order and orderID based on the selected deed and the information filled out in the form.
// Also creates a key that'll make sure the user gets a confirmation modal popup after submitting the form.
orderForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(orderForm);
    const newOrder = generateOrderObject(formData);
    orders.push(newOrder);
    localStorage.setItem("currentOrders", JSON.stringify(orders))
    localStorage.setItem("confirmationKey", JSON.stringify(newOrder.orderID))
    location.reload();
});

// To be able to look up the order, we create a object containing the form data
// and the selectedDeed passed in it.
function generateOrderObject(formData) {
    let order = {
        orderID: generateOrderID(),
        deed: {...selectedDeed},
        customerInfo: Object.fromEntries(formData),
    };
    return order;
}

/*  In a real world project, order ID's could be incrementally "generated" based on an exisiting counter.
    With that, you could semi-guarantee a unique order ID.
    For this exam project, i feel that a random numeric value that's formatted
    to SEEM like an order ID is sufficient.
    This does not guarantee uniqueness, but if you manage to generate the same ID twice, 
    you should probably buy a lottery ticket. */
function generateOrderID() {
    const orderID = Math.floor(Math.random() * 100000);
    return orderID;
}
