const prompt = require('prompt-sync')()

const pes = parseFloat(prompt("Digite a medida em pés: "));

const metros = pes * 0.3048;

console.log(`${pes} pés equivale a ${metros.toFixed(3)} metros`);