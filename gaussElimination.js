import Matrix from "./matrix.js";

function matrixToHtml(matrix) {
    let html = `<span id="ex">`;
    html += `\\begin{bmatrix}\\begin{array}{` + `c`.repeat(matrix.length()) + `|c}`;
    for (let i = 0; i < matrix.length(); i++) {
        let m = matrix.getData(i);
        m.forEach((m) => {m.toFixed(4); return m;});
        html += m.join(`&`) + `\\\\`;
    }
    return html += `\\end{array}\\end{bmatrix}</span>`;
}

//? Function that converts matrix to System of linear equations
function matrixToSLE(matrix) {
    let html = `<span id="ex">\\begin{align}`;

    for (let i = 0; i < matrix.length(); i++) {
        for (let j = i; j < matrix.length(); j++) {
            let m = matrix.getData(i, j);
            html += m + `x_{${j + 1}} `;
            if (j < matrix.length() - 1) { //? To prevent the last element from being added with a plus or minus sign
                html += (m < 0) ? `- ` : `+ `;
            }
        }
        html += `&= ${matrix.getData(i, matrix.length())} \\nonumber\\\\`;
    }

    return html += `\\end{align}</span>`;
}

//? console.log(matrixToSLE(new Matrix([[1, 2, 3, 'c'], [0, 5, 6, 'c'], [0, 0, 9, 'c']])))

function transpose(matrix, x) {
    let html = `<span id="ex">\\begin{align}`;
    const n = matrix.length();

    for (let i = n - 1; i >= 0; i--) {
        html += `x_{${i + 1}} &= \\frac{${matrix.getData(i, n)}`;

        let sumForDisplay = "";
        for (let j = i + 1; j < n; j++) {
            const value = matrix.getData(i, j);
            value.toFixed(4);
            if (value < 0) {
                sumForDisplay += ` + (${-value})(${x[j]})`;
            } else {
                sumForDisplay += ` - (${value})(${x[j]})`;
            }
        }
        html += sumForDisplay;
        html += `}{${matrix.getData(i, i)}} = ${x[i]} \\nonumber\\\\`;
    }
    html += `\\end{align}</span>`;
    return html;
}

//! AI
export default function gaussElimination(matrix) {
    const m = new Matrix(matrix);
    const n = m.length();
    let solution = ``
    let step = 1;

    //! first step of the algorithm
    solution += `<h2>ขั้นตอนการคำนวณ</h2>
                 <div><b>ขั้นตอนที่ ${step++}</b> จัดระบบสมการให้อยู่ในรูปเมทริกซ์แต่งเติม (Augmented Matrix)</div>
                <div>${matrixToHtml(m)}</div>`;

    for (let i = 0; i + 1 < n; i++) {
        //! Second step of the algorithm
        solution += `<div><b>ขั้นตอนที่ ${step++}</b> ทำการเลือกตัวหลัก (Pivoting step)</div>
        <span style="text-indent: 2.5em;">ทำการตรวจสอบสัมประสิทธิสูงสุดที่คอลัมน์ที่ ${i + 1} ของแต่ละแถวภายในเมทริกซ์ขั้นตอนที่ 1</span>`
        solution += `<span id="ex">\\begin{align} \\vert a_{${i + 1}${i + 1}} \\vert = ${m.getData(i, i)}`

        //? pivoting
        let maxRow = i;
        for (let k = i + 1; k < n; k++) {
            solution += `,~\\vert a_{${k + 1}${i + 1}} \\vert = ${m.getData(k, i)}`

            if (Math.abs(m.getData(k, i)) > Math.abs(m.getData(maxRow, i))) {
                maxRow = k;
            }
        }
        solution += `\\nonumber \\end{align}</span>`

        if (maxRow !== i) {
            m.swapRows(i, maxRow); //* swap the max row with a current row

            solution += `<div>จากการตรวจสอบพบว่า a<sub>${maxRow}${i}</sub> มีค่าสูงกว่าค่าอื่น จึงทำการสลับแถวที่ ${maxRow} ขึ้นไปแทนแถวที่ ${i + 1} จะได้เมทริกซ์แต่งเติมใหม่ คือ</div>
            <div>${matrixToHtml(m)}</div><br>`
        } else {
            solution += `<div>จากการตรวจสอบพบว่า a<sub>${maxRow + 1}${i + 1}</sub> มีค่าสูงกว่าค่าอื่น จึงใช้เมทริกซ์แต่งเติมเดิมได้</div><br><br>`
        }

        //! Third step of the algorithm
        solution += `<div><b>ขั้นตอนที่ ${step++}</b> การกำจัดสัมประสิทธิ์หรือขั้นตอนการกำจัดไปข้างหน้าโดยใช้แถวที่ ${i + 1}</div>`

        //? using formula
        for (let j = i + 1; j < n; j++) {
            solution += `<div>แถวที่ ${j + 1}</div>
            <span id="ex">\\begin{align} a'_{${j + 1}k} &= a_{${j + 1}k} - \\bigg(\\frac{a_{${i + 1}k}}{a_{${i + 1}~${i + 1}}}\\bigg) \\times a_{${i + 1}k} \\nonumber \\\\`

            const u = m.getData(j, i) / m.getData(i, i); //* u in formula
            for (let k = i; k < n + 1; k++) {
                const ajk = m.getData(j, k) - u * m.getData(i, k)
                m.setData(ajk, j, k); //* a'(j, k) = a(j, k) - u * a(i, k)

                //? Display the result
                if (k < n) {
                    solution += `a'_{${j + 1}${k + 1}} &= ${m.getData(j, k)} - \\bigg(\\frac{${m.getData(j, i)}}{${m.getData(i, i)}}\\bigg) \\times ${m.getData(i, k)} = ${ajk}\\nonumber \\\\`
                } else {
                    solution += `c'_{${j + 1}} &= ${m.getData(j, k)} - \\bigg(\\frac{${m.getData(j, i)}}{${m.getData(i, i)}}\\bigg) \\times ${m.getData(i, k)} = ${ajk}\\nonumber \\\\`
                }
            }
            solution += `\\end{align}</span>`
        }
        solution += `<div>ได้เมทริกซ์แต่งเติมใหม่ คือ</div>` + matrixToHtml(m);
    }

    //? Back substitution step
    //! the last step of the algorithm
    let x = new Array(n).fill(0);
    for (let i = n - 1; i >= 0; i--) { //* Start from the last row and work backwards
        let sum = 0;
        for (let j = i + 1; j < n; j++) { //? Find the summary first, then subtract it from the pivot
            sum += m.getData(i, j) * x[j]; //* sum = a(i, j) * x(j)
        }

        if (m.getData(i, i) !== 0) { //* check if a(i, i) != 0
            x[i] = (m.getData(i, n) - sum) / m.getData(i, i); //* x(i) = (a(i, n) - sum) / a(i, i) and
        } else {
            x[i] = NaN;
        }

        x[i] = Number(x[i].toFixed(6)) //* to fix floating point precision issues
    }

    solution += `<div><b>ขั้นตอนที่ ${step++}</b> ทำการแทนค่าย้อนกลับ (Back substitution step)</div>
    <p style="text-indent: 1.5em">ขั้นตอนนี้เป็นขั้นตอนสุดท้าย ลำดับแรกทำการจัดเมทริกซ์แต่งเติมให้อยู่ในรูปของระบบสมการเชิงเส้นจะได้</p>
    ${matrixToSLE(m)}
    <p>ลำดับต่อมาทำการหาค่าตอบจากสมการมีค่าดังนี้</p>
    ${transpose(m, x)}`;

    return [x, solution += `<hr>`]; //* return the answer and the solution with underline
}