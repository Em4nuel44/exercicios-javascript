const prompt = require('prompt-sync')()

// 1. Entrada de Dados
let A = prompt("Digite o valor da variável A: ");
let B = prompt("Digite o valor da variável B: ");

console.log(`Antes da troca: A = ${A}, B = ${B}`);

// 2. Processamento (A Troca)
// Usamos uma variável temporária para não perder o valor original de A2
let temp = A; 
A = B;        
B = temp;     

// 3. Saída de Dados
console.log(`Após a troca: A = ${A}, B = ${B}`);