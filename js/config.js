// Altere o número abaixo para atualizar todos os links de contato do site.
// Use o código do país + DDD + número, somente números. Ex.: 5588999999999
const LOJA = {
  nome: "Essência Perfumaria",
  whatsapp: "5588999999999"
};

document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  link.href = `https://wa.me/${LOJA.whatsapp}`;
  link.target = "_blank";
  link.rel = "noopener";
});
