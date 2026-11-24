// ===============================================================
// login.js — tela de login e cadastro (Firebase Authentication)
// A senha NUNCA passa pelo nosso código nem fica guardada por nós:
// o Firebase cuida de tudo (incluindo a criptografia).
// ===============================================================
import { auth, googleProvider, configurado } from "./firebase-config.js";
import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    updateProfile,
    sendEmailVerification,
    sendPasswordResetEmail,
    signInWithPopup
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const PAGINA_INICIAL = "index.html";

const formEntrar = document.querySelector("#form-entrar");
const formCriar = document.querySelector("#form-criar");
const abaEntrar = document.querySelector("#aba-entrar");
const abaCriar = document.querySelector("#aba-criar");
const aviso = document.querySelector("#aviso");
const sucesso = document.querySelector("#sucesso");
const botaoGoogle = document.querySelector("#botao-google");

if (!configurado) document.querySelector("#aviso-config").hidden = false;

// Quem já está logado vai direto para a página inicial
auth.authStateReady().then(() => {
    if (auth.currentUser) window.location.replace(PAGINA_INICIAL);
});

// ---------------------------------------------------------------
// Mensagens
// ---------------------------------------------------------------
function mostrarAviso(texto, tipo = "erro") {
    aviso.textContent = texto;
    aviso.className = "aviso aviso-" + tipo;
    aviso.hidden = false;
}

function limparAviso() {
    aviso.hidden = true;
}

const erros = {
    "auth/invalid-email": "Esse e-mail não parece válido.",
    "auth/invalid-credential": "E-mail ou senha incorretos.",
    "auth/wrong-password": "E-mail ou senha incorretos.",
    "auth/user-not-found": "E-mail ou senha incorretos.",
    "auth/email-already-in-use": "Já existe uma conta com esse e-mail. Tente entrar.",
    "auth/weak-password": "Escolha uma senha mais forte (mínimo de 8 caracteres).",
    "auth/too-many-requests": "Muitas tentativas. Aguarde alguns minutos e tente de novo.",
    "auth/network-request-failed": "Sem conexão com a internet. Verifique e tente de novo.",
    "auth/user-disabled": "Essa conta foi desativada.",
    "auth/unauthorized-domain": "Este endereço não está autorizado no Firebase. Abra o site por http://localhost (veja as instruções)."
};

function mensagemDeErro(erro) {
    return erros[erro.code] || "Algo deu errado. Tente novamente.";
}

// Desliga os botões enquanto espera a resposta
function ocupado(sim) {
    document.querySelectorAll("button").forEach(b => (b.disabled = sim));
}

// ---------------------------------------------------------------
// Abas Entrar / Criar conta
// ---------------------------------------------------------------
function trocarAba(aba) {
    const entrar = aba === "entrar";
    formEntrar.hidden = !entrar;
    formCriar.hidden = entrar;
    abaEntrar.classList.toggle("ativa", entrar);
    abaCriar.classList.toggle("ativa", !entrar);
    abaEntrar.setAttribute("aria-selected", entrar);
    abaCriar.setAttribute("aria-selected", !entrar);
    limparAviso();
}

abaEntrar.addEventListener("click", () => trocarAba("entrar"));
abaCriar.addEventListener("click", () => trocarAba("criar"));

// Mostrar / ocultar senha
document.querySelectorAll(".ver-senha").forEach(botao => {
    botao.addEventListener("click", () => {
        const campo = document.getElementById(botao.dataset.alvo);
        const mostrar = campo.type === "password";
        campo.type = mostrar ? "text" : "password";
        botao.textContent = mostrar ? "Ocultar" : "Mostrar";
    });
});

// ---------------------------------------------------------------
// Entrar com e-mail e senha
// ---------------------------------------------------------------
formEntrar.addEventListener("submit", async evento => {
    evento.preventDefault();
    limparAviso();

    const email = document.querySelector("#entrar-email").value.trim();
    const senha = document.querySelector("#entrar-senha").value;
    if (!email || !senha) return mostrarAviso("Preencha o e-mail e a senha.");

    ocupado(true);
    try {
        await signInWithEmailAndPassword(auth, email, senha);
        window.location.href = PAGINA_INICIAL;
    } catch (erro) {
        mostrarAviso(mensagemDeErro(erro));
        ocupado(false);
    }
});

// ---------------------------------------------------------------
// Criar conta (e enviar o e-mail de confirmação)
// ---------------------------------------------------------------
formCriar.addEventListener("submit", async evento => {
    evento.preventDefault();
    limparAviso();

    const nome = document.querySelector("#criar-nome").value.trim();
    const email = document.querySelector("#criar-email").value.trim();
    const senha = document.querySelector("#criar-senha").value;
    const confirmar = document.querySelector("#criar-confirmar").value;

    if (!nome || !email || !senha) return mostrarAviso("Preencha todos os campos.");
    if (senha.length < 8) return mostrarAviso("A senha precisa ter pelo menos 8 caracteres.");
    if (senha !== confirmar) return mostrarAviso("As senhas não são iguais.");

    ocupado(true);
    try {
        const credencial = await createUserWithEmailAndPassword(auth, email, senha);
        await updateProfile(credencial.user, { displayName: nome });

        // Se o envio do e-mail falhar, a conta continua criada
        try {
            await sendEmailVerification(credencial.user);
        } catch (erroEmail) {
            console.error("Falha ao enviar e-mail de confirmação:", erroEmail);
        }

        formCriar.hidden = true;
        document.querySelector(".abas").hidden = true;
        document.querySelector(".divisor").hidden = true;
        botaoGoogle.hidden = true;
        document.querySelector("#sucesso-email").textContent = email;
        sucesso.hidden = false;
    } catch (erro) {
        mostrarAviso(mensagemDeErro(erro));
    }
    ocupado(false);
});

// ---------------------------------------------------------------
// Entrar com o Google
// ---------------------------------------------------------------
botaoGoogle.addEventListener("click", async () => {
    limparAviso();
    ocupado(true);
    try {
        await signInWithPopup(auth, googleProvider);
        window.location.href = PAGINA_INICIAL;
    } catch (erro) {
        if (erro.code !== "auth/popup-closed-by-user" && erro.code !== "auth/cancelled-popup-request") {
            mostrarAviso(mensagemDeErro(erro));
        }
        ocupado(false);
    }
});

// ---------------------------------------------------------------
// Esqueci minha senha
// ---------------------------------------------------------------
document.querySelector("#esqueci-senha").addEventListener("click", async () => {
    limparAviso();
    const email = document.querySelector("#entrar-email").value.trim();
    if (!email) return mostrarAviso("Digite seu e-mail no campo acima e clique de novo em \"Esqueci minha senha\".");

    ocupado(true);
    try {
        await sendPasswordResetEmail(auth, email);
    } catch (erro) {
        // Por segurança, não revelamos se o e-mail existe ou não
        if (erro.code === "auth/invalid-email" || erro.code === "auth/network-request-failed") {
            mostrarAviso(mensagemDeErro(erro));
            return ocupado(false);
        }
    }
    mostrarAviso("Se existir uma conta com esse e-mail, enviamos um link para criar uma nova senha.", "ok");
    ocupado(false);
});
