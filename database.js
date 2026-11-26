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
const formatarPreco = valor =>
    "R$ " + Number(valor).toLocaleString(idioma === "en" ? "en-US" : "pt-BR");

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

// Devolve a viagem com nome, país, descrição e destaques no idioma atual.
// (os textos em inglês ficam em traducoesViagens, no fim deste arquivo)
function traduzir(viagem) {
    const extra = traducoesViagens[idioma] && traducoesViagens[idioma][viagem.id];
    return Object.assign({}, viagem, extra || {});
}

// Cartão de uma viagem (usado na lista e em "Você também pode gostar")
function cartaoViagem(viagem) {
    const v = traduzir(viagem);
    return `
        <a href="${linkDaViagem(viagem)}" class="subitem-grid4">
            <img src="${v.imagem}" alt="${v.nome}" loading="lazy">
            <h3>${v.nome}</h3>
            <p>${v.pais} · ${t("card.dias", { n: v.duracao })}</p>
            <p>${rotulo("periodo", v.periodo)} · ${t("card.pessoas", { min: v.pessoasMin, max: v.pessoasMax })}</p>
            <p>${formatarPreco(v.preco)}</p>
        </a>`;
}

// ---------------------------------------------------------------
// Textos das viagens em inglês.
// Ao adicionar uma viagem, copie um bloco e traduza. Se faltar a
// tradução, o site mostra o texto em português.
// ---------------------------------------------------------------
const traducoesViagens = {
    en: {
        "roma": {
            nome: "Historic Rome",
            pais: "Italy",
            descricao: "Walk the streets that once ruled the ancient world. Over seven days you will explore the monuments of the Roman Empire with specialist guides, understanding how a small village grew into the capital of the known world.",
            destaques: [
                "Colosseum and Roman Forum with a historian guide",
                "Pantheon, Piazza Navona and the Vatican Museums",
                "A walk along the ancient Appian Way",
                "Dinner with recipes inspired by Roman cuisine"
            ]
        },
        "egito": {
            nome: "Mysteries of Egypt",
            pais: "Egypt",
            descricao: "Ten days among pyramids, temples and the tombs of the pharaohs. From the Giza plateau to the Valley of the Kings, the trip follows more than three thousand years of one of history's most fascinating civilizations.",
            destaques: [
                "Pyramids of Giza and the Sphinx",
                "Karnak and Luxor temples",
                "Valley of the Kings and Valley of the Queens",
                "Cruise on the Nile"
            ]
        },
        "japao": {
            nome: "Imperial Japan",
            pais: "Japan",
            descricao: "Twelve days through the Japan of shoguns and emperors. Temples, castles and gardens reveal how tradition and modernity coexist in one of the world's richest countries in history.",
            destaques: [
                "Kyoto: temples, shrines and the Gion district",
                "Himeji Castle, a World Heritage Site",
                "Tea ceremony with a traditional master",
                "Tokyo of the Edo and Meiji periods"
            ]
        },
        "grecia": {
            nome: "Classical Greece",
            pais: "Greece",
            descricao: "Discover the cradle of democracy, philosophy and theater. The trip visits Athens, Delphi and Olympia, the places where the ideas that shaped the West were born.",
            destaques: [
                "Acropolis and the Parthenon, in Athens",
                "Oracle of Delphi",
                "Archaeological site of Olympia, birthplace of the Games",
                "Theatre of Epidaurus and its acoustics"
            ]
        },
        "escocia": {
            nome: "Castles of Scotland",
            pais: "Scotland",
            descricao: "Fortresses on hilltops, mist-covered lochs and centuries of clans and battles. Nine days to experience medieval Scotland among castles and Highland landscapes.",
            destaques: [
                "Edinburgh Castle and the Royal Mile",
                "Stirling Castle and the Bannockburn battlefield",
                "Eilean Donan Castle, on the loch",
                "Scenic drive through the Highlands"
            ]
        },
        "santiago": {
            nome: "Camino de Santiago",
            pais: "Spain",
            descricao: "Follow in the footsteps of medieval pilgrims on selected stretches of Europe's most famous route. An outdoor itinerary at a human pace, worth as much for its history as for the journey itself.",
            destaques: [
                "Selected stretches of the French Way",
                "Stays in historic inns and hostels",
                "Luggage transfer between stages",
                "Arrival at the Cathedral of Santiago de Compostela"
            ]
        },
        "renascimento": {
            nome: "Italian Renaissance",
            pais: "Italy",
            descricao: "From Florence to Venice, discover the city-state of the Medici and the great masters of art. Eight days to see up close the cultural revolution that changed the way we see the world.",
            destaques: [
                "Uffizi Gallery and the Florence Cathedral",
                "Workshops and studios of Renaissance art",
                "Venice: Doge's Palace and St Mark's Basilica",
                "Gondola ride along the canals"
            ]
        },
        "petra": {
            nome: "Petra and the Nabataean Kingdom",
            pais: "Jordan",
            descricao: "The city carved into rose-colored rock, capital of a kingdom of desert traders. The trip combines Petra with the Wadi Rum valley and the Roman ruins of Jerash.",
            destaques: [
                "Petra: the Siq, the Treasury and the Monastery",
                "A night under the stars in Wadi Rum",
                "Roman ruins of Jerash",
                "Floating in the Dead Sea"
            ]
        },
        "angkor": {
            nome: "Angkor, the Khmer Empire",
            pais: "Cambodia",
            descricao: "Giant temples swallowed by the jungle, at the heart of one of Southeast Asia's greatest empires. Ten days among Angkor Wat, Bayon and Ta Prohm, with time to meet today's Khmer culture.",
            destaques: [
                "Sunrise at Angkor Wat",
                "The stone faces of Bayon temple",
                "Ta Prohm and its giant roots",
                "Siem Reap and Khmer cuisine"
            ]
        },
        "china": {
            nome: "Imperial China",
            pais: "China",
            descricao: "Fourteen days through the palaces, walls and capitals of ancient dynasties. A complete itinerary to understand the power of the emperors and the long history of China.",
            destaques: [
                "Forbidden City and Tiananmen Square",
                "The Great Wall of China",
                "Terracotta Army, in Xi'an",
                "Summer Palace and the imperial gardens"
            ]
        },
        "marrocos": {
            nome: "Morocco of the Sultans",
            pais: "Morocco",
            descricao: "Imperial cities, labyrinthine medinas and mud-brick fortresses in the desert. Eight days to explore the kingdoms and dynasties that made Morocco a crossroads between Africa, Europe and the Arab world.",
            destaques: [
                "Fez medina, the oldest in the country",
                "Marrakech: palaces, gardens and Jemaa el-Fnaa square",
                "Aït Benhaddou kasbah",
                "Meknes and the Roman ruins of Volubilis"
            ]
        },
        "machupicchu": {
            nome: "Machu Picchu and the Inca Empire",
            pais: "Peru",
            descricao: "From the Inca capital, Cusco, to the lost city among the clouds. Nine days through the Sacred Valley and Machu Picchu, with gradual acclimatization to the altitude.",
            destaques: [
                "Cusco and the Sacsayhuamán fortress",
                "Sacred Valley: Ollantaytambo and Pisac",
                "Guided visit to Machu Picchu",
                "Scenic train ride through the Andes"
            ]
        },
        "brasil-colonial": {
            nome: "Colonial Brazil",
            pais: "Brazil",
            descricao: "Five days through the gold-cycle towns of Minas Gerais. Baroque churches, mansions and cobblestone slopes tell the story of colonial Brazil without leaving the country.",
            destaques: [
                "Historic center of Ouro Preto",
                "Baroque churches and works by Aleijadinho",
                "Mariana and Tiradentes",
                "Historic gold mine with a guided visit"
            ]
        },
        "maias": {
            nome: "Mayans of Mexico",
            pais: "Mexico",
            descricao: "Pyramids, observatories and cities of a civilization that mastered astronomy and writing. Seven days across the Yucatán Peninsula, with cenotes to cool off between visits.",
            destaques: [
                "Chichén Itzá and the Pyramid of Kukulcán",
                "Tulum, the Mayan city by the sea",
                "Uxmal and the Puuc Route",
                "A dive in a sacred cenote"
            ]
        }
    }
};
