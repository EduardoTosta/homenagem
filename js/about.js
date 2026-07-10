/* =====================================================
   PROJETO LEGADO
   About
===================================================== */

function renderAbout() {
  const biography = Memorial.person?.biography;

  if (!biography) {
    console.warn("⚠️ Biografia não configurada.");

    return;
  }

  setText("#about-title", biography.title);

  setText("#about-introduction", biography.introduction);

  renderBiographyParagraphs(biography.paragraphs || []);
}

/* =====================================================
   PARAGRAPHS
===================================================== */

function renderBiographyParagraphs(paragraphs) {
  const container = document.querySelector("#about-biography");

  if (!container) {
    console.warn("⚠️ Container da biografia não encontrado.");

    return;
  }

  /*
   * Limpa antes de renderizar.
   * Evita duplicação caso a função
   * seja executada novamente.
   */
  container.innerHTML = "";

  paragraphs.forEach((paragraph) => {
    const element = document.createElement("p");

    element.textContent = paragraph;

    container.appendChild(element);
  });
}
