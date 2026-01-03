
function renderToolCards(list, containerId = "toolsGrid") {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = "";
  list.forEach(tool => {
    const card = document.createElement("a");
    card.className = "card";
    card.href = `tools/tool.html?id=${tool.id}`;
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
      t.cat.toLowerCase().includes(val)
    );
    renderToolCards(filtered);
  });
}

// Initial renders
document.addEventListener("DOMContentLoaded", () => {
  const path = window.location.pathname;
  if (path.includes("index.html") || path === "/") {
    renderToolCards(TOOLS);
    initSearch();
  } else if (path.includes("category.html")) {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("name");
    if (cat) {
      document.title = `${cat} Tools - Tools Hub`;
      renderToolCards(TOOLS.filter(t => t.cat === cat));
    }
  }
});
