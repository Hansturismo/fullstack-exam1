const closeOrderDialog = document.querySelector(".form__button--close-modal");
const submitOrder = document.querySelector(".form__button--submit-form");

closeOrderDialog.addEventListener("click", () => {
    deedOrderDialog.close();
});

renderDeeds(deeds);

function generateOrderID() {
    
}
