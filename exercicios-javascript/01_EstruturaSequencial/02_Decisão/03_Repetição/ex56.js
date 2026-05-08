
let resultado = BigInt(1);


for (let i = 1; i <= 100; i += 2) {
    
  
    for (let j = 1; j <= i; j++) {
        resultado = resultado * BigInt(j);
    }
    
    console.log(`Fatorial acumulado até o ímpar ${i}: ${resultado.toString()}`);
}

console.log("--------------------------------------------------");
console.log("Resultado final do processamento concluído.");