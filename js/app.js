const closeOrderDialog = document.querySelector(".form__button--close-modal");

closeOrderDialog.addEventListener("click", () => {
    deedOrderDialog.close();
});

renderDeeds(deeds);
