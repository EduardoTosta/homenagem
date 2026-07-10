/* =====================================================
   PROJETO LEGADO
   Intro
===================================================== */

function renderIntro() {
  setText("#intro-name", Memorial.person.name);

  setText("#intro-subtitle", Memorial.person.subtitle);
}

function initializeIntro() {
  const intro = document.getElementById("intro");

  const button = document.getElementById("enter-site");

  const hero = document.getElementById("hero");

  console.log("Intro:", intro);
  console.log("Botão:", button);
  console.log("Hero:", hero);

  if (!intro || !button) {
    console.error("Intro ou botão não encontrados.");
    return;
  }

  document.body.classList.add("intro-open");

  button.addEventListener("click", function () {
    console.log("✅ Clique no botão Entrar");

    intro.classList.add("is-leaving");

    document.body.classList.remove("intro-open");

    if (hero) {
      hero.classList.add("is-revealed");
    }

    window.setTimeout(function () {
      intro.remove();
    }, 900);
  });
}
