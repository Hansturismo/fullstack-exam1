const deedContainer = document.querySelector(".deed__grid");
const deedOrderDialog = document.querySelector(".deed__order-modal");
const selectedDeedContainer = document.querySelector(".deed__selected-item");
let selectedDeed;

function renderDeeds(array) {
    for (let i = 0; i < array.length; i++) {
        // Creates the card container element which is a button in this case
        const deed = document.createElement("button");
        deed.addEventListener("click", () => {
            selectedDeedContainer.innerHTML = "";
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
        deedList.append(deedIDWrapper, coordinatesWrapperX, coordinatesWrapperY, deedStatusWrapper, deedPriceWrapper);
        deedList.classList.add("deed__details");
        deed.classList.add("deed__item");
        deed.append(deedList);
        deedContainer.append(deed);
    }
}

function renderSelectedDeedInModal(array) {
    const deed = document.createElement("fieldset");
    const deedLabel = document.createElement("legend");
    deedLabel.textContent = "Selected deed";
    const deedID = document.createElement("h1");
    deedID.classList.add("deed__id");
    deedID.textContent = array.id;

    const deedCoordinatesX = document.createElement("p");
    deedCoordinatesX.classList.add("deed__coordinates");
    deedCoordinatesX.textContent = "x" + array.coordinateX;

    const deedCoordinatesY = document.createElement("p");
    deedCoordinatesY.classList.add("deed__coordinates");
    deedCoordinatesY.textContent = "y" + array.coordinateY;

    const deedStatus = document.createElement("p");
    deedStatus.classList.add("deed__status");
    deedStatus.textContent = array.status;

    const deedPrice = document.createElement("p");
    deedPrice.classList.add("deed__price");
    deedPrice.textContent = array.price;

    deed.append(deedLabel, deedID, deedCoordinatesX, deedCoordinatesY, deedStatus, deedPrice);
    deed.classList.add("deed__item");
    selectedDeedContainer.append(deed);
}
