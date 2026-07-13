/* =====================================================
   PROJETO LEGADO
   Timeline
===================================================== */

function renderTimeline() {
  const container = document.getElementById("timeline-container");

  if (!container) {
    console.warn("Timeline não encontrada.");
    return;
  }

  const timeline = Memorial.timeline || [];

  container.innerHTML = "";

  timeline.forEach((event) => {
    container.appendChild(createTimelineItem(event));
  });
}

/* =====================================================
   ITEM
===================================================== */

function createTimelineItem(event) {
  const article = document.createElement("article");

  article.className = "timeline-item";

  /*
   * marcador
   */

  const marker = document.createElement("div");

  marker.className = "timeline-marker";

  /*
   * conteúdo
   */

  const content = document.createElement("div");

  content.className = "timeline-content";

  /*
   * ano
   */

  const year = document.createElement("span");

  year.className = "timeline-year";

  year.textContent = event.year;

  /*
   * título
   */

  const title = document.createElement("h3");

  title.textContent = event.title;

  /*
   * descrição
   */

  const description = document.createElement("p");

  description.textContent = event.description;

  content.append(year, title, description);

  /*
   * citação
   */

  if (event.quote) {
    content.appendChild(createTimelineQuote(event.quote));
  }

  /*
   * imagem
   */

  if (event.image) {
    content.appendChild(createTimelineImage(event.image, event.caption));
  }

  article.append(marker, content);

  return article;
}

/* =====================================================
   QUOTE
===================================================== */

function createTimelineQuote(text) {
  const blockquote = document.createElement("blockquote");

  blockquote.className = "timeline-quote";

  blockquote.textContent = text;

  return blockquote;
}

/* =====================================================
   IMAGE
===================================================== */

function createTimelineImage(src, caption) {
  const figure = document.createElement("figure");

  figure.className = "timeline-image";

  const image = document.createElement("img");

  image.src = src;

  image.alt = caption || "";

  figure.appendChild(image);

  if (caption) {
    const figcaption = document.createElement("figcaption");

    figcaption.textContent = caption;

    figure.appendChild(figcaption);
  }

  return figure;
}
