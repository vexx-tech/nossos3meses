type MenuOpcao = {
id: string
elemento: HTMLButtonElement
}

const botoes = document.querySelectorAll<HTMLButtonElement>(".menu button")

let opcaoAtiva: MenuOpcao | null = null

botoes.forEach((botao) => {

const opcao: MenuOpcao = {
id: botao.textContent?.trim() || "",
elemento: botao
}

botao.addEventListener("click", () => {

ativarOpcao(opcao)

})

})

function ativarOpcao(opcao: MenuOpcao): void {

// Remove classe anterior
if (opcaoAtiva) {
opcaoAtiva.elemento.classList.remove("ativo")
}

// Define nova ativa
opcao.elemento.classList.add("ativo")
opcaoAtiva = opcao

// Animação leve estilo game UI
opcao.elemento.animate(
[
{ transform: "scale(1)" },
{ transform: "scale(1.15)" },
{ transform: "scale(1)" }
],
{
duration: 200,
easing: "ease"
}
)

}