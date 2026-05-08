const prompt = require('prompt-sync')();

let maior = -1;
let menor = -1;

while (true) {

    let valor = parseInt(prompt("Digite um valor positivo (ou negativo para sair): "));


    if (valor < 0) {
        break;
    }


    if (maior < valor) {
        maior = valor;
    }

    if (menor == -1 || menor > valor) {
        menor = valor;
    }
}

if (maior !== -1) {
    console.log(`\nMaior valor informado: ${maior}`);
    console.log(`Menor valor informado: ${menor}`);
} else {
    console.log("\nNenhum valor positivo foi informado.");
}