function entrar() {
    let usuario = document.getElementById("usuario").value;
    let senha = document.getElementById("senha").value;
    let mensagem = document.getElementById("mensagem");

    if (usuario == "" || senha == "") {
        mensagem.innerHTML = "Preencha todos os campos.";
        return;
    }

    if (senha.length != 6) {
        mensagem.innerHTML = "A senha deve ter 6 caracteres.";
        return;
    }

    if (usuario != "admin") {
        mensagem.innerHTML = "Usuário não existe.";
        return;
    }

    if (senha != "123456") {
        mensagem.innerHTML = "Senha incorreta.";
        return;
    }

    document.body.innerHTML = `
        <div class="sucesso">
            <h1>Login realizado!</h1>
            <p>Bem-vindo, ${usuario}.</p>
        </div>
    `;
}
