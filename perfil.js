// ===============================================================
// perfil.js — mostra no cabeçalho se a pessoa está logada.
// Usado em index.html e viagem.html.
// ===============================================================
import { auth } from "./firebase-config.js";
import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const area = document.querySelector("#area-perfil");

function icone() {
    const i = document.createElement("i");
    i.className = "far fa-user-circle fa-lg";
    return i;
}

onAuthStateChanged(auth, usuario => {
    area.replaceChildren();

    if (!usuario) {
        const entrar = document.createElement("a");
        entrar.href = "login.html";
        entrar.append(t("perfil.entrar") + " ", icone());
        area.append(entrar);
        return;
    }

    // textContent evita que um nome malicioso vire código na página
    const nome = (usuario.displayName || usuario.email.split("@")[0]).split(" ")[0];
    const saudacao = document.createElement("span");
    saudacao.className = "saudacao";
    saudacao.textContent = t("perfil.ola", { nome });

    const sair = document.createElement("a");
    sair.href = "#";
    sair.textContent = t("perfil.sair");
    sair.addEventListener("click", async evento => {
        evento.preventDefault();
        await signOut(auth);
    });

    area.append(icone(), saudacao, sair);
});
