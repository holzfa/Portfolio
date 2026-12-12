const projectStack = [
  {
    title: "Vura",
    icon: "https://raw.githubusercontent.com/holzfa/Vura/refs/heads/main/assets/vura.svg",
    badges: ["Kotlin", "Compiler", "Backend"],
    description: "Eine strikte und kompilierte Programmiersprache, die Performance mit intuitivem Syntax kombiniert.",
    url: "https://github.com/holzfa/Vura"
  },
  {
    title: "Cui",
    icon: "https://raw.githubusercontent.com/holzfa/Cui/refs/heads/main/assets/cui.svg",
    badges: ["Kotlin", "Tui", "Cli"],
    description: "Der einfache weg um eine Terminal UI zu erstellen.",
    url: "https://github.com/holzfa/Cui"
  }
  // {
  //   title: "",
  //   icon: "",
  //   badges: [],
  //   description: "",
  //   url: ""
  // }
];
const projectStackContainer = document.getElementById("project-stack");
projectStackContainer.innerHTML = projectStack.map(item => `
  <div class="project-card">
      <div class="project-card-header">
        <img src="${item.icon}" alt="${item.title}" class="project-title-icon" />
        <h3 class="project-card-title">${item.title}</h3>
      </div>

      <p class="project-description">${item.description}</p>

      <div class="project-card-footer">
        <div class="badge-grid">
          ${item.badges.map(badge => `<span class="badge">${badge}</span>`).join("")}
        </div>
        ${item.url ? `
          <a href="${item.url}" target="_blank" class="project-link-btn" aria-label="Open ${item.title}">
            <span class="symbol important">open_in_new</span>
          </a>
        ` : ''}
      </div>
    </div>
`).join("");

const projectFooterContainer = document.getElementById("project-footer");
projectFooterContainer.innerHTML = projectStack.map(item => `
  <a href="${item.url}" class="footer-link">${item.title}</a>
`).join("");
