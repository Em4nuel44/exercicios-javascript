const prompt = require('prompt-sync')();

let somatorio = 0;


for (let i = 1; i <= 15; i++) {
    let valorLido = parseInt(prompt(`Digite o ${i}º valor: `));
    
    
    let fatorial = 1;
    
    
    for (let j = 1; j <= valorLido; j++) {
        fatorial = fatorial * j;
    }
    
  
    somatorio = somatorio + fatorial;
}

console.log(`Somatório da fatorial de cada valor lido: ${somatorio}`);