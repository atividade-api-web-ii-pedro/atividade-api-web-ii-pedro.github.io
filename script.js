// Elementos dos menus
const telaAdicionar = document.querySelector("#adionando_tarefa");
const telaConfig = document.querySelector("#Configuracoes");
const telaCompartilhar = document.querySelector("#compartilhando");
const telaCores = document.querySelector("#edicao");

// Botões de abrir
const btnAbrirAdicionar = document.querySelector("#adicionar_tarefa");
const btnAbrirConfig = document.querySelector("#botao_config");
const btnAbrirCompartilhar = document.querySelector("#compartihar_tudo");
const btnAbrirCores = document.querySelector("#editar_tema");

// Botões de fechar
const btnFecharAdicionar = document.querySelector("#fecha_adiconar_tarefa");
const btnFecharConfig = document.querySelector("#fecha_configuracoes");
const btnFecharCompartilhar = document.querySelector("#fecha_compartilhamento");
const btnFecharCores = document.querySelector("#fecha_edicao");

// Botão de modo claro / escuro
const btnModo = document.querySelector("#alternar_modo");

// Botões de cores
const btnCinza = document.querySelector("#tema_cinza");
const btnAzul = document.querySelector("#tema_azul");
const btnRoxo = document.querySelector("#tema_roxo");
const btnAmarelo = document.querySelector("#tema_amarelo");
const btnVerde = document.querySelector("#tema_verde");
const btnVermelho = document.querySelector("#tema_vermelho");

//Botões de utilidade
const btnSalvarTarefa = document.querySelector("#adiciona_tarefa");
const btnCompartilhar = document.querySelector("#botao_compartilhar");
const btnCopiarTudo = document.querySelector("#copiar_area_transferencia");
const checkNotificacao = document.querySelector("#notificacao");
const checkVibracao = document.querySelector("#vibracao");
const checkSons = document.querySelector("#sons");

//inputs de tarefas
const inputNome = document.querySelector("#adiciona_nome");
const inputDescricao = document.querySelector("#adiciona_descricao");

//Lista de tarefas
const listaHTML = document.querySelector("#lista_tarefas");

// Abrir e fechar: Nova tarefa
btnAbrirAdicionar.addEventListener("click", () => {
    telaAdicionar.classList.add("ativo");
    document.body.style.overflow = "hidden";
});

btnFecharAdicionar.addEventListener("click", () => {
    telaAdicionar.classList.remove("ativo");
    document.body.style.overflow = "";
});

// Abrir e fechar: Configurações
btnAbrirConfig.addEventListener("click", () => {
    telaConfig.classList.add("ativo");
    document.body.style.overflow = "hidden";
});

btnFecharConfig.addEventListener("click", () => {
    telaConfig.classList.remove("ativo");
    document.body.style.overflow = "";
});

// Abrir e fechar: Compartilhar
btnAbrirCompartilhar.addEventListener("click", () => {
    telaCompartilhar.classList.add("ativo");
    document.body.style.overflow = "hidden";
});

btnFecharCompartilhar.addEventListener("click", () => {
    telaCompartilhar.classList.remove("ativo");
    document.body.style.overflow = "";
});

// Abrir e fechar: Cores
btnAbrirCores.addEventListener("click", () => {
    telaCores.classList.add("ativo");
    document.body.style.overflow = "hidden";
});

btnFecharCores.addEventListener("click", () => {
    telaCores.classList.remove("ativo");
    document.body.style.overflow = "";
});

// Trocar entre tema claro e escuro
btnModo.addEventListener("click", () => {
    document.body.classList.toggle("tema-escuro");
});

// Trocar cor secundária
btnCinza.addEventListener("click", () => {
    document.body.classList.remove("tema-cinza", "tema-azul", "tema-roxo", "tema-amarelo", "tema-verde", "tema-vermelho");
    document.body.classList.add("tema-cinza");
    telaCores.classList.remove("ativo");
    document.body.style.overflow = "";
});

btnAzul.addEventListener("click", () => {
    document.body.classList.remove("tema-cinza", "tema-azul", "tema-roxo", "tema-amarelo", "tema-verde", "tema-vermelho");
    document.body.classList.add("tema-azul");
    telaCores.classList.remove("ativo");
    document.body.style.overflow = "";
});

btnRoxo.addEventListener("click", () => {
    document.body.classList.remove("tema-cinza", "tema-azul", "tema-roxo", "tema-amarelo", "tema-verde", "tema-vermelho");
    document.body.classList.add("tema-roxo");
    telaCores.classList.remove("ativo");
    document.body.style.overflow = "";
});

btnAmarelo.addEventListener("click", () => {
    document.body.classList.remove("tema-cinza", "tema-azul", "tema-roxo", "tema-amarelo", "tema-verde", "tema-vermelho");
    document.body.classList.add("tema-amarelo");
    telaCores.classList.remove("ativo");
    document.body.style.overflow = "";
});

btnVerde.addEventListener("click", () => {
    document.body.classList.remove("tema-cinza", "tema-azul", "tema-roxo", "tema-amarelo", "tema-verde", "tema-vermelho");
    document.body.classList.add("tema-verde");
    telaCores.classList.remove("ativo");
    document.body.style.overflow = "";
});

btnVermelho.addEventListener("click", () => {
    document.body.classList.remove("tema-cinza", "tema-azul", "tema-roxo", "tema-amarelo", "tema-verde", "tema-vermelho");
    document.body.classList.add("tema-vermelho");
    telaCores.classList.remove("ativo");
    document.body.style.overflow = "";
});


//Array que guarda todas as tarefas
let tarefas = [];

//escreve as tarefas na tela
function atualizarTela() {
    listaHTML.innerHTML = "";

    tarefas.forEach((tarefa, i) => {
        
        const item = document.createElement("div");
        item.classList.add("tarefa");
        if (tarefa.concluida) {
            item.classList.add("concluida");
        }

        const check = document.createElement("input");
        check.type = "checkbox";
        check.checked = tarefa.concluida;
        check.addEventListener("change", () => {
            tarefas[i].concluida = check.checked;
            if (checkVibracao.checked && navigator.vibrate) {
                navigator.vibrate(60);
            }
            if (checkSons.checked) {
                tocarSom();
            }
            atualizarTela();
        });

       
        const conteudo = document.createElement("div");
        conteudo.classList.add("tarefa-conteudo");

        const titulo = document.createElement("span");
        titulo.classList.add("tarefa-titulo");
        titulo.textContent = tarefa.nome;
        conteudo.appendChild(titulo);

        if (tarefa.descricao !== "") {
            const desc = document.createElement("p");
            desc.classList.add("tarefa-descricao");
            desc.textContent = tarefa.descricao;
            conteudo.appendChild(desc);
        }

        const dataChip = document.createElement("span");
        dataChip.classList.add("tarefa-chip");
        dataChip.textContent = tarefa.data;
        conteudo.appendChild(dataChip);

        const acoes = document.createElement("div");
        acoes.classList.add("tarefa-acoes");

        const btnCopiar = document.createElement("button");
        btnCopiar.type = "button";
        btnCopiar.classList.add("btn-remover-tarefa");
        btnCopiar.title = "Copiar tarefa";
        btnCopiar.textContent = "⧉";
        btnCopiar.addEventListener("click", () => {
            const textoTarefa = tarefa.descricao !== ""
                ? `${tarefa.nome}\n${tarefa.descricao}`
                : tarefa.nome;
            navigator.clipboard.writeText(textoTarefa);
        });

        const btnRemover = document.createElement("button");
        btnRemover.type = "button";
        btnRemover.classList.add("btn-remover-tarefa");
        btnRemover.textContent = "✕";
        btnRemover.addEventListener("click", () => {
            tarefas.splice(i, 1);
            atualizarTela();
        });

        acoes.appendChild(btnCopiar);
        acoes.appendChild(btnRemover);

        item.appendChild(check);
        item.appendChild(conteudo);
        item.appendChild(acoes);
        listaHTML.appendChild(item);
    });
}

//salva as tarefas
btnSalvarTarefa.addEventListener("click", () => {
    const nome = inputNome.value.trim();
    const descricao = inputDescricao.value.trim();

    if (nome !== "") {
        tarefas.push({
            nome: nome,
            descricao: descricao,
            data: new Date().toLocaleDateString("pt-BR"),
            concluida: false,
        });

        inputNome.value = "";
        inputDescricao.value = "";

        atualizarTela();

        if (checkNotificacao.checked && "Notification" in window && Notification.permission === "granted") {
            new Notification("Nova tarefa adicionada", { body: nome });
        }

        if (checkVibracao.checked && navigator.vibrate) {
            navigator.vibrate(150);
        }

        if (checkSons.checked) {
            tocarSom();
        }

        telaAdicionar.classList.remove("ativo");
        document.body.style.overflow = "";
    }
});

// Api de copiar para a área de transferência
btnCopiarTudo.addEventListener("click", () => {
    if (tarefas.length === 0) {
        alert("Não há tarefas para copiar.");
        return;
    }

    let texto = "Tarefas:\n";

    tarefas.forEach((tarefa) => {
        const status = tarefa.concluida ? "[x]" : "[ ]";
        texto += `${status} ${tarefa.nome}\n`;

        if (tarefa.descricao !== "") {
            texto += `   ${tarefa.descricao}\n`;
        }
    });

    navigator.clipboard.writeText(texto);
    telaCompartilhar.classList.remove("ativo");
    document.body.style.overflow = "";
});

// Api de compartilhar
btnCompartilhar.addEventListener("click", async () => {
    if (tarefas.length === 0) {
        alert("Não há o que compartilhar");
        return;
    }

    let texto = "Tarefas:\n";

    tarefas.forEach((tarefa) => {
        const status = tarefa.concluida ? "[x]" : "[ ]";
        texto += `${status} ${tarefa.nome}\n`;

        if (tarefa.descricao !== "") {
            texto += `   ${tarefa.descricao}\n`;
        }
    });

    try {
        await navigator.share({
            title: "Minhas tarefas",
            text: texto,
        });
    } catch (error) {
        if (error.name !== "AbortError") {
            alert("Compartilhamento indisponível.");
        }
    }
});

// Pedir permissão ao ativar notificações e vibrar ao ativar vibração
checkNotificacao.addEventListener("change", () => {
    if (checkNotificacao.checked && "Notification" in window && Notification.permission !== "granted") {
        Notification.requestPermission();
    }
});

checkVibracao.addEventListener("change", () => {
    if (checkVibracao.checked && navigator.vibrate) {
        navigator.vibrate(100);
    }
});

//Api de produzir som
function tocarSom() {
    const audio = new AudioContext();
    const som = audio.createOscillator();
    som.frequency.value = 520;
    som.connect(audio.destination);
    som.start();
    som.stop(audio.currentTime + 0.1);
}

checkSons.addEventListener("change", () => {
    if (checkSons.checked) {
        tocarSom();
    }
});
