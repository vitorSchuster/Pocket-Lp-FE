const form = document.getElementById("form-login");
const email = document.getElementById("email");
const senha = document.getElementById("senha");
const mensagem = document.getElementById("mensagem");

form.addEventListener("submit", function (evento) {
  evento.preventDefault();

  if (!email.value.includes("@")) {
    mensagem.textContent = "Digite um e-mail válido.";
    mensagem.className = "erro";
    return;
  }

  if (senha.value.length < 8) {
    mensagem.textContent = "A senha precisa ter pelo menos 8 caracteres.";
    mensagem.className = "erro";
    return;
  }

  mensagem.textContent = "Login realizado com sucesso!";
  mensagem.className = "sucesso";
  window.location.href = "../index.html";
});

const botaoMostrar = document.getElementById("mostrar-senha");

botaoMostrar.addEventListener("click", function () {
  if (senha.type === "password") {
    senha.type = "text";
    botaoMostrar.textContent = "Ocultar senha";
  } else {
    senha.type = "password";
    botaoMostrar.textContent = "Mostrar senha";
  }
});

const botaoGoogle = document.getElementById("login-google");
const botaoTelefone = document.getElementById("login-telefone");

botaoGoogle.addEventListener("click", function () {
  mensagem.textContent = "Login com Google ainda não está conectado.";
  mensagem.className = "erro";
});

botaoTelefone.addEventListener("click", function () {
  mensagem.textContent = "Login com telefone ainda não está conectado.";
  mensagem.className = "erro";
});
