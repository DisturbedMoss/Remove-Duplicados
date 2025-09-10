import leia = require("readline-sync");
import { Array } from "./src/model/ArraySimples";

export function main() {
    let tamanho: number = leia.questionInt("Digite o tamanho do Vetor: ");
    const vetor: (number | string)[] = [];

    for (let i: number = 0; i < tamanho; i++) {
        vetor.push(leia.question("Digite algo para a posicao[" + i + "] do Vetor: "));
    }

    const dupes = new Array(vetor);
    console.log(dupes.removeDuplicados());

}

main();