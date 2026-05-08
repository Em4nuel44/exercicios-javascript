const prompt = require('prompt-sync')();
const n1 = Number(prompt("Digite um numero inteiro: "));
const n2 = Number(prompt("Digite outro numero inteiro: "));
const n3 = Number(prompt("Digite mais um numero inteiro: "));
const n4 = Number(prompt("DIgite o ultimo numero inteiro: "));
const soma = n2 + n4
const produto = n1 * n3
console.log(`a soma e produto são respectivamente: ${soma} e ${produto}`)