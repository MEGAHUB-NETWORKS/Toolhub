
/**
 * Core rendering engine for the Tools Hub
 */

function renderToolCards(list, containerId = "toolsGrid") {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  container.innerHTML = "";
  if (list.length === 0) {
    container.innerHTML = "<p style='grid-column: 1/-1; text-align: center; padding: 2rem; color: var(--text-dim);'>No tools found matches your search.</p>";
    return;
  }

  list.forEach(tool => {
    const card = document.createElement("a");
    card.className = "card";
    // Using relative path to ensure it works from both root and subfolders
    const prefix = window.location.pathname.includes('/tools/') ? '' : 'tools/';
    card.href = `${prefix}tool.html?id=${tool.id}`;
    card.innerHTML = `
      <div class="icon">${tool.icon}</div>
      <h3>${tool.name}</h3>
      <p>${tool.desc}</p>
    `;
    container.appendChild(card);
  });
}

function initSearch() {
  const search = document.getElementById("search");
  if (!search) return;
  search.addEventListener("input", (e) => {
    const val = e.target.value.toLowerCase();
    const filtered = TOOLS.filter(t => 
      t.name.toLowerCase().includes(val) || 
      t.cat.toLowerCase().includes(val) ||
      t.desc.toLowerCase().includes(val)
    );
    renderToolCards(filtered);
  });
}

function startHub() {
  const grid = document.getElementById("toolsGrid");
  if (!grid) return;

  const params = new URLSearchParams(window.location.search);
  const cat = params.get("name");

  if (cat) {
    // We are on a category page
    const titleEl = document.querySelector('h1');
    if (titleEl) titleEl.innerText = `${cat} Tools`;
    renderToolCards(TOOLS.filter(t => t.cat === cat));
  } else {
    // We are on the homepage
    renderToolCards(TOOLS);
    initSearch();
  }
}

// Execute initialization
if (document.readyState === 'loading') {
  document.addEventListener("DOMContentLoaded", startHub);
} else {
  startHub();
}
