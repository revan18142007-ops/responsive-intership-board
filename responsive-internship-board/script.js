const listElement = document.querySelector("#internship-list");
const searchInput = document.querySelector("#search-input");
const domainFilter = document.querySelector("#domain-filter");
const resultCount = document.querySelector("#result-count");
const statusMessage = document.querySelector("#status-message");
const clearSearchButton = document.querySelector("#clear-search");
const resetButton = document.querySelector("#reset-filters");
const detailsDialog = document.querySelector("#details-dialog");
const dialogContent = document.querySelector("#dialog-content");
const dialogClose = document.querySelector("#dialog-close");

let internships = [];

function showStatus(message, type = "info") {
  statusMessage.textContent = message;
  statusMessage.className = type === "error" ? "status-message error" : "status-message";
  statusMessage.hidden = false;
}

function hideStatus() {
  statusMessage.hidden = true;
  statusMessage.textContent = "";
  statusMessage.className = "status-message";
}

function safeText(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);
}

function createCard(internship) {
  const initials = internship.company.split(/\s+/).map(word => word[0]).join("").slice(0, 2).toUpperCase();
  const skills = internship.skills.map(safeText).join(" · ");
  return `
    <article class="internship-card">
      <div class="card-top">
        <div class="company-avatar" aria-hidden="true">${safeText(initials)}</div>
        <span class="tag">${safeText(internship.type)}</span>
      </div>
      <h3>${safeText(internship.title)}</h3>
      <p class="company-name">${safeText(internship.company)}</p>
      <div class="card-meta">
        <span>▦ ${safeText(internship.domain)}</span>
        <span>⌖ ${safeText(internship.location)}</span>
        <span>◷ ${safeText(internship.duration)}</span>
      </div>
      <div class="card-bottom">
        <span class="stipend">${safeText(internship.stipend)}</span>
        <button class="details-button" type="button" data-id="${Number(internship.id)}" aria-label="View details for ${safeText(internship.title)}">View details</button>
      </div>
    </article>`;
}

function renderInternships(items) {
  listElement.innerHTML = "";
  resultCount.textContent = `${items.length} ${items.length === 1 ? "opportunity" : "opportunities"} found`;
  if (items.length === 0) {
    listElement.innerHTML = `
      <div class="empty-state">
        <strong>No internships found</strong>
        Try another keyword or choose a different domain.
        <br><button type="button" id="empty-reset">Clear filters</button>
      </div>`;
    document.querySelector("#empty-reset").addEventListener("click", resetFilters);
    return;
  }
  listElement.innerHTML = items.map(createCard).join("");
}

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  const domain = domainFilter.value;
  const filtered = internships.filter(item => {
    const searchable = [item.title, item.company, item.domain, item.location, ...item.skills].join(" ").toLowerCase();
    const matchesQuery = searchable.includes(query);
    const matchesDomain = domain === "all" || item.domain === domain;
    return matchesQuery && matchesDomain;
  });
  clearSearchButton.hidden = searchInput.value.length === 0;
  hideStatus();
  renderInternships(filtered);
}

function resetFilters() {
  searchInput.value = "";
  domainFilter.value = "all";
  applyFilters();
  searchInput.focus();
}

function openDetails(id) {
  const item = internships.find(internship => internship.id === id);
  if (!item) return;
  dialogContent.innerHTML = `
    <h2 id="dialog-title">${safeText(item.title)}</h2>
    <p>${safeText(item.company)} · ${safeText(item.domain)}</p>
    <div class="dialog-detail-list">
      <p><strong>Location:</strong> ${safeText(item.location)}</p>
      <p><strong>Duration:</strong> ${safeText(item.duration)}</p>
      <p><strong>Stipend:</strong> ${safeText(item.stipend)}</p>
      <p><strong>Skills:</strong> ${item.skills.map(safeText).join(", ")}</p>
    </div>
    <p>${safeText(item.description)}</p>
    <p class="dialog-note">This is a fictional sample listing for this learning project. It is not an active job offer.</p>`;
  detailsDialog.showModal();
}

async function loadInternships() {
  try {
    showStatus("Loading internship opportunities…");
    const response = await fetch("data/internships.json");
    if (!response.ok) throw new Error(`Could not load records (${response.status}).`);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error("The internship data format is invalid.");
    internships = data;
    hideStatus();
    applyFilters();
  } catch (error) {
    resultCount.textContent = "Opportunities unavailable";
    listElement.innerHTML = "";
    showStatus("We couldn't load the internship list. Please run this project with VS Code Live Server or a local web server, then refresh the page. " + error.message, "error");
  }
}

searchInput.addEventListener("input", applyFilters);
domainFilter.addEventListener("change", applyFilters);
clearSearchButton.addEventListener("click", () => {
  searchInput.value = "";
  applyFilters();
  searchInput.focus();
});
resetButton.addEventListener("click", resetFilters);
listElement.addEventListener("click", event => {
  const button = event.target.closest(".details-button");
  if (button) openDetails(Number(button.dataset.id));
});
dialogClose.addEventListener("click", () => detailsDialog.close());
detailsDialog.addEventListener("click", event => {
  if (event.target === detailsDialog) detailsDialog.close();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && detailsDialog.open) detailsDialog.close();
});

loadInternships();
