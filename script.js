import {Matrix} from "./matrix.js";  // import Metrix class from matrix.js

let currentSize = 0; //! global variable

//? check the size of the matrix and return false if the size is not valid and set the size to the default value
function checkSize(button){
    const sizeInput = document.getElementById('matrixSize');
    const sizeValue = parseInt(sizeInput.value);
    
    if (button === `plus` && (sizeValue >= 7 || isNaN(sizeValue)) || sizeValue > 7) {
        sizeInput.value = `7`;
        generateMatrices();
        return false;
    }
    
    if (button === `minus` && (sizeValue <= 2 || isNaN(sizeValue)) || sizeValue < 2){
        sizeInput.value = `2`;
        generateMatrices();
        return false;
    }
    
    return !isNaN(sizeValue);
}

//? plus function
function plus_Btn() {
    const sizeInput = document.getElementById('matrixSize');
    if (checkSize(`plus`)) {  
        sizeInput.value = String(parseInt(sizeInput.value) + 1) ;
        generateMatrices();
    }
}

//? minus function
function minus_Btn() {
    const sizeInput = document.getElementById('matrixSize');
    if (checkSize(`minus`)) {
        sizeInput.value = String(parseInt(sizeInput.value) - 1);
        generateMatrices();
    }
}

//? 1. สร้างช่องกรอกค่าเมทริกซ์ตามขนาด N
function generateMatrices() {
    const sizeInput = document.getElementById('matrixSize');
    const N = parseInt(sizeInput.value);

    if (!checkSize()) {
        return;
    }
    currentSize = N;
    const container = document.getElementById('matrixContainer');
    container.innerHTML = ''; // Clear previous matrix

    const matrixDiv = document.createElement('div');
    matrixDiv.className = 'matrix';
    matrixDiv.style.gridTemplateColumns = `repeat(${N + 3}, auto)`; // N columns for A, 1 for =, 1 for B
    
    for (let i = 1; i <= N; i++) {
        //? Row number label
        const rowLabel = document.createElement('div');
        rowLabel.className = 'matrix-label input-group';
        rowLabel.innerHTML = `${i}.`;
        matrixDiv.appendChild(rowLabel);
        
        for (let j = 1; j <= N; j++) {
            const inputContainer = document.createElement('div');
            inputContainer.className = 'input-group';

            const input = document.createElement('input');
            input.type = 'number';
            input.name = `a${i}${j}`;
            input.value = `0`;

            const label = document.createElement('div');
            label.className = 'matrix-label';
            label.innerHTML = `X<sub>${j}</sub>`;

            inputContainer.appendChild(input);
            inputContainer.appendChild(label);
            matrixDiv.appendChild(inputContainer);
        }

        const equals = document.createElement('div');
        equals.className = 'matrix-label';
        equals.innerHTML = '=';
        matrixDiv.appendChild(equals);

        const inputContainer = document.createElement('div');
        inputContainer.className = 'input-group';

        const input = document.createElement('input');
        input.type = 'number';
        input.name = `a${i}${N + 1}`;
        input.value = `0`;

        inputContainer.appendChild(input);
        matrixDiv.appendChild(inputContainer);
    }

    container.appendChild(matrixDiv);

    document.getElementById('results').innerHTML = '<p>พร้อมสำหรับการคำนวณแล้ว</p>';
}

//? 2. ดึงค่าเมทริกซ์จาก Form
function getMatrixValues() {
    const N = currentSize;
    let matrix = [];
    const columns = N + 1;

    for (let i = 1; i <= N; i++) {
        let row = [];
        for (let j = 1; j <= columns; j++) {
            const name = `a${i}${j}`;
            // ใช้ querySelector เพื่อหา input field ด้วย name
            const input = document.querySelector(`input[name="${name}"]`);
            // ใช้ parseFloat และ || 0 เพื่อจัดการกรณีค่าว่าง
            row.push(parseFloat(input.value) || 0);
        }
        matrix.push(row);
    }
    return matrix;
}

//! AI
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

//? show all the results of the matrix 
function showResults(matrix) {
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

//? calculate the result of the matrix
function calculate() {
    const augmentedMatrix = getMatrixValues();
    console.log(augmentedMatrix);

    let x = gaussElimination(augmentedMatrix);
    showResults(x);
}

//? initialize the document
function initialize() {
    generateMatrices(); //? เรียกใช้ generateMatrices() เมื่อโหลดหน้าเว็บครั้งแรกด้วยค่าเริ่มต้น 3x3

    const plusBtn = document.getElementById('plus');
    const minusBtn = document.getElementById('minus');
    const calculateButton = document.getElementById('calculateBtn');
    const sizeInput = document.getElementById('matrixSize');

    minusBtn.addEventListener('click', minus_Btn)
    plusBtn.addEventListener('click', plus_Btn)
    calculateButton.addEventListener('click', calculate);
    sizeInput.addEventListener('input', generateMatrices);
}

document.addEventListener('DOMContentLoaded', initialize);