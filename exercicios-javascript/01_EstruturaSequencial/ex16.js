const prompt = require('prompt-sync')();
const salario = Number(prompt("Digite o salario mensal: "));
const porcentagem = Number(prompt("Digite a porcentagem de aumento de salario: "));
const aumento = salario * (porcentagem/100);
const total = aumento + salario
console.log(`o salario total será: ${total}`);