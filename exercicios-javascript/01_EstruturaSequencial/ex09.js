const prompt = require('prompt-sync')()

// 1. Entrada de Dados
const numero = parseInt(prompt("Digite um número inteiro: "));

// 2. Processamento (Cálculo do Quadrado)
const quadrado = numero * numero; 

// 3. Saída de Dados
console.log(`O quadrado de ${numero} é ${quadrado}`);