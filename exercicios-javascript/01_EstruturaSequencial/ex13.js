const prompt = require('prompt-sync')();
const n1 = Number(prompt("Digite um numero inteiro: "));
const n2 = Number(prompt("Digite outro numero inteiro: "));
const n3 = Number(prompt("Digite mais um numero inteiro: "));
const quadrado = n1 * n1
const quadrado2 = n2 * n2
const quadrado3 = n3 * n3 
const resultado = quadrado + quadrado2 + quadrado3
console.log(`o valor dos 3 quadrados somados é: ${resultado} `) 