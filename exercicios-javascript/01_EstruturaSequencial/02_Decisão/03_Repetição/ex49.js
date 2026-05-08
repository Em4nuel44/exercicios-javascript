const prompt = require('prompt-sync')();

const base = parseInt(prompt("Digite o valor da base: "));
const expoente = parseInt(prompt("Digite o valor do expoente: "));

let potencia = base;


for (let i = 1; i < expoente; i++) {
    potencia = potencia * base;
}


if (expoente === 0) {
    potencia = 1;
}

console.log(`${base} elevado a ${expoente} = ${potencia}`);