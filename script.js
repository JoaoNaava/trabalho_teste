const form = document.getElementById("loginForm");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const usuario = document.getElementById("username").value;
  const senha = document.getElementById("password").value;

  const mensagem = document.getElementById("mensagem");

  // Usuário e senha fixos (simulação)
  if (usuario === "admin" && senha === "1234") {
    mensagem.style.color = "green";
    mensagem.textContent = "Login realizado com sucesso!";

    // Redireciona (opcional)
    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 1500);

  } else {
    mensagem.style.color = "red";
    mensagem.textContent = "Usuário ou senha inválidos!";
  }
});