import readlinesync from "readline-sync";

// Collection Array inicializada com 10 números inteiros
let numeros: number[] = [2, 5, 1, 3, 4, 9, 7, 8, 10, 6];

// Entrada de dados
let numeroProcurado: number = Number(
    readlinesync.question("Digite o número que você deseja encontrar: ")
);

let encontrado: boolean = false;

// Laço de repetição
for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] === numeroProcurado) {
        console.log(`O número ${numeroProcurado} está localizado na posição: ${i}`);
        encontrado = true;
        break;
    }
}

// Caso não encontre
if (!encontrado) {
    console.log(`O número ${numeroProcurado} não foi encontrado!`);
}
