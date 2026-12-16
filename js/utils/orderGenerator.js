const orderForm = document.querySelector(".deed__order-form");

// Generates an order and orderID based on the selected deed and the information filled out in the form.
orderForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(orderForm);
    const newOrder = generateOrderObject(formData);
    orders.push(newOrder);
    localStorage.setItem("currentOrders", JSON.stringify(orders))
});

// To be able to look up the order, we create a object containing the form data
// and the selectedDeed passed in it.
// We can then ask the user to provide the order ID + the email used to display the order.
function generateOrderObject(formData) {
    let order = {
        orderID: generateOrderID(),
        deed: {...selectedDeed},
        customerInfo: Object.fromEntries(formData),
    };
    return order;
}

/*  In a real world project, order ID's could be incrementally "generated" based
    on an exisiting counter (that points towards the most recently created order or via other methods).
    In that way, you could semi-guarantee a unique order ID.
    For this exam project, i feel that a random numeric value that's formatted
    to SEEM like an order ID is sufficient.
    This does not guarantee uniqueness, but if you manage to generate the same ID twice, 
    you should buy a lottery ticket. */
function generateOrderID() {
    const orderID = Math.floor(Math.random() * 100000);
    return orderID;
}
