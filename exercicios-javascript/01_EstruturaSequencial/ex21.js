const prompt = require('prompt-sync')()

const base = parseFloat(prompt("Digite o valor da base: "));
const expoente = parseFloat(prompt("Digite o valor do expoente: "));


const potencia = base ** expoente;

console.log(`${base} elevado a ${expoente} é igual a ${potencia}`);