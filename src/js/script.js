import "@fontsource-variable/manrope";

import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/cyrillic-400.css";
import "../sass/style.scss";
import { copy, languages, projects, contact } from "./portfolio.js";
const $ = (s) => document.querySelector(s);
const dialog = $("dialog");
const targets = ["work", "approach", "contact"];
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
const index = (i) => "0" + (i + 1);
const arrow =
  '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 12h18m-8-8 8 8-8 8"/></svg>';
// Three projected meshes, sampled once at startup.
const diagram =
  '<svg class="diagram" aria-hidden="true" viewBox="0 0 540 430" fill="none">' +
  repeat(3, (i) => {
    const point = (x, y) =>
      [
        234 + 124 * x - 96 * y,
        139 +
          i * 78 +
          70 * x +
          60 * y -
          53 * Math.sin(3 * x + 1.6 * y) * (1 - y * y) * (0.95 - i * 0.25),
      ]
        .map(Math.round)
        .join(",");
    const line = (y) => "M" + repeat(51, (k) => point(k / 25 - 1, y) + " ");
    const edge =
      line(-1) +
      repeat(31, (k) => "L" + point(1, k / 15 - 1)) +
      repeat(51, (k) => "L" + point(1 - k / 25, 1)) +
      repeat(31, (k) => "L" + point(-1, 1 - k / 15)) +
      "Z";
    const h = 129 + i * 78;
    return `<g stroke="${i === 2 ? "#cafa70" : i ? "#959fa4" : "#687176"}"><path fill="#101214" d="${edge}"/><path stroke-width=".8" d="${repeat(35, (j) => line(j / 17 - 1))}${repeat(41, (j) => "M" + repeat(31, (k) => point(j / 20 - 1, k / 15 - 1) + " "))}"/><path d="M434 ${h}h48" stroke-dasharray="3 4"/><text x="501" y="${h + 5}" stroke="none" fill="currentColor">${index(i)}</text></g>`;
  }) +
  "</svg>";
const art = [
  repeat(
    19,
    (i) =>
      `<rect x="${70 + i * 5}" y="${20 + i * 3}" width="164" height="120" rx="32" transform="rotate(${i * 4 - 36} 180 100)"/>`,
  ),
  repeat(
    12,
    (i) =>
      `<path transform="translate(${i * 3} ${i * 4})" d="M-50 150 L103 150 Q144 150 134 110 L120 60 Q112 25 153 25 H245 Q290 25 256 66 L196 126 Q170 155 220 155 H400"/>`,
  ),
  repeat(5, (i) =>
    repeat(
      5,
      (j) =>
        `<rect x="${56 + j * 51}" y="${22 + i * 32}" width="44" height="24" rx="3" fill="currentColor" opacity="${j < [2, 4, 5, 3, 1][i] ? 0.8 - i * 0.13 : 0.08}"/>`,
    ),
  ),
];
let lang = "en",
  active,
  status = "",
  timer;
try {
  if (localStorage.getItem("language") === "ru") lang = "ru";
} catch {}
function link(label, url) {
  return url
    ? `<a href="${url}">${label} ${arrow}</a>`
    : `<span>${label} · ${copy[lang].soon}</span>`;
}
function links(p) {
  return (
    '<div class="links">' +
    Object.entries(p.urls)
      .filter(([, url]) => Boolean(url))
      .map(([label, url]) => link(label, url))
      .join("") +
    "</div>"
  );
}
function showCase(i) {
  active = i;
  const t = copy[lang],
    item = t.items[i];
  dialog.innerHTML = `<button class="close">${t.close} ×</button><small>${index(i)}</small><h2 id="case-name">${item.name}</h2><p>${item.type}</p>${["task", "solution", "architecture"].map((key, j) => `<h3>${t.fields[j]}</h3><p>${item[key]}</p>`).join("")}${links(projects[i])}`;
  $(".close").onclick = () => dialog.close();
  const toggle = $(".switch").cloneNode(true);
  toggle.onclick = $(".switch").onclick;
  dialog.prepend(toggle);
  if (!dialog.open) dialog.showModal();
  else
    toggle.querySelector("[aria-pressed=true]").focus({ preventScroll: true });
}
dialog.onclick = (e) => {
  if (e.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      dialog.close();
  }
};
function openPreview(trigger, image, t) {
  const viewer = document.createElement("dialog");
  viewer.className = "viewer";
  viewer.setAttribute("aria-labelledby", "preview-title");
  viewer.innerHTML = `
    <div class="viewer-bar">
      <strong id="preview-title"></strong>
      <button type="button" aria-pressed="true">${t.fit}</button>
      <button type="button" aria-pressed="false">${t.original}</button>
      <button type="button" autofocus>${t.close}</button>
    </div>
    <div class="viewport" tabindex="0"></div>`;
  viewer.querySelector("strong").textContent = image.alt;
  const viewport = viewer.querySelector(".viewport");
  const [fit, original, close] = viewer.querySelectorAll("button");
  viewport.style.setProperty("--ratio", image.naturalWidth / image.naturalHeight);
  viewport.append(image.cloneNode());
  function setScale(full) {
    viewport.classList.toggle("original", full);
    fit.setAttribute("aria-pressed", String(!full));
    original.setAttribute("aria-pressed", String(full));
    viewport.scrollTo(0, 0);
  }
  fit.onclick = () => setScale(false);
  original.onclick = () => setScale(true);
  close.onclick = () => viewer.close();
  viewer.onclick = ({ target }) => {
    if (target === viewer || target === viewport) viewer.close();
  };
  viewer.onclose = () => {
    viewer.remove();
    trigger.focus({ preventScroll: true });
  };
  document.body.append(viewer);
  viewer.showModal();
}

function paired(get) {
  return Object.keys(languages)
    .map(
      (id) =>
        '<span lang="' +
        id +
        '" ' +
        (lang === id ? "" : 'aria-hidden="true"') +
        ">" +
        get(copy[id]) +
        "</span>",
    )
    .join("");
}
function render() {
  const t = copy[lang];
  document.documentElement.lang = lang;
  document.title = t.title;
  $("meta[name=description]").content = t.description;
  $("header").innerHTML =
    `<a class="brand" href="#home"><i></i>${contact.name || t.brand}</a><nav>${targets.map((id, i) => `<a href="#${id}">${t.nav[i]}</a>`).join("")}</nav><div class="switch" role="group" aria-label="${t.language}">${Object.entries(
      languages,
    )
      .map(
        ([id, label]) =>
          `<button lang="${id}" aria-pressed="${lang === id}">${label}</button>`,
      )
      .join(" / ")}</div>`;
  $(".switch").onclick = (e) => {
    if (e.target.tagName !== "BUTTON") return;
    lang = e.target.lang;
    try {
      localStorage.setItem("language", lang);
    } catch {}
    render();
    $(".switch [aria-pressed=true]").focus({ preventScroll: true });
  };
  $("main").innerHTML =
    `<div id="home"><div><h1>${paired((d) => d.heading.join("<br>") + "<b>.</b>")}</h1><p>${paired((d) => d.description)}</p><div class="actions"><a href="#work">${t.actions[0]}${arrow}</a><a href="#contact">${t.actions[1]}${arrow}</a></div></div>${diagram}</div>
<section id="work"><h2>${paired((d) => d.work)}</h2><div class="cards">${projects
      .map((p, i) => {
        const item = t.items[i];
        return `<article><figure><svg aria-hidden="true" viewBox="0 0 360 200" stroke="currentColor" fill="none">${art[i]}</svg><figcaption>${t.preview}</figcaption><img hidden src="${p.preview}" alt="${item.name}"></figure><div class="body"><small>${paired((d) => index(i) + " / " + d.items[i].type)}</small><h3>${paired((d) => d.items[i].name)}</h3><p>${paired((d) => d.items[i].summary || d.items[i].solution)}</p><ul>${p.stack.map((s) => "<li>" + s + "</li>").join("")}</ul>${links(p)}<button data-case="${i}">${t.open}${arrow}</button></div></article>`;
      })
      .join("")}</div></section>
<section id="approach"><h2>${t.approach}</h2>${t.methods.map((_, j) => `<div class="row"><h3>${paired((d) => d.methods[j][0])}</h3><p>${paired((d) => d.methods[j][1])}</p></div>`).join("")}</section>
<section id="contact"><h2>${contact.name || t.contact}</h2><div class="links">${link("Telegram", contact.Telegram)}${link("GitHub", contact.GitHub)}${contact.email ? `<div class="email"><a href="mailto:${contact.email}">${contact.email}</a><button id="copy" aria-live="polite">${t[status || "copy"]}</button></div>` : link(t.email, "")}</div></section>`;
  document.querySelectorAll("figure img").forEach((img) => {
    const reveal = () => {
      if (!img.naturalWidth || !img.hidden) return;
      const trigger = document.createElement("button");
      trigger.type = "button";
      trigger.setAttribute("aria-label", t.enlarge(img.alt));
      trigger.setAttribute("aria-haspopup", "dialog");
      trigger.onclick = () => openPreview(trigger, img, t);
      img.parentNode.replaceChildren(trigger);
      img.hidden = false;
      trigger.append(img);
    };
    img.onload = reveal;
    if (img.complete) reveal();
  });
  document
    .querySelectorAll("[data-case]")
    .forEach((btn) => (btn.onclick = () => showCase(+btn.dataset.case)));
  if (dialog.open) showCase(active);
  if ($("#copy"))
    $("#copy").onclick = async () => {
      try {
        await navigator.clipboard.writeText(contact.email);
        status = "done";
      } catch {
        status = "error";
      }
      $("#copy").textContent = copy[lang][status];
      clearTimeout(timer);
      timer = setTimeout(() => {
        status = "";
        $("#copy").textContent = copy[lang].copy;
      }, 2400);
    };
}
render();
