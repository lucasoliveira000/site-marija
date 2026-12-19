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
function carregarMensagem() {
    const telefone = document.body.dataset.phone;

    document.querySelectorAll("[data-mensagem-whatsapp]").forEach((link) => {

        const mensagem = link.dataset.mensagem;

        link.href = `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;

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
