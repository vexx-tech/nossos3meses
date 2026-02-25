const botoes = document.querySelectorAll(".menu button");

botoes.forEach(botao => {

botao.addEventListener("click", () => {

    // Remove seleção anterior
    botoes.forEach(b => b.classList.remove("ativo"));

    // Marca o botão clicado
    botao.classList.add("ativo");

    // Pequeno efeito de vibração visual
    botao.animate([
        { transform: "scale(1)" },
        { transform: "scale(1.15)" },
        { transform: "scale(1)" }
    ], {
        duration: 200,
        easing: "ease"
    });

});

});