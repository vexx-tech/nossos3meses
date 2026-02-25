const botoes = document.querySelectorAll(".menu button");

botoes.forEach(botao => {

  botao.addEventListener("click", () => {

    botoes.forEach(b => b.classList.remove("ativo"));
    botao.classList.add("ativo");

    botao.animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(1.15)" },
        { transform: "scale(1)" }
      ],
      {
        duration: 200,
        easing: "ease"
      }
    );

    const url = botao.dataset.url;

    if (url) {
      setTimeout(() => {
        window.location.href = url;
      }, 2500);
    }

  });

});

function voltarMenu(){
  window.location.href = "TrabalhoJS.html"; 
}

const galaxiaBtn = document.querySelector(".galaxia");
const somHover = document.getElementById("somEspacialHover");
const somClick = document.getElementById("somEspacialClick");

if(galaxiaBtn){

  galaxiaBtn.addEventListener("mousemove", (e) => {

    const rect = galaxiaBtn.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * 8;
    const rotateY = ((x - centerX) / centerX) * -8;

    galaxiaBtn.style.transform = `
      perspective(600px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale(1.08)
    `;
  });

  galaxiaBtn.addEventListener("mouseleave", () => {
    galaxiaBtn.style.transform =
      "perspective(600px) rotateX(0deg) rotateY(0deg) scale(1)";
  });

  galaxiaBtn.addEventListener("mouseenter", () => {

    if(somHover){
      somHover.currentTime = 0;
      somHover.play().catch(()=>{});
    }

    for (let i = 0; i < 15; i++) {

      const estrela = document.createElement("span");
      estrela.style.position = "absolute";
      estrela.style.width = "4px";
      estrela.style.height = "4px";
      estrela.style.background = "white";
      estrela.style.borderRadius = "50%";
      estrela.style.left = "50%";
      estrela.style.top = "50%";
      estrela.style.pointerEvents = "none";

      galaxiaBtn.appendChild(estrela);

      const angle = Math.random() * 2 * Math.PI;
      const distance = Math.random() * 60 + 30;

      estrela.animate(
        [
          { transform: "translate(-50%,-50%) scale(1)", opacity: 1 },
          {
            transform: `translate(${Math.cos(angle) * distance}px,
            ${Math.sin(angle) * distance}px) scale(0)`,
            opacity: 0,
          },
        ],
        {
          duration: 800,
          easing: "ease-out",
        }
      );

      setTimeout(() => estrela.remove(), 800);
    }

  });

  galaxiaBtn.addEventListener("click", () => {
    if(somClick){
      somClick.currentTime = 0;
      somClick.play().catch(()=>{});
    }
  });

}

const pergaminhoBtn = document.querySelector(".pergaminho");
const somPergaminho = document.getElementById("somPergaminho");

if(pergaminhoBtn){

  pergaminhoBtn.addEventListener("mouseenter", ()=>{
    if(somPergaminho){
      somPergaminho.currentTime = 0;
      somPergaminho.play().catch(()=>{});
    }
  });

  pergaminhoBtn.addEventListener("click", ()=>{
    document.body.style.transition = "1s";
    document.body.style.background =
      "radial-gradient(circle at center, #3b2f2f, #1c1b1b)";
  });

}

const momentosBtn = document.querySelector(".momentos");
const somCamera = document.getElementById("somCamera");

if(momentosBtn){

  momentosBtn.addEventListener("click", ()=>{

    if(somCamera){
      somCamera.currentTime = 0;
      somCamera.play().catch(()=>{});
    }

    if(navigator.vibrate){
      navigator.vibrate(100);
    }

    const overlay = document.createElement("div");
    overlay.className = "slide-overlay";
    document.body.appendChild(overlay);

    const imagens = [
      "Fotofofa.jpeg",
      "Minecraft.jpeg",
      "Arremaria.jpeg"
    ];

    let index = 0;
    const img = document.createElement("img");
    overlay.appendChild(img);

    overlay.animate(
      [{opacity:0},{opacity:1}],
      {duration:300, fill:"forwards"}
    );

    const interval = setInterval(()=>{

      img.src = imagens[index];
      index++;

      if(index >= imagens.length){

        clearInterval(interval);

        setTimeout(()=>{

          overlay.remove();

          const page = document.createElement("div");
          page.className = "page-transition";
          document.body.appendChild(page);

          page.style.animation = "virarPagina 0.6s forwards";

        },300);
      }

    },250);

  });

}

const surpresaBtn = document.querySelector(".surpresa");
const somFinal = document.getElementById("somFinal");

if(surpresaBtn){

  surpresaBtn.addEventListener("click", ()=>{

    const overlay = document.createElement("div");
    overlay.className = "revelacao-overlay";
    document.body.appendChild(overlay);

    overlay.animate(
      [{opacity:0},{opacity:1}],
      {duration:800, fill:"forwards"}
    );

    if(somFinal){
      somFinal.currentTime = 0;
      somFinal.play().catch(()=>{});
    }

    const coracao = document.createElement("div");
    coracao.className = "revelacao-coracao";
    coracao.textContent = "🩵";
    overlay.appendChild(coracao);

    const nome = document.createElement("div");
    nome.className = "nome-revelado";
    nome.textContent = "Kamilly";
    overlay.appendChild(nome);

    setTimeout(()=>{
      nome.animate([{opacity:0},{opacity:1}],{
        duration:1000,
        fill:"forwards"
      });
    },700);

    const frase = document.createElement("div");
    frase.className = "frase-digitando";
    overlay.appendChild(frase);

    const texto = "Te amo mais que tudo!";
    let i = 0;

    setTimeout(()=>{
      const digitar = setInterval(()=>{
        frase.textContent += texto[i];
        i++;
        if(i >= texto.length){
          clearInterval(digitar);

          overlay.classList.add("tremer");

          for(let j=0;j<60;j++){

            const p = document.createElement("div");
            p.className = "particula";
            p.style.left = "50%";
            p.style.top = "50%";
            overlay.appendChild(p);

            const angle = Math.random()*2*Math.PI;
            const distance = Math.random()*400 + 100;

            p.animate(
              [
                { transform:"translate(-50%,-50%) scale(1)", opacity:1 },
                {
                  transform:`translate(${Math.cos(angle)*distance}px,
                  ${Math.sin(angle)*distance}px) scale(0)`,
                  opacity:0
                }
              ],
              {
                duration:1500,
                easing:"ease-out"
              }
            );

            setTimeout(()=>p.remove(),1500);
          }

          setTimeout(()=>{
            const branco = document.createElement("div");
            branco.className = "fade-branco";
            document.body.appendChild(branco);

            branco.animate(
              [{opacity:0},{opacity:1}],
              {duration:800, fill:"forwards"}
            );

          },800);

        }
      },50);
    },1400);

  });

}

if(surpresaBtn){

  surpresaBtn.addEventListener("mouseenter", ()=>{

    for(let i=0;i<20;i++){

      const p = document.createElement("span");
      p.className = "particula-hover";
      p.style.left = "50%";
      p.style.top = "50%";

      surpresaBtn.appendChild(p);

      const angle = Math.random()*2*Math.PI;
      const distance = Math.random()*80 + 20;

      p.animate(
        [
          { transform:"translate(-50%,-50%) scale(1)", opacity:1 },
          {
            transform:`translate(${Math.cos(angle)*distance}px,
            ${Math.sin(angle)*distance}px) scale(0)`,
            opacity:0
          }
        ],
        {
          duration:800,
          easing:"ease-out"
        }
      );

      setTimeout(()=>p.remove(),800);
    }

  });

}

const camada = document.createElement("div");
camada.className = "fundo-particulas";
document.body.appendChild(camada);

for(let i=0;i<80;i++){

  const p = document.createElement("span");

  p.style.left = Math.random()*100 + "vw";
  p.style.top = Math.random()*100 + "vh";

  camada.appendChild(p);

  const duracao = 10000 + Math.random()*10000;

  p.animate(
    [
      { transform:"translateY(0px)", opacity:0.6 },
      { transform:"translateY(-200px)", opacity:0 }
    ],
    {
      duration:duracao,
      iterations:Infinity
    }
  );
}

const estrelas = document.querySelectorAll(".estrela");
const somEstrela = document.getElementById("somEstrela");

estrelas.forEach(estrela => {

  estrela.addEventListener("click", () => {

    if(somEstrela){
      somEstrela.currentTime = 0;
      somEstrela.play().catch(()=>{});
    }

  });

});
