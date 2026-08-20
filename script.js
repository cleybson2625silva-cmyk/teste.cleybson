

const usuarioCorreto = "admin";
const senhaCorreta = "123456";




const loginForm = document.getElementById("loginForm");

const usernameInput = document.getElementById("username");

const passwordInput = document.getElementById("password");

const message = document.getElementById("message");

const loginCard = document.getElementById("loginCard");

const successCard = document.getElementById("successCard");

const welcomeUser = document.getElementById("welcomeUser");

const logoutButton = document.getElementById("logoutButton");



loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const username = usernameInput.value.trim();

    const password = passwordInput.value;


    

    message.textContent = "";

    message.className = "message";


    

    if (username === "" && password === "") {

        mostrarErro("Preencha o usuário e a senha.");

        return;
    }


    if (username === "") {

        mostrarErro("Digite o usuário.");

        usernameInput.focus();

        return;
    }


    if (password === "") {

        mostrarErro("Digite a senha.");

        passwordInput.focus();

        return;
    }


   

    if (username !== usuarioCorreto) {

        mostrarErro("Usuário não encontrado.");

        usernameInput.focus();

        return;
    }


   
 
    if (password !== senhaCorreta) {

        mostrarErro("Senha incorreta.");

        passwordInput.focus();

        return;
    }


    message.textContent = "Login realizado com sucesso!";
    message.className = "message success";

    welcomeUser.textContent =
        "Usuário conectado: " + username;


    /

    setTimeout(function () {

        loginCard.classList.add("hidden");

        successCard.classList.remove("hidden");

    }, 500);

});




function mostrarErro(texto) {

    message.textContent = texto;

    message.className = "message error";
}



logoutButton.addEventListener("click", function () {

    usernameInput.value = "";

    passwordInput.value = "";

    message.textContent = "";

    message.className = "message";

    successCard.classList.add("hidden");

    loginCard.classList.remove("hidden");

});
