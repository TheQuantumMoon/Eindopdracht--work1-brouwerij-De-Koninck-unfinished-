(() => {
  // select the elements------------------------------------------------------------------------
  const $instagramContainer = document.getElementById("js-instagram-container");

  async function fetchRenderInstagramPictures() {
    const url = "https://www.pgm.gent/data/dekoninck/instagram.json";
    const response = await fetch(url);
    const _instagramPictures = await response.json();
    const instagramPictures = _instagramPictures.filter(
      (picture) => picture.category === "bolleke",
    );
    let html = "";
    for (const picture of instagramPictures) {
      html += `
        <img class="instagram-picture" src="${picture.image}">
        `;
    }
    $instagramContainer.innerHTML = html;
  }
  fetchRenderInstagramPictures();
})();
