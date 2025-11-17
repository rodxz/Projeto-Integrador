// Função que lê o texto
function lerTexto(texto) {
  const sintese = window.speechSynthesis;
  if (sintese.speaking) sintese.cancel();

  const fala = new SpeechSynthesisUtterance(texto);
  fala.lang = "pt-BR";
  fala.rate = 1;
  sintese.speak(fala);
}

// Seleciona todas as palavras e elementos de texto
document.addEventListener("DOMContentLoaded", () => {
  const elementos = document.querySelectorAll("p, h1, h2, h3, h4, h5, h6, a, label, button, li, span, div");

  elementos.forEach(el => {
    el.addEventListener("mouseenter", () => {
      el.classList.add("palavra-destacada");
      lerTexto(el.innerText);
    });
    el.addEventListener("mouseleave", () => {
      el.classList.remove("palavra-destacada");
      window.speechSynthesis.cancel();
    });
  });
});