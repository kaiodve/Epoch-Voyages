// ===============================================================
// layout.js — cabeçalho e rodapé compartilhados por todas as páginas.
// Para mudar um link, o texto do rodapé ou o e-mail de contato,
// edite só este arquivo: todas as páginas se atualizam.
//
// Cada página precisa ter:
//   <header class="item-grid cabecalho" id="site-cabecalho"></header>
//   <footer class="item-grid rodape" id="site-rodape"></footer>
// e, no <body>, data-pagina="destinos" (ou "login", etc.) para
// destacar o item certo do menu.
// ===============================================================
(function () {
    const EMAIL_CONTATO = "contato@epochvoyages.com";   // troque pelo e-mail real

    // Páginas do site. As três últimas ainda precisam ser criadas.
    const paginas = {
        destinos:  { nome: "Destinos extraordinários", menu: "Destinos",
                     href: "index.html#catalogo",
                     resumo: "Descubra lugares onde a história permanece viva." },
        sobre:     { nome: "Nossa essência", menu: "Nossa essência",
                     href: "sobre.html",
                     resumo: "Conheça a história e os valores da Epoch Voyages." },
        carreiras: { nome: "Faça parte da jornada", menu: "Carreiras",
                     href: "carreiras.html",
                     resumo: "Construa sua carreira conosco." },
        relatos:   { nome: "Relatos de viagem", menu: "Relatos",
                     href: "relatos.html",
                     resumo: "Conheça as histórias de nossos viajantes." }
    };

    const atual = document.body.dataset.pagina || "";

    // ---------------------------------------------------------------
    // Cabeçalho
    // ---------------------------------------------------------------
    const cabecalho = document.querySelector("#site-cabecalho");
    if (cabecalho) {
        const links = Object.entries(paginas).map(([chave, p]) =>
            `<a href="${p.href}"${chave === atual ? ' class="ativo" aria-current="page"' : ""}>${p.menu}</a>`
        ).join("");

        cabecalho.innerHTML = `
            <div class="cab-interno">
                <a class="marca" href="index.html">
                    <img src="simbolo_logo.png" alt="">
                    <span>Epoch Voyages</span>
                </a>

                <nav class="menu" id="menu-principal" aria-label="Principal">
                    ${links}
                    <a href="#contato">Contato</a>
                </nav>

                <div class="perfil" id="area-perfil">
                    <a href="login.html">Entrar <i class="far fa-user-circle fa-lg"></i></a>
                </div>

                <button type="button" class="menu-toggle" id="menu-toggle"
                        aria-label="Abrir menu" aria-expanded="false" aria-controls="menu-principal">
                    <span></span><span></span><span></span>
                </button>
            </div>`;

        const botao = cabecalho.querySelector("#menu-toggle");
        const alternar = aberto => {
            cabecalho.classList.toggle("menu-aberto", aberto);
            botao.setAttribute("aria-expanded", aberto);
            botao.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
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
        const explore = Object.values(paginas).map(p => `
            <li>
                <a href="${p.href}">${p.nome}</a>
                <span>${p.resumo}</span>
            </li>`).join("");

        rodape.innerHTML = `
            <div class="rodape-grade">
                <div class="rodape-marca">
                    <a class="marca" href="index.html">
                        <img src="simbolo_logo.png" alt="">
                        <span>Epoch Voyages</span>
                    </a>
                    <p class="rodape-frase">Journey through time</p>
                    <p>Viagens históricas para quem quer conhecer a história no lugar onde ela aconteceu.</p>
                </div>

                <div>
                    <h4>Explore</h4>
                    <ul class="rodape-lista">${explore}</ul>
                </div>

                <div id="contato">
                    <h4>Atendimento</h4>
                    <ul class="rodape-lista">
                        <li>
                            <a href="mailto:${EMAIL_CONTATO}">${EMAIL_CONTATO}</a>
                            <span>Tire dúvidas e peça um roteiro personalizado.</span>
                        </li>
                        <li>
                            <a href="login.html">Entrar ou criar conta</a>
                            <span>Acompanhe e reserve suas viagens.</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div class="rodape-base">
                <p>&copy; ${new Date().getFullYear()} Epoch Voyages. Todos os direitos reservados.</p>
            </div>`;
    }

    // ---------------------------------------------------------------
    // Links de e-mail: <a data-mailto="Assunto"> usa o EMAIL_CONTATO
    // ---------------------------------------------------------------
    document.querySelectorAll("[data-mailto]").forEach(link => {
        link.href = "mailto:" + EMAIL_CONTATO + "?subject=" + encodeURIComponent(link.dataset.mailto);
    });
})();
