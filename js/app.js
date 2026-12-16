// checks if an order has been created. If it has, an order confirmation is displayed.
if (localStorage.getItem("confirmationKey")) {
    orderConfirmedModal.showModal();
    const orders = JSON.parse(localStorage.getItem("currentOrders"));
    const confirmationID = JSON.parse(localStorage.getItem("confirmationKey"));
    const order = orders.find((item) => item.orderID === confirmationID);

    renderOrderAfterSubmit(order);
    localStorage.removeItem("confirmationKey");
}

// Only downside to separating responsibilites is that app.js becomes a wasteland of function calls
const deedContainer = document.querySelector(".deed__grid");
// Checks if a deed container exists.
// Otherwise the other pages that share app.js will complain of a reference error.
if (deedContainer) {
    generateDeeds(8, 17);
    renderDeeds(deeds);
}
