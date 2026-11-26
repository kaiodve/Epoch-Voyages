// ===============================================================
// i18n.js — idiomas do site (Português e Inglês)
// Deve ser o PRIMEIRO script de cada página.
//
// Como funciona:
//  - O idioma escolhido fica salvo no navegador (localStorage).
//  - No HTML, o texto em português fica escrito normalmente.
//    Em inglês, os elementos com data-i18n="chave" são trocados
//    pelo texto da chave abaixo. Também existem:
//      data-i18n-html="chave"                  (texto com <strong>, <em>)
//      data-i18n-attr="placeholder:chave"      (atributos)
//  - Nos arquivos .js use t("chave") para pegar o texto no idioma atual.
//
// Para ajustar um texto, edite a linha da chave nos dois idiomas.
// ===============================================================
const dicionario = {
    pt: {
        // ---- Menu e cabeçalho ----
        "menu.contato": "Contato",
        "menu.abrir": "Abrir menu",
        "menu.fechar": "Fechar menu",
        "menu.principal": "Principal",
        "idioma.rotulo": "Idioma",
        "idioma.pt": "Português",
        "idioma.en": "English",
        "perfil.entrar": "Entrar",
        "perfil.ola": "Olá, {nome}",
        "perfil.sair": "Sair",

        // ---- Páginas do site ----
        "nav.destinos.nome": "Destinos extraordinários",
        "nav.destinos.menu": "Destinos",
        "nav.destinos.resumo": "Descubra lugares onde a história permanece viva.",
        "nav.sobre.nome": "Nossa essência",
        "nav.sobre.menu": "Nossa essência",
        "nav.sobre.resumo": "Conheça a história e os valores da Epoch Voyages.",
        "nav.carreiras.nome": "Faça parte da jornada",
        "nav.carreiras.menu": "Carreiras",
        "nav.carreiras.resumo": "Construa sua carreira conosco.",
        "nav.relatos.nome": "Relatos de viagem",
        "nav.relatos.menu": "Relatos",
        "nav.relatos.resumo": "Conheça as histórias de nossos viajantes.",

        // ---- Rodapé ----
        "rodape.sobre": "Viagens históricas para quem quer conhecer a história no lugar onde ela aconteceu.",
        "rodape.explore": "Explore",
        "rodape.atendimento": "Atendimento",
        "rodape.email.desc": "Tire dúvidas e peça um roteiro personalizado.",
        "rodape.conta": "Entrar ou criar conta",
        "rodape.conta.desc": "Acompanhe e reserve suas viagens.",
        "rodape.direitos": "Todos os direitos reservados.",

        // ---- Rótulos dos dados (continentes e períodos) ----
        "continente.Europa": "Europa",
        "continente.África": "África",
        "continente.Ásia": "Ásia",
        "continente.América do Sul": "América do Sul",
        "continente.América do Norte": "América do Norte",
        "periodo.Antiguidade": "Antiguidade",
        "periodo.Idade Média": "Idade Média",
        "periodo.Pré-colombiana": "Pré-colombiana",
        "periodo.Renascimento": "Renascimento",
        "periodo.Moderna": "Moderna",

        // ---- Lista e filtros ----
        "filtro.ate.preco": "até {valor}",
        "filtro.ate.dia": "até {n} dia",
        "filtro.ate.dias": "até {n} dias",
        "contador.um": "1 viagem encontrada",
        "contador.n": "{n} viagens encontradas",
        "sem.resultados": "Nenhuma viagem encontrada com esses filtros. Tente ampliar o preço, a duração ou limpar os filtros.",
        "card.dias": "{n} dias",
        "card.pessoas": "{min} a {max} pessoas",

        // ---- Página da viagem ----
        "viagem.voltar": "← Todas as viagens",
        "viagem.nao.titulo": "Viagem não encontrada",
        "viagem.nao.texto": "Não encontramos essa viagem. Veja o catálogo completo para escolher outra.",
        "viagem.nao.botao": "Ver todas as viagens",
        "viagem.nao.aba": "Viagem não encontrada | Epoch Voyages",
        "viagem.foto": "Ver foto {n}",
        "viagem.duracao": "Duração",
        "viagem.grupo": "Grupo",
        "viagem.por.pessoa": "por pessoa",
        "viagem.reservar": "Quero reservar",
        "viagem.sobre": "Sobre a viagem",
        "viagem.destaques": "Destaques do roteiro",
        "viagem.parecidas": "Você também pode gostar",

        // ---- Relatos ----
        "relatos.ver": "Ver a viagem: {nome}",

        // ---- Assuntos dos e-mails ----
        "mail.vaga1": "Candidatura: Guia historiador(a)",
        "mail.vaga2": "Candidatura: Consultor(a) de viagens",
        "mail.vaga3": "Candidatura: Desenvolvedor(a) web",
        "mail.talentos": "Banco de talentos",
        "mail.relato": "Meu relato de viagem",

        // ---- Login (mensagens do login.js) ----
        "login.mostrar": "Mostrar",
        "login.ocultar": "Ocultar",
        "login.preencha.duas": "Preencha o e-mail e a senha.",
        "login.preencha.todos": "Preencha todos os campos.",
        "login.senha.curta": "A senha precisa ter pelo menos 8 caracteres.",
        "login.senha.diferente": "As senhas não são iguais.",
        "login.reset.vazio": "Digite seu e-mail no campo acima e clique de novo em \"Esqueci minha senha\".",
        "login.reset.ok": "Se existir uma conta com esse e-mail, enviamos um link para criar uma nova senha.",
        "erro.invalid-email": "Esse e-mail não parece válido.",
        "erro.invalid-credential": "E-mail ou senha incorretos.",
        "erro.wrong-password": "E-mail ou senha incorretos.",
        "erro.user-not-found": "E-mail ou senha incorretos.",
        "erro.email-already-in-use": "Já existe uma conta com esse e-mail. Tente entrar.",
        "erro.weak-password": "Escolha uma senha mais forte (mínimo de 8 caracteres).",
        "erro.too-many-requests": "Muitas tentativas. Aguarde alguns minutos e tente de novo.",
        "erro.network-request-failed": "Sem conexão com a internet. Verifique e tente de novo.",
        "erro.user-disabled": "Essa conta foi desativada.",
        "erro.unauthorized-domain": "Este endereço não está autorizado no Firebase. Abra o site por http://localhost (veja as instruções).",
        "erro.generico": "Algo deu errado. Tente novamente."
    },

    en: {
        // ---- Menu e cabeçalho ----
        "menu.contato": "Contact",
        "menu.abrir": "Open menu",
        "menu.fechar": "Close menu",
        "menu.principal": "Main",
        "idioma.rotulo": "Language",
        "idioma.pt": "Português",
        "idioma.en": "English",
        "perfil.entrar": "Sign in",
        "perfil.ola": "Hello, {nome}",
        "perfil.sair": "Sign out",

        // ---- Páginas do site ----
        "nav.destinos.nome": "Extraordinary destinations",
        "nav.destinos.menu": "Destinations",
        "nav.destinos.resumo": "Discover places where history lives on.",
        "nav.sobre.nome": "Our essence",
        "nav.sobre.menu": "Our essence",
        "nav.sobre.resumo": "Learn about the history and values of Epoch Voyages.",
        "nav.carreiras.nome": "Join the journey",
        "nav.carreiras.menu": "Careers",
        "nav.carreiras.resumo": "Build your career with us.",
        "nav.relatos.nome": "Travel stories",
        "nav.relatos.menu": "Stories",
        "nav.relatos.resumo": "Read the stories of our travelers.",

        // ---- Rodapé ----
        "rodape.sobre": "Historical journeys for those who want to experience history where it happened.",
        "rodape.explore": "Explore",
        "rodape.atendimento": "Support",
        "rodape.email.desc": "Ask questions and request a custom itinerary.",
        "rodape.conta": "Sign in or create an account",
        "rodape.conta.desc": "Follow and book your trips.",
        "rodape.direitos": "All rights reserved.",

        // ---- Rótulos dos dados ----
        "continente.Europa": "Europe",
        "continente.África": "Africa",
        "continente.Ásia": "Asia",
        "continente.América do Sul": "South America",
        "continente.América do Norte": "North America",
        "periodo.Antiguidade": "Antiquity",
        "periodo.Idade Média": "Middle Ages",
        "periodo.Pré-colombiana": "Pre-Columbian",
        "periodo.Renascimento": "Renaissance",
        "periodo.Moderna": "Modern",

        // ---- Lista e filtros ----
        "filtro.ate.preco": "up to {valor}",
        "filtro.ate.dia": "up to {n} day",
        "filtro.ate.dias": "up to {n} days",
        "contador.um": "1 trip found",
        "contador.n": "{n} trips found",
        "sem.resultados": "No trips found with these filters. Try raising the price or duration, or clear the filters.",
        "card.dias": "{n} days",
        "card.pessoas": "{min} to {max} people",

        // ---- Página da viagem ----
        "viagem.voltar": "← All trips",
        "viagem.nao.titulo": "Trip not found",
        "viagem.nao.texto": "We couldn't find that trip. Browse the full catalog to pick another.",
        "viagem.nao.botao": "See all trips",
        "viagem.nao.aba": "Trip not found | Epoch Voyages",
        "viagem.foto": "View photo {n}",
        "viagem.duracao": "Duration",
        "viagem.grupo": "Group",
        "viagem.por.pessoa": "per person",
        "viagem.reservar": "Book now",
        "viagem.sobre": "About the trip",
        "viagem.destaques": "Itinerary highlights",
        "viagem.parecidas": "You may also like",

        // ---- Relatos ----
        "relatos.ver": "See the trip: {nome}",

        // ---- Assuntos dos e-mails ----
        "mail.vaga1": "Application: Historian guide",
        "mail.vaga2": "Application: Travel consultant",
        "mail.vaga3": "Application: Web developer",
        "mail.talentos": "Talent pool",
        "mail.relato": "My travel story",

        // ---- Login (mensagens do login.js) ----
        "login.mostrar": "Show",
        "login.ocultar": "Hide",
        "login.preencha.duas": "Enter your email and password.",
        "login.preencha.todos": "Please fill in all fields.",
        "login.senha.curta": "Your password must have at least 8 characters.",
        "login.senha.diferente": "The passwords don't match.",
        "login.reset.vazio": "Enter your email in the field above and click \"Forgot my password\" again.",
        "login.reset.ok": "If an account exists with that email, we sent a link to create a new password.",
        "erro.invalid-email": "That email doesn't look valid.",
        "erro.invalid-credential": "Incorrect email or password.",
        "erro.wrong-password": "Incorrect email or password.",
        "erro.user-not-found": "Incorrect email or password.",
        "erro.email-already-in-use": "An account with this email already exists. Try signing in.",
        "erro.weak-password": "Choose a stronger password (at least 8 characters).",
        "erro.too-many-requests": "Too many attempts. Please wait a few minutes and try again.",
        "erro.network-request-failed": "No internet connection. Check it and try again.",
        "erro.user-disabled": "This account has been disabled.",
        "erro.unauthorized-domain": "This address is not authorized in Firebase. Open the site through http://localhost (see the instructions).",
        "erro.generico": "Something went wrong. Please try again.",

        // ---- Textos que só existem no HTML (página inicial) ----
        "hero.sub": "Travel across the centuries and experience history where it happened.",
        "hero.botao": "Explore trips",
        "filtro.titulo": "Filter trips",
        "filtro.ordenar": "Sort by",
        "ordem.padrao": "Featured",
        "ordem.preco-asc": "Lowest price",
        "ordem.preco-desc": "Highest price",
        "ordem.duracao-asc": "Shortest duration",
        "ordem.duracao-desc": "Longest duration",
        "filtro.continente": "Continent",
        "filtro.periodo": "Historical period",
        "filtro.preco": "Maximum price",
        "filtro.duracao": "Maximum duration",
        "filtro.pessoas": "Number of people",
        "filtro.pessoas.ph": "Any",
        "filtro.pessoas.dica": "Shows only trips that accept this group size.",
        "filtro.limpar": "Clear filters",

        // ---- Textos que só existem no HTML (login) ----
        "login.aba": "Sign in | Epoch Voyages",
        "login.h1": "Welcome to Epoch Voyages",
        "login.sub": "Sign in or create your account to book your trips.",
        "login.config": "Login has not been set up yet. Fill in the <strong>firebase-config.js</strong> file with your Firebase project data.",
        "login.google": "Continue with Google",
        "login.ou": "or use your email",
        "login.entrar": "Sign in",
        "login.criar": "Create account",
        "login.email": "Email",
        "login.senha": "Password",
        "login.esqueci": "Forgot my password",
        "login.nome": "Name",
        "login.minimo": "At least 8 characters.",
        "login.confirmar": "Confirm password",
        "login.sucesso.h": "Account created!",
        "login.sucesso.texto": "We sent a confirmation email to <strong id=\"sucesso-email\"></strong>. Open the message and click the link to confirm your address. If you can't find it, check your spam folder too.",

        // ---- Textos que só existem no HTML (Nossa essência) ----
        "sobre.aba": "Our essence | Epoch Voyages",
        "sobre.hist.h": "Our story",
        "sobre.hist.p1": "Epoch Voyages exists for a simple idea: history comes alive when you are standing where it happened.",
        "sobre.hist.p2": "We create itineraries that combine historical rigor and comfort, with specialist guides who tell what lies behind every monument, every street and every ruin. From the Colosseum to the temples of Angkor, each trip is a lesson you live by walking.",
        "sobre.hist.p3": "Our motto, <em>Journey through time</em>, sums up what we offer: a journey across the centuries, with a beginning, a middle and plenty of stories to tell when you get back.",
        "sobre.guia.h": "What guides us",
        "sobre.v1.h": "Historical rigor",
        "sobre.v1.p": "Our itineraries are built on reliable sources and led by guides who know each era in depth.",
        "sobre.v2.h": "Authentic experience",
        "sobre.v2.p": "We seek out the places and stories that ordinary tourism leaves aside, without giving up comfort.",
        "sobre.v3.h": "Responsible travel",
        "sobre.v3.p": "We respect heritage, local communities and the pace of every destination we visit.",
        "sobre.v4.h": "Care for every traveler",
        "sobre.v4.p": "From small groups to solo trips, we plan every detail so that all you have to do is enjoy.",
        "sobre.como.h": "How it works",
        "sobre.c1.h": "Choose the era",
        "sobre.c1.p": "Filter trips by continent, historical period, price and duration until you find your destination.",
        "sobre.c2.h": "Build your group",
        "sobre.c2.p": "See how many people each itinerary accepts and travel solo, as a couple, with family or with friends.",
        "sobre.c3.h": "Travel through history",
        "sobre.c3.p": "Count on specialist guides and an itinerary designed for you to see, understand and feel every place.",
        "sobre.cta.h": "Ready for your journey?",
        "sobre.cta.p": "Choose the next era you want to visit.",
        "sobre.cta.botao": "See trips",

        // ---- Textos que só existem no HTML (Carreiras) ----
        "carreiras.aba": "Careers | Epoch Voyages",
        "carreiras.quem.h": "Who we are looking for",
        "carreiras.quem.p": "We look for curious people who enjoy history, travel and taking care of others. If you want to work with something that combines knowledge and experience, we want to meet you.",
        "carreiras.por.h": "Why join us",
        "carreiras.b1.h": "A team that loves history",
        "carreiras.b1.p": "Work alongside people who share a passion for discovering and telling the story of the past.",
        "carreiras.b2.h": "Room to learn",
        "carreiras.b2.p": "Every destination brings something new to study, and curiosity is welcome in every area.",
        "carreiras.b3.h": "Real-world experience",
        "carreiras.b3.p": "Your work helps turn itineraries into trips that people remember forever.",
        "carreiras.vagas.h": "Open positions",
        "carreiras.vaga1.h": "Historian guide",
        "carreiras.vaga1.p": "Operations · On-site",
        "carreiras.vaga2.h": "Travel consultant",
        "carreiras.vaga2.p": "Customer service · Remote",
        "carreiras.vaga3.h": "Web developer",
        "carreiras.vaga3.p": "Technology · Remote",
        "carreiras.candidatar": "Apply",
        "carreiras.cta.h": "Can't find your role?",
        "carreiras.cta.p": "Send your résumé and tell us a bit about yourself. We'll get in touch when an opportunity comes up.",
        "carreiras.cta.botao": "Send résumé",

        // ---- Textos que só existem no HTML (Relatos) ----
        "relatos.aba": "Travel stories | Epoch Voyages",
        "relatos.cta.h": "Traveled with us?",
        "relatos.cta.p": "Share your story with other travelers.",
        "relatos.cta.botao": "Send my story"
    }
};

// ---------------------------------------------------------------
// Idioma atual (padrão: português)
// ---------------------------------------------------------------
const idioma = (() => {
    try {
        return localStorage.getItem("idioma") === "en" ? "en" : "pt";
    } catch (erro) {
        return "pt";
    }
})();

// t("chave", { variavel: valor }) devolve o texto no idioma atual
function t(chave, variaveis) {
    let texto = (dicionario[idioma] && dicionario[idioma][chave]) ?? dicionario.pt[chave] ?? chave;
    if (variaveis) {
        Object.keys(variaveis).forEach(nome => {
            texto = texto.replaceAll("{" + nome + "}", variaveis[nome]);
        });
    }
    return texto;
}

// Rótulo traduzido de um valor dos dados: rotulo("continente", "Ásia")
function rotulo(tipo, valor) {
    const chave = tipo + "." + valor;
    const texto = t(chave);
    return texto === chave ? valor : texto;
}

// Troca o idioma e recarrega a página (tudo é montado de novo)
function definirIdioma(novo) {
    if (novo === idioma) return;
    try {
        localStorage.setItem("idioma", novo);
    } catch (erro) { /* navegador sem armazenamento: ignora */ }
    window.location.reload();
}

// Traduz os textos fixos do HTML (em português o HTML já está pronto)
function aplicarIdioma(raiz = document) {
    if (idioma === "pt") return;

    raiz.querySelectorAll("[data-i18n]").forEach(el => {
        el.textContent = t(el.dataset.i18n);
    });
    raiz.querySelectorAll("[data-i18n-html]").forEach(el => {
        el.innerHTML = t(el.dataset.i18nHtml);
    });
    raiz.querySelectorAll("[data-i18n-attr]").forEach(el => {
        el.dataset.i18nAttr.split(";").forEach(par => {
            const [atributo, chave] = par.split(":");
            el.setAttribute(atributo.trim(), t(chave.trim()));
        });
    });
}

document.documentElement.lang = idioma === "en" ? "en" : "pt-BR";
aplicarIdioma();
