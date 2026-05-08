const prompt = require('prompt-sync')();

const num1 = parseInt(prompt("Digite o 1º número: "));
const num2 = parseInt(prompt("Digite o 2º número: "));
const num3 = parseInt(prompt("Digite o 3º número: "));
const num4 = parseInt(prompt("Digite o 4º número: "));
const num5 = parseInt(prompt("Digite o 5º número: "));

let maior = num1;
let menor = num1;


if (num2 > maior) maior = num2;
if (num3 > maior) maior = num3;
if (num4 > maior) maior = num4;
if (num5 > maior) maior = num5;

if (num2 < menor) menor = num2;
if (num3 < menor) menor = num3;
if (num4 < menor) menor = num4;
if (num5 < menor) menor = num5;

console.log(`Maior valor: ${maior}, Menor valor: ${menor}`);