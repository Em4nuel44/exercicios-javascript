const prompt = require('prompt-sync')();

let areaTotal = 0;
let continuar;

do {
    console.log("\n--- Cadastro de Cômodo ---");
    let nome = prompt("Nome do cômodo (ex: Sala, Cozinha): ");
    let largura = parseFloat(prompt(`Largura do(a) ${nome} (em metros): `));
    let comprimento = parseFloat(prompt(`Comprimento do(a) ${nome} (em metros): `));

    let areaComodo = largura * comprimento;
    areaTotal += areaComodo;

    console.log(`Área do(a) ${nome}: ${areaComodo.toFixed(2)}m²`);

    continuar = prompt("Deseja adicionar outro cômodo? (SIM/NÃO): ").toUpperCase();

} while (continuar === "SIM" || continuar === "S");

console.log("\n---------------------------------------");
console.log(`Área total da residência: ${areaTotal.toFixed(2)} metros quadrados.`);
console.log("---------------------------------------");