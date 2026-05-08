const prompt = require('prompt-sync')()


console.log("--- Apuração de Votos ---");
const cand1 = parseInt(prompt("Votos válidos para o candidato 1: "));
const cand2 = parseInt(prompt("Votos válidos para o candidato 2: "));
const cand3 = parseInt(prompt("Votos válidos para o candidato 3: "));
const nulos = parseInt(prompt("Quantidade de votos nulos: "));
const brancos = parseInt(prompt("Quantidade de votos em branco: "));


const totalEleitores = cand1 + cand2 + cand3 + nulos + brancos;


const percCand1 = (cand1 / totalEleitores) * 100;
const percCand2 = (cand2 / totalEleitores) * 100;
const percCand3 = (cand3 / totalEleitores) * 100;
const percNulos = (nulos / totalEleitores) * 100;
const percBrancos = (brancos / totalEleitores) * 100;


console.log(`\nTotal de eleitores: ${totalEleitores}`);
console.log("Percentual de votos válidos:");
console.log(`- Candidato 1: ${percCand1.toFixed(2)}%`);
console.log(`- Candidato 2: ${percCand2.toFixed(2)}%`);
console.log(`- Candidato 3: ${percCand3.toFixed(2)}%`);
console.log(`Percentual de votos nulos: ${percNulos.toFixed(2)}%`);
console.log(`Percentual de votos em branco: ${percBrancos.toFixed(2)}%`);
 