const prompt = require('prompt-sync')()

// 1. Entrada de Dados
const valorOriginal = parseFloat(prompt("Digite o valor original da prestação: "));
const mesesAtraso = parseFloat(prompt("Digite a quantidade de meses em atraso: "));
const taxaJuros = parseFloat(prompt("Digite a taxa de juros mensal: "));

// 2. Processamento (Cálculo)
// A fórmula é: valor = valor_original * (1 + (taxa_juros / 100) * meses_atraso)
const valorFinal = valorOriginal * (1 + (taxaJuros / 100) * mesesAtraso);

// 3. Saída de Dados
console.log(`O valor da prestação em atraso é de R$ ${valorFinal.toFixed(2)}`);