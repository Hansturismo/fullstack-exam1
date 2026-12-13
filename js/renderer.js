const deedContainer = document.querySelector(".deed-grid");

function renderDeeds(array) {
    for (let i = 0; i < array.length; i++) {
        // Creates the card container element
        const deed = document.createElement("button");
        // Creates the elements to be contained within the card
        const deedID = document.createElement("h1");
        deedID.classList.add("deed__id");
        deedID.textContent = array[i].id;

        const deedCoordinatesX = document.createElement("p");
        deedCoordinatesX.classList.add("deed__coordinates");
        deedCoordinatesX.textContent = "x" + array[i].coordinateX;

        const deedCoordinatesY = document.createElement("p");
        deedCoordinatesY.classList.add("deed__coordinates");
        deedCoordinatesY.textContent = "y"+ array[i].coordinateY;

        const deedStatus = document.createElement("p");
        deedStatus.classList.add("deed__status");
        deedStatus.textContent = array[i].status;

        const deedPrice = document.createElement("p");
        deedPrice.classList.add("deed__price");
        deedPrice.textContent = array[i].price;

        deed.append(
            deedID,
            deedCoordinatesX,
            deedCoordinatesY,
            deedStatus,
            deedPrice,
        );
        deed.classList.add("deed__item");
        deedContainer.append(deed);
    }
}
