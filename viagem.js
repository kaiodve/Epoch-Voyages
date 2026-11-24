// ===============================================================
// viagem.js — página única que serve para todas as viagens.
// Lê o ?id= da URL (ex.: viagem.html?id=roma), procura a viagem
// no database.js e monta a página.
// (depende do database.js, que precisa ser carregado antes)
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
    document.title = "Viagem não encontrada | Epoch Voyages";
    raiz.innerHTML = `
        <div class="sem-resultados">
            <h2>Viagem não encontrada</h2>
            <p>Não encontramos essa viagem. Veja o catálogo completo para escolher outra.</p>
            <p><a class="botao-principal" href="index.html">Ver todas as viagens</a></p>
        </div>`;
}

// ---------------------------------------------------------------
function mostrarViagem(v) {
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
            <a href="index.html">&larr; Todas as viagens</a>
        </nav>

        <section class="viagem-topo">
            <div class="galeria">
                <img class="galeria-principal" id="foto-principal"
                     src="${fotos[0]}" alt="${v.nome}">
                <div class="galeria-miniaturas" id="miniaturas">
                    ${fotos.map((foto, i) => `
                        <button type="button" class="miniatura${i === 0 ? " ativa" : ""}"
                                data-foto="${foto}" aria-label="Ver foto ${i + 1}">
                            <img src="${foto}" alt="">
                        </button>`).join("")}
                </div>
            </div>

            <aside class="viagem-resumo">
                <span class="selo">${v.periodo}</span>
                <h1>${v.nome}</h1>
                <p class="viagem-local">${v.pais} · ${v.continente}</p>

                <dl class="fatos">
                    <div><dt>Duração</dt><dd>${v.duracao} dias</dd></div>
                    <div><dt>Grupo</dt><dd>${v.pessoasMin} a ${v.pessoasMax} pessoas</dd></div>
                </dl>

                <p class="viagem-preco">${formatarPreco(v.preco)} <small>por pessoa</small></p>
                <button type="button" class="botao-principal">Quero reservar</button>
            </aside>
        </section>

        <section class="viagem-texto">
            <h2>Sobre a viagem</h2>
            <p>${v.descricao}</p>

            <h2>Destaques do roteiro</h2>
            <ul class="lista-destaques">
                ${v.destaques.map(item => `<li>${item}</li>`).join("")}
            </ul>
        </section>

        ${parecidas.length ? `
        <section class="viagem-parecidas">
            <h2>Você também pode gostar</h2>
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
