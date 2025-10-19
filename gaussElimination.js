import {Matrix} from "./matrix.js";

function matrixToHtml(matrix) {
    let html = `<div class="matrix-container">`;
    html += `<div class="matrix-container-bracket"  style="grid-template-columns: repeat(${matrix.length() + 1}, auto)">`;
    for (let i = 0; i < matrix.length(); i++) {
        for (let j = 0; j < matrix.length() + 1; j++) {
            html += `<span>${matrix.getData(i, j).toFixed(2)}</span>`;
        }
    }
    html += '</div></div>';
    return html;
}

//! AI
export function gaussElimination(matrix) {
    const m = new Matrix(matrix);
    const n = m.length();

    for (let i = 0; i < n; i++) {
        //? pivoting
        let maxRow = i;
        for (let k = i + 1; k < n; k++) {
            if (Math.abs(m.getData(k, i)) > Math.abs(m.getData(maxRow, i))) {
                maxRow = k;
            }
        }
        if (maxRow !== i) {
            m.swapRows(i, maxRow); //* swap the max row with a current row
        }

        //? using formula
        for (let j = i + 1; j < n; j++) {
            const u = m.getData(j, i) / m.getData(i, i); //* u in formula
            
            for (let k = i; k < n + 1; k++) {
                m.setData(m.getData(j, k) - u * m.getData(i, k), j, k); //* a'(j, k) = a(j, k) - u * a(i, k)
            }
            
        }
    }

    // Back substitution step
    let x = new Array(n).fill(0);
    for (let i = n - 1; i >= 0; i--) {
        let sum = 0;
        for (let j = i + 1; j < n; j++) {
            sum += m.getData(i, j) * x[j];                  //* sum = a(i, j) * x(j)
        }
        x[i] = (m.getData(i, n) - sum) / m.getData(i, i);
        //* x(i) = (a(i, n) - sum) / a(i, i) and check if a(i, i) != 0
        x[i] = Number(x[i].toFixed(6))                      //* to fix floating point precision issues
    }
    
    return x;
}