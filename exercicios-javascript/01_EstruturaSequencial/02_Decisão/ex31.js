const prompt = require('prompt-sync')()


console.log("--- Resolução de Equação de 2º Grau (ax² + bx + c = 0) ---");
const a = parseFloat(prompt("Digite o valor de a: "));
const b = parseFloat(prompt("Digite o valor de b: "));
const c = parseFloat(prompt("Digite o valor de c: "));


const delta = (b ** 2) - (4 * a * c);


if (delta >= 0) {
    
    const x1 = (-b + Math.sqrt(delta)) / (2 * a);
    const x2 = (-b - Math.sqrt(delta)) / (2 * a);
    
    console.log(`Delta: ${delta}`);
    console.log(`x1 = ${x1.toFixed(2)}, x2 = ${x2.toFixed(2)} (raízes da equação)`);
} else {
    // Se o delta for negativo, a raiz quadrada resultaria em um número imaginário
    console.log(`Delta: ${delta}`);
    console.log("Não existem raízes reais para esta equação.");
}


