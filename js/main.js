/* =====================================================
   PROJETO LEGADO
   Main
===================================================== */

document.addEventListener("DOMContentLoaded", () => {
  init();
});

function init() {
  console.log("🚀 Iniciando Projeto Legado");

  runStep("renderIntro", () => renderIntro());

  runStep("renderHero", () => renderHero());

  runStep("renderAbout", renderAbout);

  runStep("initializeIntro", () => initializeIntro());

  runStep("renderTimeline", renderTimeline);

  console.log("✅ Inicialização concluída");
}

function runStep(name, callback) {
  try {
    callback();

    console.log(`✅ ${name}`);
  } catch (error) {
    console.error(`❌ Erro em ${name}:`, error);
  }
}
