import readlinesync from "readline-sync";

// Criando a Collection Array
let cores: string[] = [];

// Entrada de dados
for (let i = 0; i < 5; i++) {
    let cor = readlinesync.question("Digite uma cor: ");
    cores.push(cor);
}

// Mostrar todas as cores adicionadas
console.log("\nListar todas as cores:");
for (let cor of cores) {
    console.log(cor);
}

// Ordenar as cores em ordem crescente
cores.sort();

// Mostrar cores ordenadas
console.log("\nOrdenar as cores:");
for (let cor of cores) {
    console.log(cor);
}
