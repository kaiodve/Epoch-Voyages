// ===============================================================
// viagem.js — página única que serve para todas as viagens.
// Lê o ?id= da URL (ex.: viagem.html?id=roma), procura a viagem
// no database.js e monta a página (no idioma escolhido).
// (depende do i18n.js e do database.js, carregados antes)
// ===============================================================
const raiz = document.querySelector("#viagem");
const id = new URLSearchParams(window.location.search).get("id");
const viagem = viagens.find(v => v.id === id);

if (!viagem) {
    mostrarNaoEncontrada();
} else {
    mostrarViagem(viagem);
}

// ---------------------------------------------------------------
function mostrarNaoEncontrada() {
    document.title = t("viagem.nao.aba");
    raiz.innerHTML = `
        <div class="sem-resultados">
            <h2>${t("viagem.nao.titulo")}</h2>
            <p>${t("viagem.nao.texto")}</p>
            <p><a class="botao-principal" href="index.html">${t("viagem.nao.botao")}</a></p>
        </div>`;
}

// ---------------------------------------------------------------
function mostrarViagem(original) {
    const v = traduzir(original);          // textos no idioma atual
    document.title = v.nome + " | Epoch Voyages";

    // Galeria: foto principal + roma-2.jpg, roma-3.jpg ...
    // (ou a lista "galeria" da viagem, se você criar uma no database.js)
    const extensao = (v.imagem.match(/\.[^.]+$/) || [".jpg"])[0];
    const base = v.imagem.replace(/\.[^.]+$/, "");
    const fotos = v.galeria || [v.imagem, `${base}-2${extensao}`, `${base}-3${extensao}`];

    // Sugestões: mesmo continente ou mesmo período, sem repetir a atual
    const parecidas = viagens
        .filter(o => o.id !== v.id && (o.continente === v.continente || o.periodo === v.periodo))
        .slice(0, 3);

    raiz.innerHTML = `
        <nav class="migalhas">
            <a href="index.html">${t("viagem.voltar")}</a>
        </nav>

        <section class="viagem-topo">
            <div class="galeria">
                <img class="galeria-principal" id="foto-principal"
                     src="${fotos[0]}" alt="${v.nome}">
                <div class="galeria-miniaturas" id="miniaturas">
                    ${fotos.map((foto, i) => `
                        <button type="button" class="miniatura${i === 0 ? " ativa" : ""}"
                                data-foto="${foto}" aria-label="${t("viagem.foto", { n: i + 1 })}">
                            <img src="${foto}" alt="">
                        </button>`).join("")}
                </div>
            </div>

            <aside class="viagem-resumo">
                <span class="selo">${rotulo("periodo", v.periodo)}</span>
                <h1>${v.nome}</h1>
                <p class="viagem-local">${v.pais} · ${rotulo("continente", v.continente)}</p>

                <dl class="fatos">
                    <div><dt>${t("viagem.duracao")}</dt><dd>${t("card.dias", { n: v.duracao })}</dd></div>
                    <div><dt>${t("viagem.grupo")}</dt><dd>${t("card.pessoas", { min: v.pessoasMin, max: v.pessoasMax })}</dd></div>
                </dl>

                <p class="viagem-preco">${formatarPreco(v.preco)} <small>${t("viagem.por.pessoa")}</small></p>
                <button type="button" class="botao-principal">${t("viagem.reservar")}</button>
            </aside>
        </section>

        <section class="viagem-texto">
            <h2>${t("viagem.sobre")}</h2>
            <p>${v.descricao}</p>

            <h2>${t("viagem.destaques")}</h2>
            <ul class="lista-destaques">
                ${v.destaques.map(item => `<li>${item}</li>`).join("")}
            </ul>
        </section>

        ${parecidas.length ? `
        <section class="viagem-parecidas">
            <h2>${t("viagem.parecidas")}</h2>
            <div class="subgrid-container4" id="parecidas">
                ${parecidas.map(cartaoViagem).join("")}
            </div>
        </section>` : ""}
    `;

    prepararGaleria();
    ativarImagemPadrao(document.querySelector("#parecidas") || document.createElement("div"));
}

// ---------------------------------------------------------------
function prepararGaleria() {
    const principal = document.querySelector("#foto-principal");
    const faixa = document.querySelector("#miniaturas");
    const botoes = () => [...faixa.querySelectorAll(".miniatura")];

    // foto principal sem arquivo: usa a imagem padrão
    principal.addEventListener("error", () => { principal.src = imagemPadrao; }, { once: true });

    // miniatura sem arquivo: some da galeria (menos a primeira)
    botoes().forEach((botao, i) => {
        botao.querySelector("img").addEventListener("error", () => {
            if (i === 0) {
                botao.querySelector("img").src = imagemPadrao;
            } else {
                botao.remove();
            }
            // com uma foto só, a faixa de miniaturas não precisa aparecer
            faixa.hidden = botoes().length <= 1;
        }, { once: true });
    });

    // clicar na miniatura troca a foto principal
    faixa.addEventListener("click", evento => {
        const botao = evento.target.closest(".miniatura");
        if (!botao) return;
        botoes().forEach(b => b.classList.remove("ativa"));
        botao.classList.add("ativa");
        principal.src = botao.dataset.foto;
    });
}
