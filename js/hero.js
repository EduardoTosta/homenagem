/* =====================================================
   PROJETO LEGADO
   Hero
===================================================== */

let heroIndex = 0;
let activeHeroLayer = 0;
let heroTimer = null;

const heroMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

/* =====================================================
   RENDER
===================================================== */

function renderHero() {
  console.log("🎬 renderHero executado");

  const { person } = Memorial;

  setText("#hero-name", person.name);

  setText("#hero-subtitle", person.subtitle);

  renderHeroYears();

  initializeHeroSlideshow();

  initializeHeroScroll();

  initializeHeroVisibility();
}

/* =====================================================
   YEARS
===================================================== */

function renderHeroYears() {
  const element = document.querySelector("#hero-years");

  if (!element) return;

  const years = formatYears(Memorial.person.birth, Memorial.person.death);

  if (!years) {
    element.hidden = true;
    element.textContent = "";
    return;
  }

  element.hidden = false;
  element.textContent = years;
}

/* =====================================================
   SLIDESHOW
===================================================== */

function initializeHeroSlideshow() {
  const images = Memorial.hero?.images || [];

  const layers = getHeroLayers();

  console.log("🖼️ Imagens configuradas:", images);

  if (!layers) {
    console.error("❌ Camadas do Hero não encontradas");
    return;
  }

  if (!images.length) {
    console.error("❌ Nenhuma imagem configurada");
    return;
  }

  stopHeroSlideshow();

  heroIndex = 0;
  activeHeroLayer = 0;

  layers.forEach((layer) => {
    layer.classList.remove("is-active");
  });

  const firstLayer = layers[0];

  loadHeroImage(firstLayer, images[0])
    .then(() => {
      firstLayer.classList.add("is-active");

      console.log("✅ Primeira imagem carregada:", images[0]);

      preloadHeroImages(images);

      if (images.length > 1 && !heroMotionQuery.matches) {
        startHeroSlideshow();
      }
    })
    .catch((error) => {
      console.error("❌ Erro ao carregar Hero:", error);
    });
}

/* =====================================================
   START
===================================================== */

function startHeroSlideshow() {
  const images = Memorial.hero?.images || [];

  if (images.length < 2) return;

  if (heroMotionQuery.matches) return;

  stopHeroSlideshow();

  const interval = Memorial.hero?.interval || 12000;

  heroTimer = window.setInterval(() => {
    changeHeroSlide();
  }, interval);

  console.log(`⏱️ Slideshow iniciado: ${interval}ms`);
}

/* =====================================================
   STOP
===================================================== */

function stopHeroSlideshow() {
  if (!heroTimer) return;

  window.clearInterval(heroTimer);

  heroTimer = null;
}

/* =====================================================
   CHANGE SLIDE
===================================================== */

async function changeHeroSlide() {
  const images = Memorial.hero?.images || [];

  const layers = getHeroLayers();

  if (!layers) return;

  if (images.length < 2) return;

  const nextIndex = (heroIndex + 1) % images.length;

  const nextLayerIndex = activeHeroLayer === 0 ? 1 : 0;

  const currentLayer = layers[activeHeroLayer];

  const nextLayer = layers[nextLayerIndex];

  const nextSource = images[nextIndex];

  try {
    await loadHeroImage(nextLayer, nextSource);

    console.log("🔄 Trocando para:", nextSource);

    nextLayer.classList.add("is-active");

    currentLayer.classList.remove("is-active");

    heroIndex = nextIndex;

    activeHeroLayer = nextLayerIndex;
  } catch (error) {
    console.error("❌ Falha ao trocar imagem:", nextSource, error);
  }
}

/* =====================================================
   LOAD IMAGE
===================================================== */

function loadHeroImage(element, source) {
  return new Promise((resolve, reject) => {
    if (!element || !source) {
      reject(new Error("Elemento ou caminho inválido."));

      return;
    }

    /*
     * Se a camada já contém
     * exatamente essa imagem
     * e ela já terminou de carregar.
     */
    const currentSource = element.getAttribute("src");

    if (
      currentSource === source &&
      element.complete &&
      element.naturalWidth > 0
    ) {
      resolve();
      return;
    }

    const handleLoad = () => {
      cleanup();
      resolve();
    };

    const handleError = () => {
      cleanup();

      reject(new Error(`Não foi possível carregar: ${source}`));
    };

    const cleanup = () => {
      element.removeEventListener("load", handleLoad);

      element.removeEventListener("error", handleError);
    };

    element.addEventListener("load", handleLoad);

    element.addEventListener("error", handleError);

    element.src = source;
  });
}

/* =====================================================
   PRELOAD
===================================================== */

function preloadHeroImages(images) {
  images.forEach((source) => {
    const image = new Image();

    image.src = source;
  });
}

/* =====================================================
   LAYERS
===================================================== */

function getHeroLayers() {
  const first = document.querySelector("#hero-image-current");

  const second = document.querySelector("#hero-image-next");

  if (!first || !second) {
    return null;
  }

  return [first, second];
}

/* =====================================================
   PAGE VISIBILITY
===================================================== */

function initializeHeroVisibility() {
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopHeroSlideshow();
      return;
    }

    const images = Memorial.hero?.images || [];

    if (images.length > 1 && !heroMotionQuery.matches) {
      startHeroSlideshow();
    }
  });
}

/* =====================================================
   REDUCED MOTION
===================================================== */

heroMotionQuery.addEventListener("change", (event) => {
  if (event.matches) {
    stopHeroSlideshow();
    return;
  }

  const images = Memorial.hero?.images || [];

  if (images.length > 1) {
    startHeroSlideshow();
  }
});

/* =====================================================
   SCROLL BUTTON
===================================================== */

function initializeHeroScroll() {
  const button = document.querySelector("#scroll-to-memorial");

  const memorial = document.querySelector("#memorial");

  if (!button || !memorial) {
    return;
  }

  button.addEventListener("click", () => {
    memorial.scrollIntoView({
      behavior: heroMotionQuery.matches ? "auto" : "smooth",
    });
  });
}
