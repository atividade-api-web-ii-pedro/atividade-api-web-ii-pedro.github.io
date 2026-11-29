/**
 * new_script.js
 * - Abertura e fechamento dos modais (travando o scroll do fundo)
 * - Troca visual de temas
 */

document.addEventListener("DOMContentLoaded", () => {
    const modais = [
        { modal: "#adionando_tarefa", abrir: "#adicionar_tarefa", fechar: "#fecha_adiconar_tarefa" },
        { modal: "#Configuracoes", abrir: "#botao_config", fechar: "#fecha_configuracoes" },
        { modal: "#compartilhando", abrir: "#compartihar_tudo", fechar: "#fecha_compartilhamento" },
        { modal: "#edicao", abrir: "#editar_tema", fechar: "#fecha_edicao" },
    ];

    function atualizarScroll() {
        const algumAberto = modais.some(({ modal }) =>
            document.querySelector(modal)?.classList.contains("ativo")
        );
        document.body.style.overflow = algumAberto ? "hidden" : "";
    }

    function abrirModal(seletor) {
        modais.forEach(({ modal }) => document.querySelector(modal)?.classList.remove("ativo"));
        document.querySelector(seletor)?.classList.add("ativo");
        atualizarScroll();
    }

    function fecharModal(seletor) {
        document.querySelector(seletor)?.classList.remove("ativo");
        atualizarScroll();
    }

    modais.forEach(({ modal, abrir, fechar }) => {
        document.querySelector(abrir)?.addEventListener("click", () => abrirModal(modal));
        document.querySelector(fechar)?.addEventListener("click", () => fecharModal(modal));
    });

    // Botão direto de tema claro / escuro (altera apenas a base branca ou preta)
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    const botaoModo = document.querySelector("#alternar_modo");

    botaoModo?.addEventListener("click", () => {
        const escuro = document.body.classList.toggle("tema-escuro");
        botaoModo.setAttribute("aria-pressed", String(escuro));
        botaoModo.setAttribute("title", escuro ? "Alternar tema claro" : "Alternar tema escuro");
        if (metaThemeColor) metaThemeColor.setAttribute("content", escuro ? "#111316" : "#F4F5F7");
    });

    // Paleta de cores secundárias (não altera a base clara/escura)
    const temas = [
        { id: "#tema_cinza", classe: "tema-cinza" },
        { id: "#tema_azul", classe: "tema-azul" },
        { id: "#tema_roxo", classe: "tema-roxo" },
        { id: "#tema_amarelo", classe: "tema-amarelo" },
        { id: "#tema_verde", classe: "tema-verde" },
        { id: "#tema_vermelho", classe: "tema-vermelho" },
    ];

    const classesTema = temas.map((t) => t.classe);

    temas.forEach((tema) => {
        const botao = document.querySelector(tema.id);
        if (!botao) return;

        botao.addEventListener("click", () => {
            document.body.classList.remove(...classesTema);
            document.body.classList.add(tema.classe);

            temas.forEach(({ id }) => {
                const btn = document.querySelector(id);
                if (!btn) return;
                const ativo = btn === botao;
                btn.classList.toggle("tema-ativo", ativo);
                btn.setAttribute("aria-pressed", String(ativo));
            });

            fecharModal("#edicao");
        });
    });
});
