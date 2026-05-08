let totalGraos = BigInt(0);
let quadro = 1;

while (quadro <= 64) {
    
    let graosNoQuadro = 2n ** BigInt(quadro - 1);
    
    totalGraos += graosNoQuadro;
    quadro++;
}

console.log(`Total de grãos de trigo no tabuleiro de xadrez: ${totalGraos.toString()}`);