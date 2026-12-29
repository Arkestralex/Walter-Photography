const PHOTO_DATA_URL = "metadata/photos.json";
const CATEGORY_LABELS = {
  architecture: "Arquitectura",
  urban: "Urbana",
  nature: "Naturaleza",
  details: "Detalles"
};

const grid = document.querySelector("#galleryGrid");
const count = document.querySelector("#galleryCount");
const searchInput = document.querySelector("#searchInput");
const dialog = document.querySelector("#photoDialog");
const dialogContent = document.querySelector("#dialogContent");
let photos = [];
let activeFilter = "all";
let searchTerm = "";

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

function photoCard(photo, index) {
  const title = escapeHTML(photo.title || "Sin título");
  const category = CATEGORY_LABELS[photo.category] || "Sin categoría";
  const image = photo.thumbnail || photo.image;
  const visual = image
    ? `<img src="${escapeHTML(image)}" alt="${escapeHTML(photo.alt || photo.title || "Fotografía")}" loading="lazy">`
    : `<div class="photo-placeholder"><span>FOTOGRAFÍA / ${String(index + 1).padStart(3, "0")}</span></div>`;
  return `
    <article class="photo-card" tabindex="0" role="button" data-photo-id="${escapeHTML(photo.id)}" aria-label="Ver ${title}">
      <div class="photo-image">${visual}<div class="photo-overlay">VER FOTOGRAFÍA ↗</div></div>
      <div class="photo-meta">
        <div><div class="photo-title">${title}</div><div class="photo-category">${escapeHTML(category)}</div></div>
        <span class="photo-category">${escapeHTML(photo.year || "")}</span>
      </div>
    </article>`;
}

function renderGallery() {
  const filtered = photos.filter(photo => {
    const matchesCategory = activeFilter === "all" || photo.category === activeFilter;
    const haystack = [photo.title, photo.description, photo.location, photo.category, ...(photo.tags || [])].join(" ").toLowerCase();
    return matchesCategory && haystack.includes(searchTerm);
  });
  grid.innerHTML = filtered.length
    ? filtered.map(photoCard).join("")
    : `<div class="empty-state"><strong>El archivo todavía está en silencio.</strong>No hay fotografías que coincidan. Agregá imágenes en <code>metadata/photos.json</code> o probá otra búsqueda.</div>`;
  count.textContent = `${filtered.length} ${filtered.length === 1 ? "fotografía" : "fotografías"} en el archivo`;
}

function openPhoto(id) {
  const photo = photos.find(item => item.id === id);
  if (!photo) return;
  const image = photo.image
    ? `<img class="dialog-photo" src="${escapeHTML(photo.image)}" alt="${escapeHTML(photo.alt || photo.title)}">`
    : `<div class="photo-placeholder" style="min-height:300px">IMAGEN PENDIENTE DE PUBLICACIÓN</div>`;
  const licenseName = photo.license || "CC BY 4.0";
  dialogContent.innerHTML = `
    ${image}
    <div class="dialog-info">
      <p class="eyebrow">${escapeHTML(CATEGORY_LABELS[photo.category] || "FOTOGRAFÍA")} / ${escapeHTML(photo.year || "")}</p>
      <h3>${escapeHTML(photo.title || "Sin título")}</h3>
      <p>${escapeHTML(photo.description || "Sin descripción.")}</p>
      <p>${photo.location ? `Ubicación: ${escapeHTML(photo.location)}.` : ""} ${photo.camera ? `Equipo: ${escapeHTML(photo.camera)}.` : ""}</p>
      <div class="dialog-license">© ${escapeHTML(photo.year || new Date().getFullYear())} Walter. Autoría: Walter. Licencia: <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">${escapeHTML(licenseName)}</a>. Al reutilizar esta obra, indicá la autoría y enlazá la licencia.</div>
    </div>`;
  dialog.showModal();
}

grid.addEventListener("click", event => {
  const card = event.target.closest("[data-photo-id]");
  if (card) openPhoto(card.dataset.photoId);
});
grid.addEventListener("keydown", event => {
  if (event.key === "Enter" || event.key === " ") {
    const card = event.target.closest("[data-photo-id]");
    if (card) { event.preventDefault(); openPhoto(card.dataset.photoId); }
  }
});
document.querySelector("#dialogClose").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});

document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    renderGallery();
  });
});
searchInput.addEventListener("input", () => {
  searchTerm = searchInput.value.trim().toLowerCase();
  renderGallery();
});

const themeToggle = document.querySelector("#themeToggle");
const themeIcon = document.querySelector("#themeIcon");
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("wp-theme", theme);
  themeIcon.textContent = theme === "light" ? "☾" : "☼";
  themeToggle.setAttribute("aria-label", theme === "light" ? "Cambiar a tema oscuro" : "Cambiar a tema claro");
}
const savedTheme = localStorage.getItem("wp-theme");
const preferredTheme = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
setTheme(savedTheme || preferredTheme);
themeToggle.addEventListener("click", () => setTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light"));
document.querySelector("#currentYear").textContent = new Date().getFullYear();

fetch(PHOTO_DATA_URL)
  .then(response => {
    if (!response.ok) throw new Error("No se pudo cargar el catálogo.");
    return response.json();
  })
  .then(data => {
    photos = Array.isArray(data.photos) ? data.photos : [];
    renderGallery();
  })
  .catch(error => {
    console.error(error);
    grid.innerHTML = `<div class="empty-state"><strong>No se pudo cargar el archivo.</strong>Verificá que <code>metadata/photos.json</code> esté publicado junto con el sitio.</div>`;
    count.textContent = "Catálogo no disponible";
  });
