const URL_DA_API = "https://jsonplaceholder.typicode.com/users";
const QUANTIDADE_DE_CLIENTES = 8;

const mensagemClientes = document.getElementById("clientes-status");
const listaClientes = document.getElementById("clientes-lista");
const botaoTentarNovamente = document.getElementById("clientes-retry");

function mostrarCarregando() {
  listaClientes.innerHTML = "";
  botaoTentarNovamente.hidden = true;

  mensagemClientes.className = "clientes-status";
  mensagemClientes.innerHTML =
    '<span class="spinner" aria-hidden="true"></span> Buscando clientes...';
}

function mostrarErro() {
  mensagemClientes.className = "clientes-status clientes-erro";
  mensagemClientes.textContent =
    "Não foi possível carregar os clientes agora. Verifique sua conexão e tente novamente.";

  botaoTentarNovamente.hidden = false;
}

function criarCardDoCliente(cliente) {
  const card = document.createElement("article");
  card.className = "beneficio";

  const titulo = document.createElement("h3");
  titulo.textContent = cliente.name;

  const empresa = document.createElement("p");
  empresa.textContent = cliente.company.name;

  card.appendChild(titulo);
  card.appendChild(empresa);

  return card;
}

function mostrarClientes(clientes) {
  mensagemClientes.textContent = "";

  for (let i = 0; i < QUANTIDADE_DE_CLIENTES; i++) {
    const card = criarCardDoCliente(clientes[i]);
    listaClientes.appendChild(card);
  }
}

async function buscarClientes() {
  mostrarCarregando();

  try {
    const resposta = await fetch(URL_DA_API);

    if (!resposta.ok) {
      throw new Error("A API respondeu com erro: " + resposta.status);
    }

    const clientes = await resposta.json();
    mostrarClientes(clientes);
  } catch (erro) {
    mostrarErro();
  }
}

botaoTentarNovamente.addEventListener("click", buscarClientes);

buscarClientes();
