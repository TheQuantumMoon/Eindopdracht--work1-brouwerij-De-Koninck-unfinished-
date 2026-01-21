const $body = document.body;
const $slidingMenu = document.getElementById("js-sliding-menu");
const $slidingMenuBtns = document.getElementsByClassName("js-sliding-menu-btn");
const $modal = document.getElementById("js-modal");
const $modalH2Text = document.getElementById("js-modal-h2-text");
const $modalLabelText = document.getElementById("js-modal-label-text");
const $modalSubmitText = document.getElementById("js-modal-submit-text");
const $languageSelectionBtns = document.getElementsByClassName(
  "js-language-selection-btn",
);
const $modalForm = document.getElementById("js-modal-form");
const $navItemBtns = document.getElementsByClassName("js-nav-item-btn");
const $secondaryMenus = document.getElementsByClassName("js-secondary-menu");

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
 * Checks if the user previously has confirmed to be 18+, if not shows the modal.
 * When the modal is on screen, the body will be inert and non scrollable.
 * When the modal is submitted, add an item to the localStorage for future reference.
 */
if (!localStorage.getItem("18+")) {
  $modal.showModal();
  $body.setAttribute("inert", "true");
  $modalForm.addEventListener("submit", (e) => {
    localStorage.setItem("18+", "true");
    $body.removeAttribute("inert");
    // the modal gets closed by the form method
  });
}

/**
 * Put an event listener on the open and close button for the sliding menu.
 * When clicked, the menu wil toggle the class "active", making it appear and disappear.
 */
for (const $slidingMenuBtn of $slidingMenuBtns) {
  $slidingMenuBtn.addEventListener("click", (e) => {
    $slidingMenu.classList.toggle("active");
  });
}

/**
 * Puts eventListeners on the language selection buttons of the modals,
 * witch makes it possible to cycle between the 3 languages
 */
for (const $languageSelectionBtn of $languageSelectionBtns) {
  $languageSelectionBtn.addEventListener("click", (e) => {
    const index = String($languageSelectionBtn.dataset.position);
    switch (index) {
      case "1": // Dutch
        $modalH2Text.textContent = "Hey, ben je oud genoeg om bier te drinken?";
        $modalLabelText.textContent =
          "Ja, ik ben oud genoeg om bier te drinken";
        $modalSubmitText.textContent = "Verder";
        break;
      case "2": // English
        $modalH2Text.textContent = "Hey, are you old enough to drink beer?";
        $modalLabelText.textContent = "Yes, I'm old enough to drink beer";
        $modalSubmitText.textContent = "Continue";
        break;
      case "3": // French
        $modalH2Text.textContent =
          "Hé, tu as l'âge légal pour boire de la bière ?";
        $modalLabelText.textContent =
          "Oui, j'ai l'âge légal pour boire de la bière.";
        $modalSubmitText.textContent = "Continuer";
        break;
      default:
        console.error(
          "Invalid or missing data-position element at class js-language-selection-btn",
        );
        break;
    }
    toggleMakeActive($languageSelectionBtns, index);
  });
}

/**
 * Puts eventListeners on the buttons of the primary page navbar,
 * witch makes it possible to cycle to secondary menus +animation triangle
 */
for (const $navItemBtn of $navItemBtns) {
  $navItemBtn.addEventListener("mouseover", (e) => {
    const index = String($navItemBtn.dataset.position);
    toggleMakeActive($secondaryMenus, index);
    toggleMakeActive($navItemBtns, index);
  });
}
