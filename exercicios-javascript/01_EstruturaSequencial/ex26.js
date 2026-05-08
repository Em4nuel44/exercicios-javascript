const prompt = require('prompt-sync')()

const num1 = parseInt(prompt("Digite o primeiro número inteiro: "));
const num2 = parseInt(prompt("Digite o segundo número inteiro: "));

const divisao = num1 / num2;
const resultadoQuadrado = divisao ** 2;

console.log(`O quadrado da divisão de ${num1} por ${num2} é: ${resultadoQuadrado}`);