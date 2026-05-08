const prompt = require('prompt-sync')();

const numero = parseInt(prompt("Digite o número para ver a tabuada: "));
let multiplicador = 1;

while (multiplicador <= 10) {
    let produto = numero * multiplicador;
    console.log(`${numero} x ${multiplicador} = ${produto}`);
    
    // Importante: aumenta o multiplicador para não travar o código em loop infinito
    multiplicador++; 
}