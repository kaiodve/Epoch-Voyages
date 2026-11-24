// ===============================================================
// database.js — dados das viagens + funções usadas pelas páginas
//
// Para adicionar uma viagem, copie um bloco e altere os valores.
// O "id" vira o endereço da página: viagem.html?id=roma
// Não precisa criar nenhum HTML novo.
//
// Imagens: "imagem" é a foto principal. A galeria da página da viagem
// procura automaticamente roma-2.jpg e roma-3.jpg (mesmo nome + -2, -3).
// As que não existirem simplesmente não aparecem.
// ===============================================================
const viagens = [
    {
        id: "roma",
        nome: "Roma histórica",
        continente: "Europa",
        pais: "Itália",
        preco: 4500,
        duracao: 7,
        periodo: "Antiguidade",
        pessoasMin: 2,
        pessoasMax: 12,
        imagem: "imagens/roma.jpg",
        descricao: "Caminhe pelas ruas que governaram o mundo antigo. Em sete dias você percorre os monumentos do Império Romano com guias especializados, entendendo como a cidade cresceu de vilarejo a capital do mundo conhecido.",
        destaques: [
            "Coliseu e Fórum Romano com guia historiador",
            "Panteão, Praça Navona e Museus do Vaticano",
            "Passeio pela Via Ápia Antiga",
            "Jantar com receitas inspiradas na culinária romana"
        ]
    },
    {
        id: "egito",
        nome: "Mistérios do Egito",
        continente: "África",
        pais: "Egito",
        preco: 6200,
        duracao: 10,
        periodo: "Antiguidade",
        pessoasMin: 2,
        pessoasMax: 15,
        imagem: "imagens/egito.jpg",
        descricao: "Dez dias entre pirâmides, templos e tumbas de faraós. Da planície de Gizé ao Vale dos Reis, a viagem acompanha mais de três mil anos de uma das civilizações mais fascinantes da história.",
        destaques: [
            "Pirâmides de Gizé e a Esfinge",
            "Templos de Karnak e Luxor",
            "Vale dos Reis e Vale das Rainhas",
            "Cruzeiro pelo Rio Nilo"
        ]
    },
    {
        id: "japao",
        nome: "Japão Imperial",
        continente: "Ásia",
        pais: "Japão",
        preco: 8000,
        duracao: 12,
        periodo: "Moderna",
        pessoasMin: 2,
        pessoasMax: 10,
        imagem: "imagens/japao.jpg",
        descricao: "Doze dias pelo Japão dos xóguns e dos imperadores. Templos, castelos e jardins revelam como tradição e modernidade convivem em um dos países mais ricos em história do planeta.",
        destaques: [
            "Quioto: templos, santuários e o bairro de Gion",
            "Castelo de Himeji, patrimônio mundial",
            "Cerimônia do chá com mestre tradicional",
            "Tóquio dos períodos Edo e Meiji"
        ]
    },
    {
        id: "grecia",
        nome: "Grécia clássica",
        continente: "Europa",
        pais: "Grécia",
        preco: 5200,
        duracao: 8,
        periodo: "Antiguidade",
        pessoasMin: 2,
        pessoasMax: 14,
        imagem: "imagens/grecia.jpg",
        descricao: "Conheça o berço da democracia, da filosofia e do teatro. A viagem passa por Atenas, Delfos e Olímpia, os lugares onde as ideias que moldaram o Ocidente nasceram.",
        destaques: [
            "Acrópole e o Partenon, em Atenas",
            "Oráculo de Delfos",
            "Sítio arqueológico de Olímpia, berço dos Jogos",
            "Teatro de Epidauro e sua acústica"
        ]
    },
    {
        id: "escocia",
        nome: "Castelos da Escócia",
        continente: "Europa",
        pais: "Escócia",
        preco: 6800,
        duracao: 9,
        periodo: "Idade Média",
        pessoasMin: 2,
        pessoasMax: 10,
        imagem: "imagens/escocia.jpg",
        descricao: "Fortalezas sobre colinas, lagos envoltos em névoa e séculos de clãs e batalhas. Nove dias para viver a Idade Média escocesa entre castelos e paisagens das Terras Altas.",
        destaques: [
            "Castelo de Edimburgo e a Royal Mile",
            "Castelo de Stirling e o campo de Bannockburn",
            "Castelo de Eilean Donan, no lago",
            "Estrada panorâmica pelas Terras Altas"
        ]
    },
    {
        id: "santiago",
        nome: "Caminho de Santiago",
        continente: "Europa",
        pais: "Espanha",
        preco: 3900,
        duracao: 10,
        periodo: "Idade Média",
        pessoasMin: 1,
        pessoasMax: 8,
        imagem: "imagens/santiago.jpg",
        descricao: "Siga os passos dos peregrinos medievais em trechos selecionados da rota mais famosa da Europa. Um roteiro ao ar livre, em ritmo humano, que vale tanto pela história quanto pela travessia.",
        destaques: [
            "Trechos selecionados do Caminho Francês",
            "Hospedagem em pousadas e albergues históricos",
            "Transporte de bagagem entre as etapas",
            "Chegada à Catedral de Santiago de Compostela"
        ]
    },
    {
        id: "renascimento",
        nome: "Renascimento italiano",
        continente: "Europa",
        pais: "Itália",
        preco: 5900,
        duracao: 8,
        periodo: "Renascimento",
        pessoasMin: 2,
        pessoasMax: 12,
        imagem: "imagens/renascimento.jpg",
        descricao: "De Florença a Veneza, descubra a cidade-estado dos Médici e dos grandes mestres da arte. Oito dias para ver de perto a revolução cultural que mudou a forma de enxergar o mundo.",
        destaques: [
            "Galeria Uffizi e a Catedral de Florença",
            "Ateliês e oficinas de arte renascentista",
            "Veneza: Palácio Ducal e Basílica de São Marcos",
            "Passeio de gôndola pelos canais"
        ]
    },
    {
        id: "petra",
        nome: "Petra e o reino nabateu",
        continente: "Ásia",
        pais: "Jordânia",
        preco: 6900,
        duracao: 8,
        periodo: "Antiguidade",
        pessoasMin: 2,
        pessoasMax: 12,
        imagem: "imagens/petra.jpg",
        descricao: "A cidade esculpida na rocha rosada, capital de um reino de comerciantes do deserto. A viagem combina Petra com o vale de Wadi Rum e as ruínas romanas de Jerash.",
        destaques: [
            "Petra: o Siq, o Tesouro e o Mosteiro",
            "Noite sob as estrelas em Wadi Rum",
            "Ruínas romanas de Jerash",
            "Banho de flutuação no Mar Morto"
        ]
    },
    {
        id: "angkor",
        nome: "Angkor, o império Khmer",
        continente: "Ásia",
        pais: "Camboja",
        preco: 7200,
        duracao: 10,
        periodo: "Idade Média",
        pessoasMin: 2,
        pessoasMax: 10,
        imagem: "imagens/angkor.jpg",
        descricao: "Templos gigantes engolidos pela floresta, no coração de um dos maiores impérios do sudeste asiático. Dez dias entre Angkor Wat, Bayon e Ta Prohm, com tempo para conhecer a cultura khmer de hoje.",
        destaques: [
            "Nascer do sol em Angkor Wat",
            "Os rostos de pedra do templo Bayon",
            "Ta Prohm e suas raízes gigantes",
            "Siem Reap e a culinária khmer"
        ]
    },
    {
        id: "china",
        nome: "China imperial",
        continente: "Ásia",
        pais: "China",
        preco: 9300,
        duracao: 14,
        periodo: "Moderna",
        pessoasMin: 2,
        pessoasMax: 8,
        imagem: "imagens/china.jpg",
        descricao: "Quatorze dias pelos palácios, muralhas e capitais de dinastias milenares. Um roteiro completo para entender o poder dos imperadores e a longa história da China.",
        destaques: [
            "Cidade Proibida e a Praça da Paz Celestial",
            "Grande Muralha da China",
            "Exército de Terracota, em Xi'an",
            "Palácio de Verão e os jardins imperiais"
        ]
    },
    {
        id: "marrocos",
        nome: "Marrocos dos sultões",
        continente: "África",
        pais: "Marrocos",
        preco: 5600,
        duracao: 8,
        periodo: "Idade Média",
        pessoasMin: 2,
        pessoasMax: 12,
        imagem: "imagens/marrocos.jpg",
        descricao: "Cidades imperiais, medinas labirínticas e fortalezas de barro no deserto. Oito dias para conhecer os reinos e dinastias que fizeram do Marrocos um cruzamento entre África, Europa e mundo árabe.",
        destaques: [
            "Medina de Fez, a mais antiga do país",
            "Marrakech: palácios, jardins e a praça Jemaa el-Fna",
            "Kasbah de Aït Benhaddou",
            "Meknès e as ruínas romanas de Volubilis"
        ]
    },
    {
        id: "machupicchu",
        nome: "Machu Picchu e o império Inca",
        continente: "América do Sul",
        pais: "Peru",
        preco: 5400,
        duracao: 9,
        periodo: "Pré-colombiana",
        pessoasMin: 2,
        pessoasMax: 12,
        imagem: "imagens/machupicchu.jpg",
        descricao: "Da capital inca, Cusco, à cidade perdida entre as nuvens. Nove dias pelo Vale Sagrado e por Machu Picchu, com aclimatação gradual à altitude.",
        destaques: [
            "Cusco e a fortaleza de Sacsayhuamán",
            "Vale Sagrado: Ollantaytambo e Pisac",
            "Visita guiada a Machu Picchu",
            "Viagem de trem panorâmico pelos Andes"
        ]
    },
    {
        id: "brasil-colonial",
        nome: "Brasil colonial",
        continente: "América do Sul",
        pais: "Brasil",
        preco: 2800,
        duracao: 5,
        periodo: "Moderna",
        pessoasMin: 1,
        pessoasMax: 20,
        imagem: "imagens/brasil-colonial.jpg",
        descricao: "Cinco dias pelas cidades do ciclo do ouro em Minas Gerais. Igrejas barrocas, casarões e ladeiras de pedra contam a história do Brasil colonial sem sair do país.",
        destaques: [
            "Centro histórico de Ouro Preto",
            "Igrejas barrocas e obras de Aleijadinho",
            "Mariana e Tiradentes",
            "Mina de ouro histórica com visita guiada"
        ]
    },
    {
        id: "maias",
        nome: "Maias do México",
        continente: "América do Norte",
        pais: "México",
        preco: 4800,
        duracao: 7,
        periodo: "Pré-colombiana",
        pessoasMin: 2,
        pessoasMax: 16,
        imagem: "imagens/maias.jpg",
        descricao: "Pirâmides, observatórios e cidades de uma civilização que dominava a astronomia e a escrita. Sete dias pela Península de Yucatán, com direito a cenotes para refrescar entre as visitas.",
        destaques: [
            "Chichén Itzá e a pirâmide de Kukulcán",
            "Tulum, a cidade maia à beira do mar",
            "Uxmal e a Rota Puuc",
            "Mergulho em um cenote sagrado"
        ]
    }
];

// ---------------------------------------------------------------
// Funções usadas por mais de uma página
// ---------------------------------------------------------------
const formatarPreco = valor => "R$ " + Number(valor).toLocaleString("pt-BR");

// Endereço da página de uma viagem (a mesma página para todas)
const linkDaViagem = viagem => "viagem.html?id=" + encodeURIComponent(viagem.id);

// Imagem usada quando o arquivo ainda não existe na pasta imagens/
const imagemPadrao = "data:image/svg+xml;utf8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">' +
    '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="#151c30"/><stop offset="1" stop-color="#0a1020"/>' +
    '</linearGradient></defs>' +
    '<rect width="400" height="300" fill="url(#g)"/>' +
    '<circle cx="200" cy="150" r="54" fill="none" stroke="#c48e3f" stroke-width="4"/>' +
    '<circle cx="200" cy="150" r="30" fill="#c48e3f" opacity="0.85"/>' +
    '</svg>'
);

// Troca por imagem padrão as imagens que não carregarem
function ativarImagemPadrao(raiz) {
    raiz.querySelectorAll("img").forEach(img => {
        const usarPadrao = () => { img.src = imagemPadrao; };
        img.addEventListener("error", usarPadrao, { once: true });
        if (img.complete && img.naturalWidth === 0) usarPadrao();
    });
}

// Cartão de uma viagem (usado na lista e em "Você também pode gostar")
function cartaoViagem(viagem) {
    return `
        <a href="${linkDaViagem(viagem)}" class="subitem-grid4">
            <img src="${viagem.imagem}" alt="${viagem.nome}" loading="lazy">
            <h3>${viagem.nome}</h3>
            <p>${viagem.pais} · ${viagem.duracao} dias</p>
            <p>${viagem.periodo} · ${viagem.pessoasMin} a ${viagem.pessoasMax} pessoas</p>
            <p>${formatarPreco(viagem.preco)}</p>
        </a>`;
}
