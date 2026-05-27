


// ===== SCROLL SUAVE NOS LINKS =====
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        const destino = document.querySelector(this.getAttribute("href"));

        if (destino) {
            destino.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

        nav.classList.remove("ativo");
    });
});


// ===== ANIMAÇÃO AO ROLAR A PÁGINA =====
const elementosFade = document.querySelectorAll(".section-container, .card, .foto-container");

function revelarAoScroll() {
    const alturaTela = window.innerHeight;

    elementosFade.forEach(el => {
        const topo = el.getBoundingClientRect().top;

        if (topo < alturaTela - 100) {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        }
    });
}

elementosFade.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(50px)";
    el.style.transition = "all 0.8s ease";
});

window.addEventListener("scroll", revelarAoScroll);
window.addEventListener("load", revelarAoScroll);


// ===== GALERIA COM ZOOM AO CLICAR =====
const imagens = document.querySelectorAll(".galeria-grid img, .card img");

imagens.forEach(img => {
    img.addEventListener("click", () => {
        const overlay = document.createElement("div");
        overlay.classList.add("overlay-img");

        overlay.innerHTML = `
            <div class="imagem-ampliada">
                <img src="${img.src}" alt="${img.alt}">
                <span class="fechar">&times;</span>
            </div>
        `;

        document.body.appendChild(overlay);

        overlay.querySelector(".fechar").addEventListener("click", () => {
            overlay.remove();
        });

        overlay.addEventListener("click", (e) => {
            if (e.target === overlay) {
                overlay.remove();
            }
        });
    });
});


// ===== BOTÃO VOLTAR AO TOPO =====
const botaoTopo = document.createElement("button");
botaoTopo.innerHTML = "↑";
botaoTopo.classList.add("btn-topo");
document.body.appendChild(botaoTopo);

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        botaoTopo.style.display = "block";
    } else {
        botaoTopo.style.display = "none";
    }
});

botaoTopo.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// FORMULÁRIO DE PEDIDO PARA WHATSAPP
function gerarPagamento() {
    const nome = document.getElementById("nome").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const endereco = document.getElementById("endereco").value.trim();
    const tamanho = document.getElementById("tamanho").value;

    if (!nome || !telefone || !endereco) {
        alert("Preencha todos os campos para enviar seu pedido.");
        return;
    }

    const mensagem =
        `Novo Pedido I.D.R:%0A` +
        `Nome: ${nome}%0A` +
        `WhatsApp: ${telefone}%0A` +
        `Tamanho: ${tamanho}%0A` +
        `Endereço: ${endereco}`;

    // usar numero do xandi
    const numeroWhatsApp = "5511917625556";

    const link = `https://wa.me/${numeroWhatsApp}?text=${mensagem}`;

    window.open(link, "_blank");
}
