const prompt = require('prompt-sync')();
const n1 = Number(prompt("Digite um numero inteiro: "));
const n2 = Number(prompt("Digite outro numero inteiro: "));
const n3 = Number(prompt("Digite mais um numero inteiro: "));
const soma = n1 + n2 + n3
const resultado = soma * soma 
console.log(`O resultado é: ${resultado} `)