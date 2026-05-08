const prompt = require('prompt-sync')()

// 1. Entrada de Dados
const n1 = parseInt(prompt("Digite o primeiro número (A): "));
const n2 = parseInt(prompt("Digite o segundo número (B): "));
const n3 = parseInt(prompt("Digite o terceiro número (C): "));
const n4 = parseInt(prompt("Digite o quarto número (D): "));

// 2. Processamento e Saída das Adições
console.log("\n--- RESULTADOS DAS ADIÇÕES ---");
console.log(`${n1}+${n2} = ${n1 + n2}`);
console.log(`${n1}+${n3} = ${n1 + n3}`);
console.log(`${n1}+${n4} = ${n1 + n4}`);
console.log(`${n2}+${n3} = ${n2 + n3}`);
console.log(`${n2}+${n4} = ${n2 + n4}`);
console.log(`${n3}+${n4} = ${n3 + n4}`);

// 3. Processamento e Saída das Multiplicações
console.log("\n--- RESULTADOS DAS MULTIPLICAÇÕES ---");
console.log(`${n1}x${n2} = ${n1 * n2}`);
console.log(`${n1}x${n3} = ${n1 * n3}`);
console.log(`${n1}x${n4} = ${n1 * n4}`);
console.log(`${n2}x${n3} = ${n2 * n3}`);
console.log(`${n2}x${n4} = ${n2 * n4}`);
console.log(`${n3}x${n4} = ${n3 * n4}`);