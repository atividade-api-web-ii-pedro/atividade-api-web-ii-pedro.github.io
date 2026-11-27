/**
 * new_script.js
 * Funções exclusivamente de design e interação de interface (UI):
 * - Abertura e fechamento dos modais / bottom sheets
 * - Troca visual de temas Material You (cores e meta theme-color mobile)
 */

document.addEventListener("DOMContentLoaded", () => {
    /* ======================================================================
       1. Controle visual dos Modais / Bottom Sheets
       ====================================================================== */

    const modais = {
        adicionar: document.querySelector("#adionando_tarefa"),
        config: document.querySelector("#Configuracoes"),
        compartilhar: document.querySelector("#compartilhando"),
        tema: document.querySelector("#edicao"),
    };

    const gatilhosAbrir = [
        { botao: "#adicionar_tarefa", modal: modais.adicionar, focoInicial: "#adiciona_nome" },
        { botao: "#botao_config", modal: modais.config },
        { botao: "#compartihar_tudo", modal: modais.compartilhar },
        { botao: "#editar_tema", modal: modais.tema },
    ];

    const gatilhosFechar = [
        { botao: "#fecha_adiconar_tarefa", modal: modais.adicionar },
        { botao: "#fecha_configuracoes", modal: modais.config },
        { botao: "#fecha_compartilhamento", modal: modais.compartilhar },
        { botao: "#fecha_edicao", modal: modais.tema },
    ];

    function atualizarScrollPagina() {
        const algumAberto = Object.values(modais).some(
            (modal) => modal && modal.classList.contains("ativo")
        );
        document.body.style.overflow = algumAberto ? "hidden" : "";
    }

    function abrirModal(modal, seletorFoco) {
        if (!modal) return;
        fecharTodosModais();
        modal.classList.add("ativo");
        atualizarScrollPagina();

        if (seletorFoco) {
            const campo = modal.querySelector(seletorFoco);
            if (campo) {
                requestAnimationFrame(() => campo.focus());
            }
        }
    }

    function fecharModal(modal) {
        if (!modal) return;
        modal.classList.remove("ativo");
        atualizarScrollPagina();
    }

    function fecharTodosModais() {
        Object.values(modais).forEach((modal) => {
            if (modal) modal.classList.remove("ativo");
        });
        atualizarScrollPagina();
    }

    // Botões que abrem cada modal
    gatilhosAbrir.forEach(({ botao, modal, focoInicial }) => {
        const elementoBotao = document.querySelector(botao);
        if (elementoBotao && modal) {
            elementoBotao.addEventListener("click", () => abrirModal(modal, focoInicial));
        }
    });

    // Botões "X" que fecham cada modal
    gatilhosFechar.forEach(({ botao, modal }) => {
        const elementoBotao = document.querySelector(botao);
        if (elementoBotao && modal) {
            elementoBotao.addEventListener("click", () => fecharModal(modal));
        }
    });

    // Fechar ao clicar fora do card (no fundo escuro do overlay)
    Object.values(modais).forEach((modal) => {
        if (!modal) return;
        modal.addEventListener("click", (evento) => {
            if (evento.target === modal) {
                fecharModal(modal);
            }
        });
    });

    // Fechar com a tecla Escape
    document.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape") {
            fecharTodosModais();
        }
    });

    /* ======================================================================
       2. Troca visual de Temas (Material You)
       ====================================================================== */

    const temasDisponiveis = [
        { id: "#tema_preto", classe: "tema-preto", themeColor: "#16171A" },
        { id: "#tema_azul", classe: "tema-azul", themeColor: "#EFF4FC" },
        { id: "#tema_roxo", classe: "tema-roxo", themeColor: "#F7F2FA" },
        { id: "#tema_amarelo", classe: "tema-amarelo", themeColor: "#FCF8F0" },
        { id: "#tema_verde", classe: "tema-verde", themeColor: "#F1F8F3" },
        { id: "#tema_vermelho", classe: "tema-vermelho", themeColor: "#FDF4F3" },
    ];

    const todasClassesTema = temasDisponiveis.map((t) => t.classe);
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');

    function aplicarTemaVisual(temaSelecionado, botaoAtivo) {
        document.body.classList.remove(...todasClassesTema);
        document.body.classList.add(temaSelecionado.classe);

        if (metaThemeColor) {
            metaThemeColor.setAttribute("content", temaSelecionado.themeColor);
        }

        temasDisponiveis.forEach(({ id }) => {
            const btn = document.querySelector(id);
            if (!btn) return;
            const ehAtivo = btn === botaoAtivo;
            btn.classList.toggle("tema-ativo", ehAtivo);
            btn.setAttribute("aria-pressed", String(ehAtivo));
        });
    }

    temasDisponiveis.forEach((tema) => {
        const botaoTema = document.querySelector(tema.id);
        if (!botaoTema) return;

        botaoTema.addEventListener("click", () => {
            aplicarTemaVisual(tema, botaoTema);
            fecharModal(modais.tema);
        });
    });
});
