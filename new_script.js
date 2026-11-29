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

    // Troca de cores (sem alterar o modo claro/escuro)
    const temas = [
        { id: "#tema_cinza", classe: "tema-cinza", themeColor: "#EBECEF" },
        { id: "#tema_azul", classe: "tema-azul", themeColor: "#E8EEF9" },
        { id: "#tema_roxo", classe: "tema-roxo", themeColor: "#F0ECF6" },
        { id: "#tema_amarelo", classe: "tema-amarelo", themeColor: "#F4EFE3" },
        { id: "#tema_verde", classe: "tema-verde", themeColor: "#EAF3EC" },
        { id: "#tema_vermelho", classe: "tema-vermelho", themeColor: "#F5ECEA" },
    ];

    const classesTema = temas.map((t) => t.classe);
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    let corThemeColorAtual = "#F3F5F8";

    function atualizarThemeColor() {
        if (!metaThemeColor) return;
        const escuro = document.body.classList.contains("tema-escuro");
        metaThemeColor.setAttribute("content", escuro ? "#131417" : corThemeColorAtual);
    }

    // Botão direto de tema claro / escuro
    const botaoModo = document.querySelector("#alternar_modo");
    botaoModo?.addEventListener("click", () => {
        const escuro = document.body.classList.toggle("tema-escuro");
        botaoModo.setAttribute("aria-pressed", String(escuro));
        botaoModo.setAttribute("title", escuro ? "Alternar tema claro" : "Alternar tema escuro");
        atualizarThemeColor();
    });

    temas.forEach((tema) => {
        const botao = document.querySelector(tema.id);
        if (!botao) return;

        botao.addEventListener("click", () => {
            document.body.classList.remove(...classesTema);
            document.body.classList.add(tema.classe);
            corThemeColorAtual = tema.themeColor;
            atualizarThemeColor();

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
