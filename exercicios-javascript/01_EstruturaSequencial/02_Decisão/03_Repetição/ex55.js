const prompt = require('prompt-sync')();

let somatorio = 0;
let totalValores = 0;
let media = 0;

while (true) {
    let valor = parseFloat(prompt("Digite um valor positivo (ou negativo/zero para sair): "));

    
    if (valor <= 0) {
        break; 
    }

    somatorio += valor;
    totalValores += 1;
}


if (totalValores > 0) {
    media = somatorio / totalValores;
}

console.log(`--- Resultados Finais ---`);
console.log(`Somatório: ${somatorio}`);
console.log(`Média: ${media.toFixed(2)}`);
console.log(`Total de valores lidos: ${totalValores}`);