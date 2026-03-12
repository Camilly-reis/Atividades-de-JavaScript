let numeroSecreto = Math.floor(Math.random() * 20) + 1;

function verificar() {

    let chute = parseInt(document.getElementById("chute").value);
    let mensagem = document.getElementById("mensagem");

    if (isNaN(chute) || chute < 1 || chute > 20) {
        mensagem.textContent = "Por favor, insira um número válido entre 1 e 20.";
    } 
    else if (chute === numeroSecreto) {
        mensagem.textContent = "Parabéns! Você acertou o número secreto!";
    } 
    else if (chute < numeroSecreto) {
        mensagem.textContent = "Tente um número maior!";
    } 
    else {
        mensagem.textContent = "Tente um número menor!";
    }

}