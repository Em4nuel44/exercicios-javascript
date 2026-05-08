let termo1 = 0;
let termo2 = 1;

console.log(termo1); // 1º termo
console.log(termo2); // 2º termo

let i = 3;

while (i <= 15) {
    let proximo_termo = termo1 + termo2;
    console.log(proximo_termo);
    
    // Deslocamento de valores (o segredo da sequência)
    termo1 = termo2;
    termo2 = proximo_termo;
    
    i++;
}