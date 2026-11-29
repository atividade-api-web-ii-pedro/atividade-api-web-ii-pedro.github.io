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

    // Troca de temas
    const temas = [
        { id: "#tema_preto", classe: "tema-preto", themeColor: "#16171A" },
        { id: "#tema_azul", classe: "tema-azul", themeColor: "#EFF4FC" },
        { id: "#tema_roxo", classe: "tema-roxo", themeColor: "#F7F2FA" },
        { id: "#tema_amarelo", classe: "tema-amarelo", themeColor: "#FCF8F0" },
        { id: "#tema_verde", classe: "tema-verde", themeColor: "#F1F8F3" },
        { id: "#tema_vermelho", classe: "tema-vermelho", themeColor: "#FDF4F3" },
    ];

    const classesTema = temas.map((t) => t.classe);
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');

    temas.forEach((tema) => {
        const botao = document.querySelector(tema.id);
        if (!botao) return;

        botao.addEventListener("click", () => {
            document.body.classList.remove(...classesTema);
            document.body.classList.add(tema.classe);
            if (metaThemeColor) metaThemeColor.setAttribute("content", tema.themeColor);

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
