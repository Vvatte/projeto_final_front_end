const CHAVE_DO_ARMAZENAMENTO = "membros-do-clube";

const listaMembros = document.getElementById("membros-lista");

function lerMembros() {
  const textoSalvo = localStorage.getItem(CHAVE_DO_ARMAZENAMENTO);

  if (textoSalvo === null) {
    return [];
  }

  return JSON.parse(textoSalvo);
}

function salvarMembros(membros) {
  const texto = JSON.stringify(membros);
  localStorage.setItem(CHAVE_DO_ARMAZENAMENTO, texto);
}

function criarCardDoMembro(nome) {
  const card = document.createElement("article");
  card.className = "beneficio";

  const titulo = document.createElement("h3");
  titulo.textContent = nome;

  const descricao = document.createElement("p");
  descricao.textContent = "Novo membro do clube";

  card.appendChild(titulo);
  card.appendChild(descricao);

  return card;
}

function mostrarMembros() {
  const membros = lerMembros();

  listaMembros.innerHTML = "";

  for (let i = 0; i < membros.length; i++) {
    const card = criarCardDoMembro(membros[i]);
    listaMembros.appendChild(card);
  }
}

function adicionarMembro(nome) {
  if (nome === "") {
    return;
  }

  const membros = lerMembros();
  membros.unshift(nome);

  salvarMembros(membros);
  mostrarMembros();
}

mostrarMembros();
