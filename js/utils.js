/* =====================================================
   PROJETO LEGADO
   Utils
===================================================== */

const $ = (selector) => document.querySelector(selector);

const $$ = (selector) => document.querySelectorAll(selector);

function setText(selector, value = "") {
  const element = $(selector);

  if (!element) return;

  element.textContent = value;
}

function setHTML(selector, value = "") {
  const element = $(selector);

  if (!element) return;

  element.innerHTML = value;
}

function setImage(selector, src, alt = "") {
  const image = $(selector);

  if (!image) return;

  image.src = src;
  image.alt = alt;
}

function formatYears(birth, death) {
  const years = [];

  if (birth) years.push(birth);
  if (death) years.push(death);

  return years.join(" • ");
}
