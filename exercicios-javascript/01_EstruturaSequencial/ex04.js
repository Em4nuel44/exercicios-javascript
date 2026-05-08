const prompt = require('prompt-sync')();
console.log("--- Cálculo de Combustivel ---");
const distancia = parseFloat(prompt("Digite a distancia percorrida(Km):"));
const consumo = parseFloat(prompt("Digite o consumo do veiculo (km/l): "))
const litros = distancia / consumo;
console.log(`A quantidade de combustivel gasta na viagem é de ${litros} litros.`);