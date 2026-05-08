const prompt = require('prompt-sync')()


const base = parseFloat(prompt("Digite o valor da base: "));
const indice = parseFloat(prompt("Digite o valor do índice da raiz: "));
const raiz = base ** (1 / indice);

console.log(`A raiz de base ${base} com índice ${indice} é: ${raiz.toFixed(1)}`);