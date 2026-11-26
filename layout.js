// ===============================================================
// layout.js — cabeçalho e rodapé compartilhados por todas as páginas.
// Para mudar um link ou o e-mail de contato, edite só este arquivo.
// Os textos (em português e inglês) ficam no i18n.js.
//
// Cada página precisa ter:
//   <header class="item-grid cabecalho" id="site-cabecalho"></header>
//   <footer class="item-grid rodape" id="site-rodape"></footer>
// e, no <body>, data-pagina="destinos" (ou "login", etc.) para
// destacar o item certo do menu.
// ===============================================================
(function () {
    const EMAIL_CONTATO = "contato@epochvoyages.com";   // troque pelo e-mail real

    const paginas = {
        destinos:  { href: "index.html#catalogo" },
        sobre:     { href: "sobre.html" },
        carreiras: { href: "carreiras.html" },
        relatos:   { href: "relatos.html" }
    };

    const atual = document.body.dataset.pagina || "";

    // ---------------------------------------------------------------
    // Cabeçalho
    // ---------------------------------------------------------------
    const cabecalho = document.querySelector("#site-cabecalho");
    if (cabecalho) {
        const links = Object.entries(paginas).map(([chave, p]) =>
            `<a href="${p.href}"${chave === atual ? ' class="ativo" aria-current="page"' : ""}>${t("nav." + chave + ".menu")}</a>`
        ).join("");

        const botaoIdioma = (codigo, sigla) => `
            <button type="button" data-idioma="${codigo}" lang="${codigo}"
                    class="${idioma === codigo ? "ativo" : ""}"
                    aria-pressed="${idioma === codigo}" aria-label="${t("idioma." + codigo)}">${sigla}</button>`;

        cabecalho.innerHTML = `
            <div class="cab-interno">
                <a class="marca" href="index.html">
                    <img src="simbolo_logo.png" alt="">
                    <span>Epoch Voyages</span>
                </a>

                <nav class="menu" id="menu-principal" aria-label="${t("menu.principal")}">
                    ${links}
                    <a href="#contato">${t("menu.contato")}</a>
                </nav>

                <div class="perfil" id="area-perfil">
                    <a href="login.html">${t("perfil.entrar")} <i class="far fa-user-circle fa-lg"></i></a>
                </div>

                <div class="idioma" role="group" aria-label="${t("idioma.rotulo")}">
                    ${botaoIdioma("pt", "PT")}
                    ${botaoIdioma("en", "EN")}
                </div>

                <button type="button" class="menu-toggle" id="menu-toggle"
                        aria-label="${t("menu.abrir")}" aria-expanded="false" aria-controls="menu-principal">
                    <span></span><span></span><span></span>
                </button>
            </div>`;

        // Troca de idioma
        cabecalho.querySelectorAll("[data-idioma]").forEach(botao => {
            botao.addEventListener("click", () => definirIdioma(botao.dataset.idioma));
        });

        // Menu do celular
        const botao = cabecalho.querySelector("#menu-toggle");
        const alternar = aberto => {
            cabecalho.classList.toggle("menu-aberto", aberto);
            botao.setAttribute("aria-expanded", aberto);
            botao.setAttribute("aria-label", aberto ? t("menu.fechar") : t("menu.abrir"));
        };

        botao.addEventListener("click", () => alternar(!cabecalho.classList.contains("menu-aberto")));
        cabecalho.querySelectorAll(".menu a").forEach(a => a.addEventListener("click", () => alternar(false)));
        document.addEventListener("keydown", e => { if (e.key === "Escape") alternar(false); });
    }

    // ---------------------------------------------------------------
    // Rodapé
    // ---------------------------------------------------------------
    const rodape = document.querySelector("#site-rodape");
    if (rodape) {
        const explore = Object.entries(paginas).map(([chave, p]) => `
            <li>
                <a href="${p.href}">${t("nav." + chave + ".nome")}</a>
                <span>${t("nav." + chave + ".resumo")}</span>
            </li>`).join("");

        rodape.innerHTML = `
            <div class="rodape-grade">
                <div class="rodape-marca">
                    <a class="marca" href="index.html">
                        <img src="simbolo_logo.png" alt="">
                        <span>Epoch Voyages</span>
                    </a>
                    <p class="rodape-frase">Journey through time</p>
                    <p>${t("rodape.sobre")}</p>
                </div>

                <div>
                    <h4>${t("rodape.explore")}</h4>
                    <ul class="rodape-lista">${explore}</ul>
                </div>

                <div id="contato">
                    <h4>${t("rodape.atendimento")}</h4>
                    <ul class="rodape-lista">
                        <li>
                            <a href="mailto:${EMAIL_CONTATO}">${EMAIL_CONTATO}</a>
                            <span>${t("rodape.email.desc")}</span>
                        </li>
                        <li>
                            <a href="login.html">${t("rodape.conta")}</a>
                            <span>${t("rodape.conta.desc")}</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div class="rodape-base">
                <p>&copy; ${new Date().getFullYear()} Epoch Voyages. ${t("rodape.direitos")}</p>
            </div>`;
    }

    // ---------------------------------------------------------------
    // Links de e-mail: <a data-mailto-key="mail.vaga1"> usa o EMAIL_CONTATO
    // e o assunto no idioma atual (data-mailto vale como reserva)
    // ---------------------------------------------------------------
    document.querySelectorAll("[data-mailto], [data-mailto-key]").forEach(link => {
        const assunto = link.dataset.mailtoKey ? t(link.dataset.mailtoKey) : link.dataset.mailto;
        link.href = "mailto:" + EMAIL_CONTATO + "?subject=" + encodeURIComponent(assunto);
    });
})();
