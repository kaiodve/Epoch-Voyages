// ===============================================================
// relatos.js — lista de relatos da página relatos.html
// (depende do i18n.js e do database.js, carregados antes)
//
// ATENÇÃO: os relatos abaixo são EXEMPLOS escritos para montar o
// layout. Troque por relatos reais (com autorização de quem viajou)
// antes de publicar o site.
//
// "viagem" é o id de uma viagem do database.js e gera o link
// "Ver a viagem" automaticamente. "texto" é o relato em português
// e "textoEn" é o mesmo relato em inglês.
// ===============================================================
const relatos = [
    {
        nome: "Marina S.",
        viagem: "roma",
        texto: "Entrar no Fórum Romano com um guia que explicava cada pedra mudou completamente a forma como eu enxergo a cidade.",
        textoEn: "Walking into the Roman Forum with a guide who explained every stone completely changed the way I see the city."
    },
    {
        nome: "Carlos e Helena",
        viagem: "egito",
        texto: "O cruzeiro pelo Nilo e o amanhecer no Vale dos Reis foram o ponto alto da nossa vida a dois. Tudo muito bem organizado.",
        textoEn: "The Nile cruise and sunrise in the Valley of the Kings were the highlight of our life together. Everything was very well organized."
    },
    {
        nome: "Rafael T.",
        viagem: "japao",
        texto: "A cerimônia do chá em Quioto foi um momento de calma que eu não esperava. Voltei querendo aprender mais sobre a história do país.",
        textoEn: "The tea ceremony in Kyoto was a moment of calm I didn't expect. I came back wanting to learn more about the country's history."
    },
    {
        nome: "Beatriz L.",
        viagem: "machupicchu",
        texto: "A aclimatação gradual fez toda a diferença. Chegar a Machu Picchu descansada e curiosa foi emocionante.",
        textoEn: "The gradual acclimatization made all the difference. Arriving at Machu Picchu rested and curious was thrilling."
    },
    {
        nome: "André M.",
        viagem: "santiago",
        texto: "Fui sozinho e me senti acolhido o tempo todo. Caminhar pelas mesmas rotas dos peregrinos medievais é uma experiência única.",
        textoEn: "I went alone and felt welcome the whole time. Walking the same routes as the medieval pilgrims is a unique experience."
    },
    {
        nome: "Família Rocha",
        viagem: "brasil-colonial",
        texto: "As crianças adoraram a mina de ouro e as igrejas barrocas. Foi uma aula de história que ninguém quis que acabasse.",
        textoEn: "The kids loved the gold mine and the baroque churches. It was a history lesson that nobody wanted to end."
    }
];

const listaRelatos = document.querySelector("#lista-relatos");

const iniciais = nome => nome
    .split(" ")
    .filter(parte => parte.length > 2 && /^[A-ZÀ-Ú]/.test(parte))
    .slice(0, 2)
    .map(parte => parte[0])
    .join("") || nome[0];

listaRelatos.innerHTML = relatos.map(relato => {
    const viagem = viagens.find(v => v.id === relato.viagem);
    const destino = viagem
        ? `<a href="${linkDaViagem(viagem)}">${t("relatos.ver", { nome: traduzir(viagem).nome })}</a>`
        : "";
    const texto = idioma === "en" && relato.textoEn ? relato.textoEn : relato.texto;

    return `
        <article class="relato">
            <blockquote>${texto}</blockquote>
            <div class="relato-autor">
                <span class="avatar" aria-hidden="true">${iniciais(relato.nome)}</span>
                <div>
                    <strong>${relato.nome}</strong>
                    ${destino}
                </div>
            </div>
        </article>`;
}).join("");
