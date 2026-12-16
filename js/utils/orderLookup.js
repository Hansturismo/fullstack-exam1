const lookupForm = document.querySelector(".order-lookup");
const orderLookupResult = document.querySelector(".order-lookup__render");

lookupForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = new FormData(lookupForm);
    const orderID = formData.get("orderLookupID").trim();
    const orders = JSON.parse(localStorage.getItem("currentOrders")) || [];
    const order = orders.find((item) => String(item.orderID) === orderID);

    if (order) {
        orderLookupResult.replaceChildren();
        const heading = document.createElement("h2");
        heading.textContent = "Order found!";
        const customer = document.createElement("p");
        customer.textContent = `Customer: ${order.customerInfo.firstName} ${order.customerInfo.lastName}`;
        const id = document.createElement("p");
        id.textContent = `Order ID: ${order.orderID}`;
        const deedID = document.createElement("p");
        deedID.textContent = `Deed ID: ${order.deed.id}`;
        const deedLatitude = document.createElement("p");
        deedLatitude.textContent = `Latitude X: ${order.deed.coordinateX}`;
        const deedLongitude = document.createElement("p");
        deedLongitude.textContent = `Longitude Y: ${order.deed.coordinateY}`;
        const deedPrice = document.createElement("p");
        deedPrice.textContent = `Price: $${order.deed.price.toLocaleString()}`;

        orderLookupResult.append(
            heading,
            customer,
            id,
            deedID,
            deedLongitude,
            deedLatitude,
            deedPrice,
        );
    } else {
        orderLookupResult.textContent = "No order found with that ID.";
    }
});
