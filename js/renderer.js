const deedContainer = document.querySelector(".deed__grid");
const deedOrderDialog = document.querySelector(".deed__order-modal");
const selectedDeedContainer = document.querySelector(".deed__selected-item");
const closeOrderDialog = document.querySelector(".form__button--close-modal");
const submitOrder = document.querySelector(".form__button--submit-form");
const orderConfirmedModal = document.querySelector(".order-confirmed-modal");
const orderConfirmedContent = document.querySelector(
    ".order-confirmed__content",
);

closeOrderDialog.addEventListener("click", () => {
    deedOrderDialog.close();
});
let selectedDeed;

function renderDeeds(array) {
    for (let i = 0; i < array.length; i++) {
        // Creates the card container element which is a button in this case
        const deed = document.createElement("button");
        deed.addEventListener("click", () => {
            selectedDeedContainer.textContent = "";
            deedOrderDialog.showModal();
            selectedDeed = array[i];
            renderSelectedDeedInModal(selectedDeed);
        });
        const deedList = document.createElement("dl");
        // Wrapper for deed ID and deedID element
        const deedIDWrapper = document.createElement("div");
        deedIDWrapper.classList.add("deed__id");
        const deedID = document.createElement("dt");
        deedID.textContent = "Deed ID:";
        const deedIDValue = document.createElement("dd");
        deedIDValue.textContent = array[i].id;
        deedIDWrapper.append(deedID, deedIDValue);

        // Wrapper for deed coordinates X
        const coordinatesWrapperX = document.createElement("div");
        coordinatesWrapperX.classList.add("deed__coordinatesX");
        const deedCoordinatesX = document.createElement("dt");
        deedCoordinatesX.textContent = "Latitude X:";
        const deedCoordinatesXValue = document.createElement("dd");
        deedCoordinatesXValue.textContent = array[i].coordinateX;
        // Wrapper for deed coordinates Y
        const coordinatesWrapperY = document.createElement("div");
        coordinatesWrapperX.classList.add("deed__coordinatesY");
        const deedCoordinatesY = document.createElement("dt");
        deedCoordinatesY.textContent = "Longitude Y:";
        const deedCoordinatesYValue = document.createElement("dd");
        deedCoordinatesYValue.textContent = array[i].coordinateY;
        coordinatesWrapperX.append(deedCoordinatesX, deedCoordinatesXValue);
        coordinatesWrapperY.append(deedCoordinatesY, deedCoordinatesYValue);

        // Wrapper for deed status - NOT FINISHED - Status shouldn't be a direct boolean
        const deedStatusWrapper = document.createElement("div");
        deedStatusWrapper.classList.add("deed__status");
        const deedStatus = document.createElement("dt");
        deedStatus.textContent = "Status:";
        const deedStatusValue = document.createElement("dt");
        deedStatusValue.textContent = array[i].status;
        deedStatusWrapper.append(deedStatus, deedStatusValue);

        // Wrapper for deed price
        const deedPriceWrapper = document.createElement("div");
        deedPriceWrapper.classList.add("deed__price");
        const deedPrice = document.createElement("dt");
        deedPrice.textContent = "Cost:";
        const deedPriceValue = document.createElement("dd");
        deedPriceValue.textContent = array[i].price;
        deedPriceWrapper.append(deedPrice, deedPriceValue);

        // Appends all the wrappers and their content to the deed button element
        deedList.append(
            deedIDWrapper,
            coordinatesWrapperX,
            coordinatesWrapperY,
            deedStatusWrapper,
            deedPriceWrapper,
        );
        deedList.classList.add("deed__details");
        deed.classList.add("deed__item");
        deed.append(deedList);
        deedContainer.append(deed);
    }
}

// Reusing alot of the same DOM manipulation code from the renderDeeds() function, but appending the passed object instead.
function renderSelectedDeedInModal(object) {
    const deed = document.createElement("fieldset");
    const deedLabel = document.createElement("legend");
    deedLabel.textContent = "Selected Deed";
    const deedList = document.createElement("dl");
    // Wrapper for deed ID and deedID element
    const deedIDWrapper = document.createElement("div");
    deedIDWrapper.classList.add("deed__id");
    const deedID = document.createElement("dt");
    deedID.textContent = "Deed ID:";
    const deedIDValue = document.createElement("dd");
    deedIDValue.textContent = object.id;
    deedIDWrapper.append(deedID, deedIDValue);

    // Wrapper for deed coordinates X
    const coordinatesWrapperX = document.createElement("div");
    coordinatesWrapperX.classList.add("deed__coordinatesX");
    const deedCoordinatesX = document.createElement("dt");
    deedCoordinatesX.textContent = "Latitude X:";
    const deedCoordinatesXValue = document.createElement("dd");
    deedCoordinatesXValue.textContent = object.coordinateX;
    // Wrapper for deed coordinates Y
    const coordinatesWrapperY = document.createElement("div");
    coordinatesWrapperX.classList.add("deed__coordinatesY");
    const deedCoordinatesY = document.createElement("dt");
    deedCoordinatesY.textContent = "Longitude Y:";
    const deedCoordinatesYValue = document.createElement("dd");
    deedCoordinatesYValue.textContent = object.coordinateY;
    coordinatesWrapperX.append(deedCoordinatesX, deedCoordinatesXValue);
    coordinatesWrapperY.append(deedCoordinatesY, deedCoordinatesYValue);

    // Wrapper for deed status - NOT FINISHED - Status shouldn't be a direct boolean
    const deedStatusWrapper = document.createElement("div");
    deedStatusWrapper.classList.add("deed__status");
    const deedStatus = document.createElement("dt");
    deedStatus.textContent = "Status:";
    const deedStatusValue = document.createElement("dt");
    deedStatusValue.textContent = object.status;
    deedStatusWrapper.append(deedStatus, deedStatusValue);

    // Wrapper for deed price
    const deedPriceWrapper = document.createElement("div");
    deedPriceWrapper.classList.add("deed__price");
    const deedPrice = document.createElement("dt");
    deedPrice.textContent = "Cost:";
    const deedPriceValue = document.createElement("dd");
    deedPriceValue.textContent = object.price;
    deedPriceWrapper.append(deedPrice, deedPriceValue);

    // Appends all the wrappers and their content to the deed element in the modal
    deedList.append(
        deedIDWrapper,
        coordinatesWrapperX,
        coordinatesWrapperY,
        deedStatusWrapper,
        deedPriceWrapper,
    );
    deedList.classList.add("deed__details");
    deed.classList.add("deed__item");
    deed.append(deedLabel, deedList);
    selectedDeedContainer.append(deed);
}

function renderOrderAfterSubmit(order) {
    const orderConfirmedGreeting = document.createElement("h2");
    orderConfirmedGreeting.textContent = `Thanks for your order, ${order.customerInfo.firstName} ${order.customerInfo.lastName}`;
    const orderConfirmedOrderID = document.createElement("p");
    orderConfirmedOrderID.textContent = `Heres your order ID: ${order.orderID}`;
    const dismissModalButton = document.createElement("button");
    dismissModalButton.textContent = "Dismiss";
    dismissModalButton.addEventListener("click", () => {
        orderConfirmedModal.close();
    });

    orderConfirmedContent.append(
        orderConfirmedGreeting,
        orderConfirmedOrderID,
        dismissModalButton,
    );
}

if (localStorage.getItem("confirmationKey")) {
    orderConfirmedModal.showModal();
    const orders = JSON.parse(localStorage.getItem("currentOrders"));
    const confirmationID = JSON.parse(localStorage.getItem("confirmationKey"));
    const order = orders.find((item) => item.orderID === confirmationID);

    renderOrderAfterSubmit(order);
    localStorage.removeItem("confirmationKey");
}

renderDeeds(deeds);
