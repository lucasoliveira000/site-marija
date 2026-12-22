/* 1) Carregamento do contato: informe o número em formato internacional,
   somente números, no atributo data-phone do body. Ex.: 5585999999999 */
function carregarContato() {
  const telefone = document.body.dataset.phone || "";
  document.querySelectorAll("[data-contato]").forEach((link) => {
    if (!telefone) return;
    link.href = `https://wa.me/${telefone}`;
  });
}

/* 2) Carregamento da mensagem: personalize data-mensagem no body.
   Os links com data-mensagem-whatsapp recebem a mensagem automaticamente. */
/* 2) Carregamento da mensagem + link clicável da imagem */
function carregarMensagem() {
    const telefone = document.body.dataset.phone;

    document.querySelectorAll("[data-mensagem-whatsapp]").forEach((link) => {

        const mensagem = link.dataset.mensagem;

        // Localiza o produto
        const produto = link.closest(".product-card");

        // Busca a imagem do produto
        const imagem = produto?.querySelector(".product-image img");

        // Obtém o endereço completo da imagem
        const linkImagem = imagem
            ? new URL(imagem.getAttribute("src"), document.baseURI).href
            : "";

        // Monta a mensagem com o link separado
        const mensagemCompleta = linkImagem
            ? `${mensagem}\n\nVizualizar imagem do produto:\n${linkImagem}`
            : mensagem;

        // Gera o link do WhatsApp
        link.href = `https://wa.me/${telefone}?text=${encodeURIComponent(mensagemCompleta)}`;

    });
}

/* 3) Menu hambúrguer: abre e fecha a navegação no celular. */
function controlarMenuHamburguer() {
  const botao = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".main-nav");
  if (!botao || !menu) return;

  botao.addEventListener("click", () => {
    const aberto = menu.classList.toggle("is-open");
    botao.setAttribute("aria-expanded", String(aberto));
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("is-open");
      botao.setAttribute("aria-expanded", "false");
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  carregarContato();
  carregarMensagem();
  controlarMenuHamburguer();
});
