// Script para redirecionar o formulário para o WhatsApp
document
  .getElementById("formulario")
  .addEventListener("submit", function (event) {
    event.preventDefault(); // Impede o envio padrão do formulário

    var nome = this.querySelector('input[placeholder="Nome"]').value;
    var mensagem = this.querySelector(
      'textarea[placeholder="Digite sua Mensagem"]'
    ).value;

    var numeroWhatsApp = "5561996807260"; 
    var textoMensagem = `Olá, meu nome é ${nome}. ${mensagem}`;
    var urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(
      textoMensagem
    )}`;

    window.open(urlWhatsApp, "_blank"); // Abre o WhatsApp em uma nova aba
  });
