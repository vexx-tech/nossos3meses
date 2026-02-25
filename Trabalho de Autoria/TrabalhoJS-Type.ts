type MenuOpcao = {
elemento: HTMLButtonElement
url: string
}

const botoes = document.querySelectorAll<HTMLButtonElement>(".menu button")

const rotas: string[] = [
"pagina1.html",
"pagina2.html",
"pagina3.html",
"TeAmo.html"
]

let opcaoAtiva: MenuOpcao | null = null

botoes.forEach((botao, index) => {

const url = rotas[index]

// Segurança: só adiciona evento se existir rota
if (!url) return

const opcao: MenuOpcao = {
elemento: botao,
url: url
}

botao.addEventListener("click", () => {

ativarOpcao(opcao)

// pequena pausa para animação
setTimeout(() => {
window.location.href = opcao.url
}, 300)

})

})

function ativarOpcao(opcao: MenuOpcao): void {

if (opcaoAtiva) {
opcaoAtiva.elemento.classList.remove("ativo")
}

opcao.elemento.classList.add("ativo")
opcaoAtiva = opcao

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