const formulario = document.getElementById("form-cadastro");
const campoNome = document.getElementById("nome");
const botaoEnviar = document.getElementById("btn-enviar");
const mensagemFormulario = document.getElementById("form-status");

const TEXTO_BOTAO_NORMAL = "Quero entrar no clube";
const TEXTO_BOTAO_ENVIANDO = "Aguarde...";
const TEXTO_SUCESSO = "Cadastro realizado! Bem-vindo ao clube.";
const TEMPO_DE_ENVIO = 2000;

function bloquearBotao() {
  botaoEnviar.disabled = true;
  botaoEnviar.textContent = TEXTO_BOTAO_ENVIANDO;
}

function liberarBotao() {
  botaoEnviar.disabled = false;
  botaoEnviar.textContent = TEXTO_BOTAO_NORMAL;
}

function finalizarEnvio(nomeDigitado) {
  liberarBotao();
  formulario.reset();
  adicionarMembro(nomeDigitado);
  mensagemFormulario.textContent = TEXTO_SUCESSO;
}

function enviarFormulario(evento) {
  evento.preventDefault();

  const nomeDigitado = campoNome.value.trim();

  mensagemFormulario.textContent = "";
  bloquearBotao();

  setTimeout(function () {
    finalizarEnvio(nomeDigitado);
  }, TEMPO_DE_ENVIO);
}

formulario.addEventListener("submit", enviarFormulario);
