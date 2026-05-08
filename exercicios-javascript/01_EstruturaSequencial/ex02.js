const prompt = require('prompt-sync')()
const fahrenheit = parseFloat(prompt("Digite a temperatura em Fahrenheit: "));
const celsius = (fahrenheit - 32) / 1.8;
console.log(`${fahrenheit})°C equivale a ${celsius}°F`);