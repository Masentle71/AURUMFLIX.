"use strict";

const STORAGE_KEY = "aurumflixMyList";   
const DATA_URL = "data/titles.json";     
let allTitles = [];                     
let detailsModal = null;                 
let activeTitleId = null;                
const page = document.body.dataset.page; 


function esc(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function $(selector, scope = document) { return scope.querySelector(selector); }
function $all(selector, scope = document) { return Array.from(scope.querySelectorAll(selector)); }
function findTitle(id) { return allTitles.find((t) => t.id === Number(id)); }


function getList() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    return []; 
  }
}
function saveList(ids) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(ids)); }
  catch (err) { showToast("Your browser is blocking storage, so My List cannot be saved.", "warning"); }
}
function isInList(id) { return getList().includes(Number(id)); }

function toggleList(id) {            
  const numericId = Number(id);
  const list = getList();
  const title = findTitle(numericId);
  const name = title ? title.title : "Title";
  if (list.includes(numericId)) {
    saveList(list.filter((x) => x !== numericId));
    showToast(`"${name}" removed from My List.`, "secondary");
  } else {
    list.push(numericId);
    saveList(list);
    showToast(`"${name}" added to My List.`, "success");
  }
  refreshListUI();
}

function refreshListUI() {
  const count = getList().length;
  $all("[data-list-count]").forEach((el) => { el.textContent = count; el.hidden = count === 0; });
  $all('[data-action="toggle-list"]').forEach((btn) => {
    const inList = isInList(btn.dataset.id);
    btn.textContent = inList ? "✓ In My List" : "+ My List";
    btn.setAttribute("aria-pressed", String(inList));
  });
  if (page === "mylist") renderMyList();
}


function showToast(message, kind = "success") {
  let box = $("#toastBox");
  if (!box) {
    box = document.createElement("div");
    box.id = "toastBox";
    box.className = "toast-container position-fixed bottom-0 end-0 p-3";
    box.style.zIndex = 3000;
    document.body.appendChild(box);
  }
  const el = document.createElement("div");
  el.className = `toast align-items-center text-bg-${kind} border-0`;
  el.setAttribute("role", "status");
  el.innerHTML = `<div class="d-flex"><div class="toast-body">${esc(message)}</div>
    <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button></div>`;
  box.appendChild(el);
  const toast = new bootstrap.Toast(el, { delay: 2600 });
  el.addEventListener("hidden.bs.toast", () => el.remove());
  toast.show();
}


async function loadTitles(statusEl) {
  const setStatus = (html) => { if (statusEl) statusEl.innerHTML = html; };
  setStatus('<div class="alert alert-info py-2 mb-0" role="status"><span class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>Loading the catalogue…</div>');
  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    allTitles = await response.json();
    setStatus("");
  } catch (err) {
    
    if (typeof FALLBACK_TITLES !== "undefined") {
      allTitles = FALLBACK_TITLES;
      setStatus('<div class="alert alert-warning py-2 mb-0" role="alert">We could not reach the live catalogue file, so you are seeing the built-in copy instead.</div>');
    } else {
      allTitles = [];
      setStatus('<div class="alert alert-danger py-2 mb-0" role="alert">Sorry, the catalogue could not be loaded. Please check your connection and refresh the page.</div>');
    }
  }
  return allTitles;
}


function cardHTML(t, compact = false) {
  const inList = isInList(t.id);
  return `<article class="title-card${compact ? " compact" : ""}" data-id="${t.id}">
    <button class="poster-btn" type="button" data-action="details" data-id="${t.id}" aria-label="View details for ${esc(t.title)}">
      <img src="${esc(t.poster)}" alt="Poster for ${esc(t.title)}" width="400" height="600" loading="lazy">
      <span class="type-badge">${esc(t.type)}</span>
      <span class="play-overlay" aria-hidden="true">▶</span>
    </button>
    <div class="card-info">
      <h3>${esc(t.title)}</h3>
      <p class="meta">${esc(t.genre)} · ${esc(t.year)} · ${esc(t.duration)}</p>
      <p class="desc">${esc(t.short)}</p>
      <div class="card-actions">
        <button type="button" class="btn btn-sm btn-aurum" data-action="details" data-id="${t.id}">Details</button>
        <button type="button" class="btn btn-sm btn-outline-light" data-action="toggle-list" data-id="${t.id}" aria-pressed="${inList}">${inList ? "✓ In My List" : "+ My List"}</button>
      </div>
    </div>
  </article>`;
}

function renderRow(containerId, titles, compact = true) {
  const box = document.getElementById(containerId);
  if (!box) return;
  let html = "";
  for (const t of titles) { html += cardHTML(t, compact); } 
  box.innerHTML = html;
}


function openDetails(id, autoplay = false) {
  const t = findTitle(id);
  if (!t) return;
  activeTitleId = t.id;
  $("#detailsTitle").textContent = t.title;
  const poster = $("#detailsPoster");
  poster.src = t.poster;
  poster.alt = `Poster for ${t.title}`;
  $("#detailsMeta").innerHTML = [t.type, t.genre, t.year, t.duration, `Rated ${t.rating}`].map((m) => `<span>${esc(m)}</span>`).join("");
  $("#detailsSynopsis").textContent = t.synopsis;
  $("#detailsCredit").textContent = (t.sample ? "Sample clip shown as a placeholder trailer. " : "") + t.trailer.credit;
  const body = $("#detailsModal .modal-body");
  if (body) body.scrollTop = 0;
  const player = $("#playerWrap");
  player.innerHTML = "";
  player.hidden = true;
  const links = $("#detailsLinks");
  links.innerHTML = t.trailer.page ? `<a href="${esc(t.trailer.page)}" target="_blank" rel="noopener">Official page of the clip ↗</a>` : "";
  renderRelated(t);
  $("#modalListBtn").dataset.id = t.id;
  refreshListUI();
  detailsModal.show();
  if (autoplay) playTrailer();
}

function relatedTitles(t, limit = 4) {        
  return allTitles
    .filter((o) => o.id !== t.id)
    .map((o) => ({ o, score: (o.genre === t.genre ? 5 : 0) + (o.type === t.type ? 2 : 0) + o.rows.filter((r) => t.rows.includes(r)).length }))
    .sort((a, b) => b.score - a.score || a.o.title.localeCompare(b.o.title))
    .slice(0, limit)
    .map((x) => x.o);
}

function renderRelated(t) {
  const box = $("#relatedRow");
  if (!box) return;
  box.innerHTML = relatedTitles(t).map((o) => `<button type="button" class="related-item" data-action="details" data-id="${o.id}" aria-label="Open ${esc(o.title)}">
      <img src="${esc(o.poster)}" alt="Poster for ${esc(o.title)}" width="400" height="600" loading="lazy">
      <span class="related-play" aria-hidden="true">▶</span>
      <span class="related-name">${esc(o.title)}</span>
      <span class="related-meta">${esc(o.genre)} · ${esc(o.year)}</span>
    </button>`).join("");
}

function playTrailer() {
  const t = findTitle(activeTitleId);
  if (!t) return;
  const player = $("#playerWrap");
  if (t.trailer.kind === "youtube") {
    player.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${esc(t.trailer.src)}?autoplay=1&rel=0" title="Trailer for ${esc(t.title)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  } else {
    player.innerHTML = `<video controls autoplay playsinline preload="metadata" aria-label="Trailer for ${esc(t.title)}">
      <source src="${esc(t.trailer.src)}" type="video/mp4">Your browser does not support HTML5 video.</video>`;
    const video = $("video", player);
    video.addEventListener("error", () => {
      player.innerHTML = `<div class="p-4 text-center">The clip could not be played here. <a href="${esc(t.trailer.page)}" target="_blank" rel="noopener">Open it on the official page ↗</a></div>`;
    }, true);
  }
  player.hidden = false;
  player.scrollIntoView({ behavior: "smooth", block: "nearest" });
}


function filterTitles(titles, query, genre, type) {
  const q = query.trim().toLowerCase();
  const result = [];
  for (const t of titles) {
    const matchesText = q === "" || t.title.toLowerCase().includes(q) || t.short.toLowerCase().includes(q) || t.synopsis.toLowerCase().includes(q);
    const matchesGenre = genre === "all" || t.genre === genre;
    const matchesType = type === "all" || t.type === type;
    if (matchesText && matchesGenre && matchesType) result.push(t);
  }
  return result;
}

function fillSelect(select, values) {
  for (const v of values) {
    const opt = document.createElement("option");
    opt.value = v; opt.textContent = v;
    select.appendChild(opt);
  }
}

function initBrowse() {
  const grid = $("#catalogueGrid");
  const search = $("#searchInput");
  const genre = $("#genreFilter");
  const type = $("#typeFilter");
  const sort = $("#sortSelect");
  const count = $("#resultCount");
  fillSelect(genre, [...new Set(allTitles.map((t) => t.genre))].sort());
  fillSelect(type, [...new Set(allTitles.map((t) => t.type))].sort());

  const params = new URLSearchParams(location.search);
  if (params.get("q")) search.value = params.get("q");
  if (params.get("genre")) genre.value = params.get("genre");

  function update() {
    let results = filterTitles(allTitles, search.value, genre.value, type.value);
    if (sort.value === "newest") results = [...results].sort((a, b) => b.year - a.year);
    else if (sort.value === "az") results = [...results].sort((a, b) => a.title.localeCompare(b.title));
    count.textContent = `${results.length} of ${allTitles.length} titles`;
    if (results.length === 0) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><div class="big" aria-hidden="true">🎬</div><p class="mb-1">No titles match your search.</p><p class="mb-0">Try a different word or reset the filters.</p></div>`;
    } else {
      grid.innerHTML = results.map((t) => cardHTML(t)).join("");
    }
  }
  search.addEventListener("input", update);   
  genre.addEventListener("change", update);   
  type.addEventListener("change", update);
  sort.addEventListener("change", update);
  $("#resetFilters").addEventListener("click", () => { search.value = ""; genre.value = "all"; type.value = "all"; sort.value = "default"; update(); });
  update();
}


function initHome() {
  const featured = allTitles.find((t) => t.featured) || allTitles[0];
  if (featured) {
    const hero = $("#hero");
    hero.style.backgroundImage = `url('${featured.backdrop}')`;
    $("#heroTitle").textContent = featured.title;
    $("#heroText").textContent = featured.short;
    $("#heroMeta").innerHTML = [featured.type, featured.genre, featured.year, featured.duration].map((m) => `<span>${esc(m)}</span>`).join("");
    hero.dataset.id = featured.id;
    $("#heroTrailer").dataset.id = featured.id;
    $("#heroInfo").dataset.id = featured.id;
    const listBtn = $("#heroList");
    listBtn.dataset.id = featured.id;
  }
  renderRow("rowTrending", allTitles.filter((t) => t.rows.includes("trending")));
  renderRow("rowNew", allTitles.filter((t) => t.rows.includes("new")));
  renderRow("rowPopular", allTitles.filter((t) => t.rows.includes("popular")));
  renderRow("rowRecommended", allTitles.filter((t) => t.rows.includes("recommended")));
  // Genre shortcuts
  const chips = $("#genreChips");
  if (chips) {
    chips.innerHTML = [...new Set(allTitles.map((t) => t.genre))].sort()
      .map((g) => `<a class="btn btn-sm btn-outline-light" href="browse.html?genre=${encodeURIComponent(g)}">${esc(g)}</a>`).join("");
  }
}

function renderMyList() {
  const grid = $("#myListGrid");
  const ids = getList();
  const items = ids.map((id) => findTitle(id)).filter(Boolean);
  $("#myListCount").textContent = items.length === 1 ? "1 title saved" : `${items.length} titles saved`;
  $("#clearList").hidden = items.length === 0;
  if (items.length === 0) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><div class="big" aria-hidden="true">📺</div>
      <p class="mb-2">Your list is empty.</p><a class="btn btn-aurum" href="browse.html">Browse the catalogue</a></div>`;
    return;
  }
  grid.innerHTML = items.map((t) => cardHTML(t)).join("");
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function showFormMessage(form, text, kind) {
  const box = $(".form-message", form);
  box.innerHTML = `<div class="alert alert-${kind} py-2 mb-0" role="${kind === "danger" ? "alert" : "status"}">${esc(text)}</div>`;
}

function setupForm(formId, validator, successText) {
  const form = document.getElementById(formId);
  if (!form) return;
  form.addEventListener("submit", (event) => { 
    event.preventDefault();
    form.classList.add("was-validated");
    if (!form.checkValidity()) {
      showFormMessage(form, "Please fix the highlighted fields and try again.", "danger");
      return;
    }
    const problem = validator(form);  
    if (problem) {
      showFormMessage(form, problem, "danger");
      return;
    }
    showFormMessage(form, successText(form), "success");
    form.reset();
    form.classList.remove("was-validated");
  });
}

function initForms() {
  setupForm("signinForm",
    (f) => (EMAIL_PATTERN.test(f.elements.email.value.trim()) ? "" : "That email address does not look right. Use the format name@example.com."),
    () => "Demo only: no account was created and nothing was saved. In a real service you would now be signed in.");

  setupForm("signupForm",
    (f) => {
      const name = f.elements.displayName.value.trim();
      if (!/^[A-Za-z][A-Za-z '\-]{2,}$/.test(name)) return "Display name must start with a letter and use letters only (minimum 3 characters).";
      if (!EMAIL_PATTERN.test(f.elements.email.value.trim())) return "That email address does not look right.";
      if (f.elements.genre.value === "") return "Please choose a favourite genre.";
      return "";
    },
    (f) => `Demo only: welcome, ${f.elements.displayName.value.trim()}! No account was created and no data was stored.`);

  setupForm("contactForm",
    (f) => {
      if (f.elements.message.value.trim().split(/\s+/).length < 3) return "Please write at least three words so we can help you.";
      return "";
    },
    () => "Thank you! This is a demonstration form, so your message was not actually sent.");
}

document.addEventListener("click", (event) => { 
  const el = event.target.closest("[data-action]");
  if (!el) return;
  const action = el.dataset.action;
  if (action === "details") openDetails(el.dataset.id);
  else if (action === "toggle-list") toggleList(el.dataset.id);
  else if (action === "hero-trailer") openDetails(el.dataset.id, true);
  else if (action === "play") playTrailer();
  else if (action === "clear-list") { saveList([]); showToast("My List cleared.", "secondary"); refreshListUI(); }
});


document.addEventListener("DOMContentLoaded", async () => {
  const modalEl = $("#detailsModal");
  if (modalEl) {
    detailsModal = new bootstrap.Modal(modalEl);
    modalEl.addEventListener("hidden.bs.modal", () => { $("#playerWrap").innerHTML = ""; }); 
  }
  if (page === "signin" || page === "about") { initForms(); }
  if (["home", "browse", "mylist"].includes(page)) {
    await loadTitles($("#status"));
    if (page === "home") initHome();
    if (page === "browse") initBrowse();
    if (page === "mylist") renderMyList();
  }
  refreshListUI(); 
});
