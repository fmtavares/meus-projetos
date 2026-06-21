import { get_dados } from "./api.js";

const loadingEl = document.getElementById("loading");
const errorEl = document.getElementById("error");
const emptyEl = document.getElementById("empty");
const listEl = document.getElementById("projects-list");
const addBtn = document.getElementById("add-project-btn");

function show(el) {
  el.classList.remove("hidden");
}

function hide(el) {
  el.classList.add("hidden");
}

function renderProjects(projetos) {
  listEl.innerHTML = projetos
    .map(
      (projeto) => `
        <li class="project-card">
          <h2>${projeto.nome}</h2>
          <p>${projeto.descricao || "Sem descrição"}</p>
        </li>
      `
    )
    .join("");
}

async function loadProjects() {
  try {
    const data = await get_dados();
    const projetos = data.projetos ?? [];

    hide(loadingEl);

    if (projetos.length === 0) {
      show(emptyEl);
      return;
    }

    renderProjects(projetos);
    show(listEl);
  } catch (error) {
    hide(loadingEl);
    errorEl.textContent = `Erro ao carregar projetos: ${error.message}`;
    show(errorEl);
  }
}

addBtn.addEventListener("click", () => {
  alert("Próximo passo: tela ou modal para adicionar projeto.");
});

loadProjects();
