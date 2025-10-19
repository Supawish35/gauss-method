export default class Matrix {
    #data ;

    constructor(data) {
        this.#data = data;
    }

    swapRows(row1, row2) {
        const temp = this.#data[row1];
        this.#data[row1] = this.#data[row2];
        this.#data[row2] = temp;
    }

    swapCols(col1, col2) {
        for (let i = 0; i < this.#data.length; i++) {
            const temp = this.#data[i][col1];
            this.#data[i][col1] = this.#data[i][col2];
            this.#data[i][col2] = temp;
        }
    }

    getData(row, col) {
        switch (arguments.length) {
            case 1:
                return this.#data[row];
            case 2:
                return this.#data[row][col];
            default:
                return this.#data;
        }
    }

    setData(newData, row, col) {
        switch (arguments.length) {
            case 1:
                this.#data = newData;
                break;
            case 2:
                this.#data[row] = newData;
                break;
            case 3:
                this.#data[row][col] = newData;
                break;
            default:
                throw new Error('Error invalid arguments');
        }
    }

    length() {
        return this.#data.length;
    }
}
