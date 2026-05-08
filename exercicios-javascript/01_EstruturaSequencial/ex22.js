const prompt = require('prompt-sync')()
const raio = parseFloat(prompt("Digite o valor do raio da esfera: "));
const volume = (4/3) * Math.PI * (raio ** 3);
console.log(`O volume da esfera é: ${volume.toFixed(2)}`);