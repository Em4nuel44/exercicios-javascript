const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});
readline.question('Raio da lata (cm): ', r => {
  readline.question('Altura da lata (cm): ', h => {
    const volume = Math.PI * Math.pow(Number(r), 2) * Number(h);

    console.log(`\nO volume da lata é: ${volume.toFixed(2)} cm³`);
    
    readline.close();
  });
});