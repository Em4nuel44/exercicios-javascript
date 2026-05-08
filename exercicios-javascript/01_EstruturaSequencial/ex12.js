const prompt = require('prompt-sync')();
const real = Number(prompt("Digite um valor em real: "));
const dolar = real / 5.60
console.log(`o valor em dolar é: ${dolar} `) 