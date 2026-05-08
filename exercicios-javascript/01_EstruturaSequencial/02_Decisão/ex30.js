const prompt = require('prompt-sync')()


console.log("--- Sistema Escolar com Exame ---");
const n1 = parseFloat(prompt("Nota 1: "));
const n2 = parseFloat(prompt("Nota 2: "));
const n3 = parseFloat(prompt("Nota 3: "));
const n4 = parseFloat(prompt("Nota 4: "));


const media = (n1 + n2 + n3 + n4) / 4;


if (media > 7) {
    
    console.log(`Média: ${media.toFixed(1)}, Aprovado`);
} 
else if (media >= 5) {
    
    console.log(`Média: ${media.toFixed(1)}, Exame`);
    

    const notaExame = parseFloat(prompt("Digite a nota do exame: "));
    const novaMedia = (media + notaExame) / 2;
    
    if (novaMedia >= 5) {
        console.log(`Nova Média: ${novaMedia.toFixed(1)}, Aprovado em Exame`);
    } else {
        console.log(`Nova Média: ${novaMedia.toFixed(1)}, Reprovado`);
    }
} 
else {
   
    console.log(`Média: ${media.toFixed(1)}, Reprovado`);
}