console.log("Hello World");

import {Matrix} from "./matrix.js";  // import Metrix class from matrix.js

let currentSize = 0; //! global variable

function plus_Btn() {
    const sizeInput = document.getElementById('matrixSize');
    if (sizeInput.value === `10`) {
        return alert(`กรุณากรอกขนาดเมทริกซ์ระหว่าง 2 ถึง 10`);
    }
    sizeInput.value = parseInt(sizeInput.value) + 1;
    generateMatrices();


}

function minus_Btn() {
    const sizeInput = document.getElementById('matrixSize');
    if (sizeInput.value === `2`) {
        return alert(`กรุณากรอกขนาดเมทริกซ์ระหว่าง 2 ถึง 10`);
    }
    sizeInput.value = parseInt(sizeInput.value) - 1;
    generateMatrices();


}

//? 1. สร้างช่องกรอกค่าเมทริกซ์ตามขนาด N
function generateMatrices() {
    const sizeInput = document.getElementById('matrixSize');
    const N = parseInt(sizeInput.value);

    if (N < 2 || N > 10 || isNaN(N)) {
        alert("กรุณากรอกขนาดเมทริกซ์ระหว่าง 2 ถึง 10");
        return;
    }
    currentSize = N;
    const container = document.getElementById('matricesContainer');
    container.innerHTML = ''; // ล้างเมทริกซ์เดิม

    // ฟังก์ชันช่วยสร้าง HTML สำหรับเมทริกซ์ A หรือ B
    function createMatrixHTML(prefix) {
        const N = currentSize;
        const matrixDiv = document.createElement('div');
        matrixDiv.className = 'matrix';
        matrixDiv.id = `matrix-${prefix}`;

        if (prefix === 'a') {
            matrixDiv.style.gridTemplateColumns = `repeat(${N + 1}, auto)`;
            for (let i = 1; i <= N; i++) {
                const rowNum = document.createElement('div');
                rowNum.className = 'matrix-label input-group';
                rowNum.innerHTML = `${i}.`;
                matrixDiv.appendChild(rowNum);

                for (let j = 1; j <= N; j++) {
                    const inputContainer = document.createElement('div');
                    inputContainer.className = 'input-group';

                    const label = document.createElement('div');
                    label.className = 'matrix-label';
                    label.innerHTML = `X<sub>${j} </sub>`;

                    const input = document.createElement('input');
                    input.type = 'number';
                    input.name = `${prefix}${i}${j}`;
                    input.value = 0;

                    inputContainer.appendChild(input);
                    inputContainer.appendChild(label);
                    matrixDiv.appendChild(inputContainer);
                }
            }
        } else { // For vector b
            matrixDiv.style.gridTemplateColumns = `auto`;
            for (let i = 1; i <= N; i++) {
                const inputContainer = document.createElement('div');
                inputContainer.className = 'input-group';

                const label = document.createElement('div');
                label.className = 'matrix-label';
                label.innerHTML = `C<sub>${i}</sub>`;


                const input = document.createElement('input');
                input.type = 'number';
                input.name = `${prefix}${i}1`;
                input.value = 0;

                inputContainer.appendChild(input);
                inputContainer.appendChild(label);
                matrixDiv.appendChild(inputContainer);
            }
        }

        const wrapper = document.createElement('div');
        wrapper.innerHTML = `<h3>เมทริกซ์ ${prefix.toUpperCase()}</h3>`;
        wrapper.appendChild(matrixDiv);
        return wrapper;
    }

    container.appendChild(createMatrixHTML('a'));
    container.appendChild(createMatrixHTML('b'));

    document.getElementById('results').innerHTML = '<p>พร้อมสำหรับการคำนวณแล้ว</p>';
}

//? 2. ดึงค่าเมทริกซ์จาก Form
function getMatrixValues(prefix) {
    const N = currentSize;
    let matrix = [];
    const columns = (prefix === 'a') ? N : 1;
    for (let i = 1; i <= N; i++) {
        let row = [];
        for (let j = 1; j <= columns; j++) {
            const name = `${prefix}${i}${j}`;
            // ใช้ querySelector เพื่อหา input field ด้วย name
            const input = document.querySelector(`input[name="${name}"]`);
            // ใช้ parseFloat และ || 0 เพื่อจัดการกรณีค่าว่าง
            row.push(parseFloat(input.value) || 0);
        }
        matrix.push(row);
    }
    return matrix;
}

//? show all the results of the matrix 
function showResults(matrix) {
    if (currentSize === 0) {
        alert("กรุณากด 'สร้างเมทริกซ์' ก่อน");
        return;
    }

    // แสดงผลลัพธ์
    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = ''; // Clear previous results

    // สร้าง HTML สำหรับเวกเตอร์ผลลัพธ์
    const resultMatrix = document.createElement('div');
    resultMatrix.className = 'matrix';

    //? map the matrix to show a result of the matrix
    matrix.forEach((value, index) => {
        value = isNaN(value) ? 0 : value; //? check if a value is NaN

        //? add the element to show a result of the matrix
        const result = document.createElement('span');
        result.innerHTML = `X<sub>${index + 1}</sub> = ${value.toFixed(4)}`;
        result.className = 'matrix-label';
        resultMatrix.appendChild(result);
    });

    resultsDiv.appendChild(resultMatrix);
}


//AI
function gaussElimination(matrix) {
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

function calculate() {
    const a = getMatrixValues('a');
    const b = getMatrixValues('b');

    // Create augmented matrix
    const augmentedMatrix = a.map((row, i) => [...row, b[i][0]]);
    console.log(augmentedMatrix);

    let x = gaussElimination(augmentedMatrix);
    console.log(x);
    showResults(x);
}

function initialize() {
    generateMatrices(); //? เรียกใช้ generateMatrices() เมื่อโหลดหน้าเว็บครั้งแรกด้วยค่าเริ่มต้น 3x3

    const plusBtn = document.getElementById('plus');
    const minusBtn = document.getElementById('minus');
    const createMatrix = document.getElementById('createMatrix');
    const calculateButton = document.getElementById('calculateBtn');
    const sizeInput = document.getElementById('matrixSize');

    minusBtn.addEventListener('click', minus_Btn)
    plusBtn.addEventListener('click', plus_Btn)
    createMatrix.addEventListener('click', generateMatrices);
    calculateButton.addEventListener('click', calculate);
    sizeInput.addEventListener('change', generateMatrices);
}

document.addEventListener('DOMContentLoaded', initialize);