const prompt = require('prompt-sync')();
const raio = Number(prompt("Digite o raio: "));
const area = Math.PI * raio * raio
console.log(`a area da circunferencia é: ${area}`)