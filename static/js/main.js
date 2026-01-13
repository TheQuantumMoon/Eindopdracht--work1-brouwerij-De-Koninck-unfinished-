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

// Start
for (const $navItemBtn of $navItemBtns) {
  $navItemBtn.addEventListener("click", (e) => {
    const index = String($navItemBtn.dataset.position);
    toggleMakeActive($secondaryMenus, index);
    toggleMakeActive($navItemBtns, index);
  });
}
