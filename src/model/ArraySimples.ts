export class Array {
    private _vetorSemDupes: (number | string)[] = [];

    constructor(vetor: (number | string)[]) {
        this._vetorSemDupes = vetor;
    }

    removeDuplicados(): (number | string)[] {
        const auxiliar: (number | string)[] = [];

        for (const i of this._vetorSemDupes) {
            if (!auxiliar.includes(i)) {
                auxiliar.push(i);
            }
        }

        return auxiliar;
    }
}