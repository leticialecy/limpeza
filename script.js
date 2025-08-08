function comprar(produto) {
    alert(`Você escolheu comprar: ${produto}\nEntre em contato para finalizar o pedido.`);
}

document.getElementById("form-contato").addEventListener("submit", function(event) {
    event.preventDefault();
    alert("Obrigado pelo contato! Em breve responderemos sua mensagem.");
    this.reset();
});