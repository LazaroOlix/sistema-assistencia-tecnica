// Sistema OmegaTech - controle de ordens de serviço
// Autor: Lazaro Silva de Oliveira

// nome da chave onde as ordens ficam salvas no navegador
// aqui só guardo os dados das ordens, nenhuma senha
var CHAVE = "omegatech-ordens";

// status que uma ordem pode ter (só aceito esses)
var STATUS = ["Aberta", "Em andamento", "Aguardando peça", "Concluída"];

// limites de tamanho dos campos, para ninguém colar um texto gigante
var LIMITE_NOME = 80;
var LIMITE_TELEFONE = 20;
var LIMITE_EQUIPAMENTO = 80;
var LIMITE_PROBLEMA = 200;
var VALOR_MAXIMO = 100000;

// algumas ordens de exemplo para a tela não abrir vazia
var exemplos = [
    {
        id: 1,
        cliente: "Maria Fernanda Souza",
        telefone: "(11) 98765-4321",
        equipamento: "Impressora Epson EcoTank L3250",
        problema: "Impressão falhando e com listras nas cores",
        valor: 180,
        status: "Em andamento"
    },
    {
        id: 2,
        cliente: "Carlos Eduardo Lima",
        telefone: "(11) 97654-3210",
        equipamento: "Notebook Dell Inspiron 15",
        problema: "Não liga após queda de energia",
        valor: 350,
        status: "Aberta"
    },
    {
        id: 3,
        cliente: "Padaria Pão Dourado",
        telefone: "(11) 3456-7890",
        equipamento: "Impressora HP LaserJet M404",
        problema: "Atolamento constante de papel na bandeja 1",
        valor: 220,
        status: "Aguardando peça"
    },
    {
        id: 4,
        cliente: "Ana Paula Ribeiro",
        telefone: "(11) 96543-2109",
        equipamento: "Computador de mesa (montado)",
        problema: "Lentidão e travamentos; troca de HD por SSD",
        valor: 480,
        status: "Concluída"
    },
    {
        id: 5,
        cliente: "Escritório Contábil Alfa",
        telefone: "(11) 4002-8922",
        equipamento: "Multifuncional Brother DCP-L2540DW",
        problema: "Scanner não reconhece no computador da recepção",
        valor: 160,
        status: "Concluída"
    }
];

// pega os elementos da página que vou usar
var formOrdem = document.getElementById("formOrdem");
var listaOrdens = document.getElementById("listaOrdens");
var campoBusca = document.getElementById("busca");
var filtroStatus = document.getElementById("filtroStatus");
var mensagemVazio = document.getElementById("vazio");

// limpa um texto digitado: tira espaços das pontas e corta no limite
function limparTexto(texto, limite) {
    if (typeof texto !== "string") {
        return "";
    }
    return texto.trim().slice(0, limite);
}

// confere se o telefone tem só números e sinais comuns, com tamanho ok
function telefoneValido(telefone) {
    return /^[0-9()\-\s+]{8,20}$/.test(telefone);
}

// confere uma ordem vinda do navegador e devolve ela arrumada
// se estiver faltando alguma coisa, devolve null e ela é descartada
function conferirOrdem(ordem) {
    if (!ordem || typeof ordem !== "object") {
        return null;
    }

    var valor = Number(ordem.valor);
    var limpa = {
        id: Number(ordem.id) || Date.now(),
        cliente: limparTexto(ordem.cliente, LIMITE_NOME),
        telefone: limparTexto(ordem.telefone, LIMITE_TELEFONE),
        equipamento: limparTexto(ordem.equipamento, LIMITE_EQUIPAMENTO),
        problema: limparTexto(ordem.problema, LIMITE_PROBLEMA),
        valor: valor,
        status: STATUS.indexOf(ordem.status) !== -1 ? ordem.status : "Aberta"
    };

    if (!limpa.cliente || !limpa.equipamento || !limpa.problema) {
        return null;
    }
    if (!telefoneValido(limpa.telefone)) {
        return null;
    }
    if (!isFinite(valor) || valor < 0 || valor > VALOR_MAXIMO) {
        return null;
    }
    return limpa;
}

// carrega as ordens salvas ou usa os exemplos na primeira vez
// se o dado salvo estiver corrompido, volta para os exemplos sem quebrar
function carregarOrdens() {
    try {
        var salvas = localStorage.getItem(CHAVE);
        if (!salvas) {
            return exemplos.slice();
        }
        var lista = JSON.parse(salvas);
        if (!Array.isArray(lista)) {
            return exemplos.slice();
        }
        var conferidas = [];
        for (var i = 0; i < lista.length; i++) {
            var ordem = conferirOrdem(lista[i]);
            if (ordem) {
                conferidas.push(ordem);
            }
        }
        return conferidas;
    } catch (erro) {
        return exemplos.slice();
    }
}

// salva a lista no navegador para não perder ao fechar a página
function salvarOrdens() {
    try {
        localStorage.setItem(CHAVE, JSON.stringify(ordens));
    } catch (erro) {
        // se o navegador bloquear o salvamento, o sistema continua aberto
    }
}

var ordens = carregarOrdens();

// transforma o número em valor em reais, ex.: R$ 180,00
function formatarValor(valor) {
    return Number(valor).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// atualiza os números dos cartões no topo da página
function atualizarDashboard() {
    var total = ordens.length;
    var emAndamento = 0;
    var concluidas = 0;
    var faturamento = 0;

    for (var i = 0; i < ordens.length; i++) {
        if (ordens[i].status === "Concluída") {
            concluidas++;
        } else {
            emAndamento++;
        }
        faturamento += Number(ordens[i].valor || 0);
    }

    document.getElementById("totalOrdens").textContent = total;
    document.getElementById("ordensAndamento").textContent = emAndamento;
    document.getElementById("ordensConcluidas").textContent = concluidas;
    document.getElementById("faturamento").textContent = formatarValor(faturamento);
}

// cria uma célula da tabela
// uso textContent de propósito: o texto do usuário entra como texto puro,
// nunca como HTML, então ninguém consegue injetar código pela tela
function criarCelula(texto) {
    var celula = document.createElement("td");
    celula.textContent = texto;
    return celula;
}

// monta as linhas da tabela conforme a busca e o filtro
function renderizarOrdens() {
    var termo = limparTexto(campoBusca.value, LIMITE_NOME).toLowerCase();
    var statusSelecionado = filtroStatus.value;

    // se o filtro vier com um status fora da lista, ignora o filtro
    if (STATUS.indexOf(statusSelecionado) === -1) {
        statusSelecionado = "";
    }

    var filtradas = ordens.filter(function (ordem) {
        var combinaBusca =
            ordem.cliente.toLowerCase().indexOf(termo) !== -1 ||
            ordem.equipamento.toLowerCase().indexOf(termo) !== -1 ||
            ordem.problema.toLowerCase().indexOf(termo) !== -1;
        var combinaStatus = !statusSelecionado || ordem.status === statusSelecionado;
        return combinaBusca && combinaStatus;
    });

    // limpa a tabela antes de montar de novo (sem dado do usuário aqui)
    listaOrdens.textContent = "";
    mensagemVazio.hidden = filtradas.length > 0;

    filtradas.forEach(function (ordem) {
        var linha = document.createElement("tr");

        linha.appendChild(criarCelula("#" + ordem.id));
        linha.appendChild(criarCelula(ordem.cliente));
        linha.appendChild(criarCelula(ordem.telefone));
        linha.appendChild(criarCelula(ordem.equipamento));
        linha.appendChild(criarCelula(ordem.problema));
        linha.appendChild(criarCelula(formatarValor(ordem.valor)));

        // caixa para trocar o status direto na tabela
        var celulaStatus = document.createElement("td");
        var seletor = document.createElement("select");
        seletor.className = "status-select";
        STATUS.forEach(function (status) {
            var opcao = document.createElement("option");
            opcao.value = status;
            opcao.textContent = status;
            if (status === ordem.status) {
                opcao.selected = true;
            }
            seletor.appendChild(opcao);
        });
        seletor.addEventListener("change", function () {
            // só aceita status da lista permitida
            if (STATUS.indexOf(seletor.value) === -1) {
                return;
            }
            ordem.status = seletor.value;
            salvarOrdens();
            atualizarDashboard();
            renderizarOrdens();
        });
        celulaStatus.appendChild(seletor);
        linha.appendChild(celulaStatus);

        // botão para excluir a ordem
        var celulaAcoes = document.createElement("td");
        var botaoExcluir = document.createElement("button");
        botaoExcluir.type = "button";
        botaoExcluir.className = "botao-excluir";
        botaoExcluir.textContent = "Excluir";
        botaoExcluir.addEventListener("click", function () {
            if (!confirm("Excluir a ordem de " + ordem.cliente + "?")) {
                return;
            }
            ordens = ordens.filter(function (item) {
                return item.id !== ordem.id;
            });
            salvarOrdens();
            atualizarDashboard();
            renderizarOrdens();
        });
        celulaAcoes.appendChild(botaoExcluir);
        linha.appendChild(celulaAcoes);

        listaOrdens.appendChild(linha);
    });
}

// quando enviar o formulário, confere tudo antes de cadastrar
formOrdem.addEventListener("submit", function (evento) {
    evento.preventDefault();

    var novaOrdem = conferirOrdem({
        id: Date.now(),
        cliente: document.getElementById("cliente").value,
        telefone: document.getElementById("telefone").value,
        equipamento: document.getElementById("equipamento").value,
        problema: document.getElementById("problema").value,
        valor: document.getElementById("valor").value,
        status: document.getElementById("status").value
    });

    if (!novaOrdem) {
        alert("Confira os campos: preencha tudo, use um telefone válido e um valor maior ou igual a zero.");
        return;
    }

    ordens.unshift(novaOrdem);
    salvarOrdens();
    atualizarDashboard();
    renderizarOrdens();
    formOrdem.reset();
    document.getElementById("cliente").focus();
});

// busca e filtro atualizam a tabela na hora
campoBusca.addEventListener("input", renderizarOrdens);
filtroStatus.addEventListener("change", renderizarOrdens);

// primeira carga da página
salvarOrdens();
atualizarDashboard();
renderizarOrdens();
