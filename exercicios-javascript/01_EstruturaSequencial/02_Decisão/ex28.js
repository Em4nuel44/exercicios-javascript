const prompt = require('prompt-sync')()


const numero = parseInt(prompt("Digite um número inteiro: "));


if (numero > 0) {
    
    console.log("Saída: Positivo");
} 
else if (numero < 0) {
    
    console.log("Saída: Negativo");
} 
else {
  
    console.log("Saída: Neutro (Zero)");
}