const prompt = require('prompt-sync')();

const valor1 = parseFloat(prompt("Digite o primeiro valor: "));
const valor2 = parseFloat(prompt("Digite o segundo valor: "));
const valor3 = parseFloat(prompt("Digite o terceiro valor: "));

const soma = valor1 + valor2 + valor3;

if (soma > 100) {
    console.log(soma);
}