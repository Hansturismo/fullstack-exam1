// Checks if there's a "currentOrders" in localstorage.
// If there isnt, initialize an empty array.
const orders = JSON.parse(localStorage.getItem("currentOrders")) || [];

