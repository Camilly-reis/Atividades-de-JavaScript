let linhas = parseInt(prompt("Digte o número de linhas do triângulo: "));
for (let i = 1; i <= linhas; i++) {
    let linha = "";

    for (let j = 1; j <= i; j++) {
        linha += "* ";
    }
    console.log(linha);
}