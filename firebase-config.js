// ===============================================================
// firebase-config.js — conexão com o Firebase (login do site)
//
// COMO PREENCHER:
// 1. Acesse https://console.firebase.google.com e crie um projeto.
// 2. Em "Adicionar app", escolha Web (</>) e copie o firebaseConfig.
// 3. Cole os valores abaixo, no lugar de "COLE_AQUI".
// 4. Em Authentication > Sign-in method, ative "Google" e "E-mail/senha".
//
// Essas chaves NÃO são segredo: elas só identificam o seu projeto.
// A proteção vem dos "domínios autorizados" do Firebase.
// ===============================================================
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
    apiKey: "COLE_AQUI",
    authDomain: "COLE_AQUI.firebaseapp.com",
    projectId: "COLE_AQUI",
    appId: "COLE_AQUI"
};

export const configurado = !firebaseConfig.apiKey.startsWith("COLE");

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
auth.languageCode = localStorage.getItem("idioma") === "en" ? "en" : "pt-BR";   // idioma dos e-mails do Firebase
export const googleProvider = new GoogleAuthProvider();
