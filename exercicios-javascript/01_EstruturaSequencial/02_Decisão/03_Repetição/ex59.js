const prompt = require('prompt-sync')();


let dividendo = parseInt(prompt("Digite o valor do dividendo: "));
let divisor = parseInt(prompt("Digite o valor do divisor: "));


const dOriginal = dividendo;
const dvOriginal = divisor;


let resultado = 0;

while (dividendo >= divisor) {
    dividendo = dividendo - divisor;
    resultado = resultado + 1;
}

// 3. Saída de Dados
console.log(`\n${dOriginal} dividido por ${dvOriginal}:`);
console.log(`Resultado inteiro: ${resultado}`);
console.log(`Resto da divisão: ${dividendo}`);