const closeOrderDialog = document.querySelector(".deed__button--close-modal");

closeOrderDialog.addEventListener("click", () => {
    deedOrderDialog.close();
});

renderDeeds(deeds);
