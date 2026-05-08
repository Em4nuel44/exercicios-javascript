const prompt = require('prompt-sync')()

console.log("--- Ordenação de Números ---");
const num1 = parseInt(prompt("Digite o primeiro número: "));
const num2 = parseInt(prompt("Digite o segundo número: "));
const num3 = parseInt(prompt("Digite o terceiro número: "));

const temp; 


if (num1 > num2) {
    temp = num1;
    num1 = num2;
    num2 = temp;
}


if (num1 > num3) {
    temp = num1;
    num1 = num3;
    num3 = temp;
}


if (num2 > num3) {
    temp = num2;
    num2 = num3;
    num3 = temp;
}

// 3. Saída de Dados
console.log(`Saída ordenada: ${num1}, ${num2}, ${num3}`);