const prompt = require('prompt-sync')();

let somatorio = 0;
let contador = 0;


while (contador < 10) {
    let valor = parseFloat(prompt(`Digite o ${contador + 1}º valor real: `));
    
    somatorio = somatorio + valor;
    contador = contador + 1;
}


let media = somatorio / 10;

console.log(`Somatório: ${somatorio.toFixed(2)}`);
console.log(`Média: ${media.toFixed(2)}`);