(() => {
  const $slidingMenu = document.getElementById("js-sliding-menu");
  const $slidingMenuBtns = document.getElementsByClassName(
    "js-sliding-menu-btn"
  );

  // Start --------------------------------------------------------------------------

  /**
   * Put an event listener on the open and close button for the sliding menu.
   * When clicked, the menu wil toggle the class "active", making it appear and disappear.
   */
  for (const $slidingMenuBtn of $slidingMenuBtns) {
    $slidingMenuBtn.addEventListener("click", (e) => {
      $slidingMenu.classList.toggle("active");
    });
  }
})();
