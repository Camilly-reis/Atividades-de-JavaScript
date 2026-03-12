let usuario = prompt("Escolha uma das opções: pedra, papel ou tesoura").toLowerCase();
let opcoes = ["pedra", "papel", "tesoura"];
let computador = opcoes[Math.floor(Math.random() * opcoes.length)];

if (usuario === computador) {
    alert("Empate! O computador também escolheu " + computador + ".");
}
else if ((usuario === "pedra" && computador === "tesoura") ||
         (usuario === "papel" && computador === "pedra") ||
         (usuario === "tesoura" && computador === "papel")) {
    alert("Você ganhou! O computador escolheu " + computador + ".");
}
else {
    alert("Você perdeu! O computador escolheu " + computador + ".");
}