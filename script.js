console.log("Hello World");

import {Matrix} from "./matrix.js";  // import Metrix class from matrix.js

let currentSize = 0; //! global variable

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
        let html = `<div><h3>เมทริกซ์ ${prefix.toUpperCase()}</h3><div class="matrix" id="matrix-${prefix}">`;

        // กำหนด style ให้ grid-template-columns ให้สอดคล้องกับขนาด N
        const matrixDiv = document.createElement('div');
        matrixDiv.className = 'matrix';
        matrixDiv.id = `matrix-${prefix}`;

        if (prefix === 'a') {
            matrixDiv.style.gridTemplateColumns = `repeat(${N}, 1fr)`;
            for (let i = 1; i <= N; i++) {
                for (let j = 1; j <= N; j++) {
                    // ใช้ name="a11", "b23" เป็นต้น เพื่อระบุตำแหน่ง
                    const input = document.createElement('input');
                    input.type = 'number';
                    input.name = `${prefix}${i}${j}`;
                    input.value = 0;
                    matrixDiv.appendChild(input);
                }
            }
        } else { // For vector b
            matrixDiv.style.gridTemplateColumns = `1fr`;
            for (let i = 1; i <= N; i++) {
                const input = document.createElement('input');
                input.type = 'number';
                input.name = `${prefix}${i}1`;
                input.value = 0;
                matrixDiv.appendChild(input);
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

    matrix.forEach((value, index) => {
        const label = document.createElement('span');
        label.innerHTML = `X<sub>${index + 1}</sub> =`;
        resultMatrix.appendChild(label);

        const input = document.createElement('span');
        input.innerHTML = value.toFixed(4);
        resultMatrix.appendChild(input);
    });

    resultsDiv.appendChild(resultMatrix);
}


//AI
function gaussElimination(matrix){
    const m = new Matrix(matrix);
    const n = m.length();

    for(let i = 0; i < n; i++){

        //? pivoting
        let maxRow = i;
        for(let k = i + 1; k < n; k++){
            if(Math.abs(m.getData(k, i)) > Math.abs(m.getData(maxRow, i))){
                maxRow = k;
            }
        }
        if(maxRow !== i){
            m.swapRows(i, maxRow); //* swap the max row with current row
        }

        //? using formula
        for(let j = i + 1; j < n; j++){
            const u = m.getData(j, i) / m.getData(i, i); //* u in formula
            for(let k = i; k < n + 1; k++){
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
        x[i] = (m.getData(i, n) - sum) / m.getData(i, i) ;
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

//? เรียกใช้ generateMatrices() เมื่อโหลดหน้าเว็บครั้งแรกด้วยค่าเริ่มต้น 3x3
function initialize() {
    document.addEventListener('DOMContentLoaded', generateMatrices);

    const createMatrix = document.getElementById('createMatrix');
    const calculateButton = document.getElementById('calculateBtn');

    createMatrix.addEventListener('click', generateMatrices);
    calculateButton.addEventListener('click', calculate);
}

initialize()