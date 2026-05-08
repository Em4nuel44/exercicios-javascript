const prompt = require('prompt-sync')()

// 1. Entrada de Dados
const comprimento = parseFloat(prompt("Digite o comprimento da caixa: "));
const largura = parseFloat(prompt("Digite a largura da caixa: "));
const altura = parseFloat(prompt("Digite a altura da caixa: "));

// 2. Processamento (Cálculo do Volume)
// Fórmula: volume = comprimento * largura * altura
const volume = comprimento * largura * altura;

// 3. Saída de Dados
console.log(`O volume da caixa retangular é: ${volume}`);