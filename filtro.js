// ===============================================================
// filtro.js — lista e filtros da página inicial
// (depende do database.js, que precisa ser carregado antes)
// ===============================================================
const container = document.querySelector("#conteudo");
const painelFiltro = document.querySelector("#filtro-viagens");
const listaContinentes = document.querySelector("#filtro-continentes");
const listaPeriodos = document.querySelector("#filtro-periodos");
const campoOrdem = document.querySelector("#filtro-ordem");
const campoPreco = document.querySelector("#filtro-preco");
const campoDuracao = document.querySelector("#filtro-duracao");
const campoPessoas = document.querySelector("#filtro-pessoas");
const saidaPreco = document.querySelector("#saida-preco");
const saidaDuracao = document.querySelector("#saida-duracao");
const contador = document.querySelector("#contador-viagens");
const botaoLimpar = document.querySelector("#limpar-filtros");

// ---------------------------------------------------------------
// Monta o filtro a partir dos dados
// ---------------------------------------------------------------
const ordemPeriodos = ["Antiguidade", "Idade Média", "Pré-colombiana", "Renascimento", "Moderna"];

const continentes = [...new Set(viagens.map(v => v.continente))]
    .sort((a, b) => rotulo("continente", a).localeCompare(rotulo("continente", b), idioma));

const periodos = [...new Set(viagens.map(v => v.periodo))]
    .sort((a, b) => {
        const ia = ordemPeriodos.indexOf(a);
        const ib = ordemPeriodos.indexOf(b);
        return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });

const precoTeto = Math.ceil(Math.max(...viagens.map(v => v.preco)) / 500) * 500;
const duracaoTeto = Math.max(...viagens.map(v => v.duracao));
const pessoasTeto = Math.max(...viagens.map(v => v.pessoasMax));

function criarOpcoes(valores, nome) {
    // o valor guardado continua em português; só o texto na tela é traduzido
    return valores.map(valor => `
        <label class="opcao">
            <input type="checkbox" name="${nome}" value="${valor}">
            ${rotulo(nome, valor)}
        </label>
    `).join("");
}

listaContinentes.innerHTML = criarOpcoes(continentes, "continente");
listaPeriodos.innerHTML = criarOpcoes(periodos, "periodo");

campoPreco.max = precoTeto;
campoPreco.value = precoTeto;
campoDuracao.max = duracaoTeto;
campoDuracao.value = duracaoTeto;
campoPessoas.max = pessoasTeto;

// ---------------------------------------------------------------
// Mostra as viagens na tela
// ---------------------------------------------------------------
function renderizar(lista) {
    if (lista.length === 0) {
        container.innerHTML = `
            <p class="sem-resultados">${t("sem.resultados")}</p>`;
        return;
    }

    container.innerHTML = lista.map(cartaoViagem).join("");
    ativarImagemPadrao(container);
}

// ---------------------------------------------------------------
// Aplica os filtros escolhidos
// ---------------------------------------------------------------
const marcados = lista => [...lista.querySelectorAll("input:checked")].map(c => c.value);

const ordenacoes = {
    "padrao": null,
    "preco-asc": (a, b) => a.preco - b.preco,
    "preco-desc": (a, b) => b.preco - a.preco,
    "duracao-asc": (a, b) => a.duracao - b.duracao,
    "duracao-desc": (a, b) => b.duracao - a.duracao
};

function aplicarFiltros() {
    const continentesMarcados = marcados(listaContinentes);
    const periodosMarcados = marcados(listaPeriodos);
    const precoMaximo = Number(campoPreco.value);
    const duracaoMaxima = Number(campoDuracao.value);
    const pessoas = campoPessoas.value === "" ? null : Number(campoPessoas.value);

    saidaPreco.textContent = t("filtro.ate.preco", { valor: formatarPreco(precoMaximo) });
    saidaDuracao.textContent = t(duracaoMaxima === 1 ? "filtro.ate.dia" : "filtro.ate.dias", { n: duracaoMaxima });

    // nenhuma opção marcada = não filtra por aquele critério
    const resultado = viagens.filter(viagem =>
        (continentesMarcados.length === 0 || continentesMarcados.includes(viagem.continente)) &&
        (periodosMarcados.length === 0 || periodosMarcados.includes(viagem.periodo)) &&
        viagem.preco <= precoMaximo &&
        viagem.duracao <= duracaoMaxima &&
        (pessoas === null || (pessoas >= viagem.pessoasMin && pessoas <= viagem.pessoasMax))
    );

    const ordenar = ordenacoes[campoOrdem.value];
    if (ordenar) resultado.sort(ordenar);

    contador.textContent = resultado.length === 1
        ? t("contador.um")
        : t("contador.n", { n: resultado.length });

    renderizar(resultado);
}

function limparFiltros() {
    painelFiltro.querySelectorAll("input[type=checkbox]").forEach(c => (c.checked = false));
    campoOrdem.value = "padrao";
    campoPreco.value = precoTeto;
    campoDuracao.value = duracaoTeto;
    campoPessoas.value = "";
    aplicarFiltros();
}

painelFiltro.addEventListener("input", aplicarFiltros);
painelFiltro.addEventListener("change", aplicarFiltros);
botaoLimpar.addEventListener("click", limparFiltros);

aplicarFiltros();
