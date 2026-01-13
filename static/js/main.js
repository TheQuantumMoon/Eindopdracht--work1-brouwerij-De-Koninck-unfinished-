const $modal = document.getElementById("js-modal");
const $modalForm = document.getElementById("js-modal-form");
const $navItemBtns = document.getElementsByClassName("js-nav-item-btn");
const $secondaryMenus = document.getElementsByClassName("js-secondary");

/**
 * Gives the element of the array with the given index the class "active",
 * and removes this class from all the other elements
 * @param {Array} $array
 * @param {Number} index
 */
function toggleMakeActive($array, index) {
  for (const $element of $array) {
    if ($element.dataset.position === index) {
      $element.classList.add("active");
    } else {
      $element.classList.remove("active");
    }
  }
}

// Start --------------------------------------------------------------------------

/**
 * Checks if the user previously has confirmed to be 18+, if not shows the modal
 * When the modal is submitted, add an item to the localStorage for future reference
 */
if (!localStorage.getItem("18+")) {
  $modal.showModal();
  $modalForm.addEventListener("submit", (e) => {
    localStorage.setItem("18+", "true");
    // the modal gets closed by the form method
  });
}

/**
 * Puts eventListeners on the buttons of the primary page navbar,
 * witch makes it possible to cycle tot secondary menus +animation triangle
 */
for (const $navItemBtn of $navItemBtns) {
  $navItemBtn.addEventListener("click", (e) => {
    const index = String($navItemBtn.dataset.position);
    toggleMakeActive($secondaryMenus, index);
    toggleMakeActive($navItemBtns, index);
  });
}
