async function run() {
  const projectsRes = await fetch("public/data/repos.json")
  if (!projectsRes.ok) return
  const projectStack = await projectsRes.json()
  console.log(projectStack)

  const projectStackContainer = document.getElementById("project-stack");
  projectStackContainer.innerHTML = projectStack.map(item => `
    <div class="project-card">
        <div class="project-card-header">
          <img src="${item.icon ?? "assets/project-default.svg"}" alt="${item.name}" class="project-title-icon" />
          <h3 class="project-card-title">${item.name}</h3>
          ${item.lang != null ? `<span class=\"project-lang\">${item.lang}</span>` : ""}
        </div>

        <p class="project-description">${item.description}</p>

        <div class="project-card-footer">
          <div class="badge-grid">
            ${item.tags.map(tag => `<span class="badge">${tag}</span>`).join("")}
          </div>
          ${item.url ? `
            <a href="${item.url}" target="_blank" class="project-link-btn" aria-label="Open ${item.name}">
              <span class="symbol important">open_in_new</span>
            </a>
          ` : ''}
        </div>
      </div>
  `).join("");

  const projectFooterContainer = document.getElementById("project-footer");
  projectFooterContainer.innerHTML = projectStack.map(item => `
    <a href="${item.url}" class="footer-link">${item.name}</a>
  `).join("");
}

run().catch(ex => {
  console.error(ex)
})
