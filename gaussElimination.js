import Matrix from "./matrix.js";

function matrixToHtml(matrix) {
    let html = `<span id="ex">`;
    html += `\\begin{bmatrix}\\begin{array}{` + `c`.repeat(matrix.length()) + `|c}`;
    for (let i = 0; i < matrix.length(); i++) {
        let m = matrix.getData(i);
        html += m.join(`&`) + `\\\\`;
    }
    html += `\\end{array}\\end{bmatrix}</span>`;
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
                if (k < n) {
                    solution += `a'_{${j + 1}${k + 1}} &= ${m.getData(j, k)} - \\bigg(\\frac{${m.getData(j, i)}}{${m.getData(i, i)}}\\bigg) \\times ${m.getData(i, k)} \\nonumber \\\\`
                } else {
                    solution += `c'_{${j + 1}} &= ${m.getData(j, k)} - \\bigg(\\frac{${m.getData(j, i)}}{${m.getData(i, i)}}\\bigg) \\times ${m.getData(i, k)} \\nonumber \\\\`
                }

                m.setData(m.getData(j, k) - u * m.getData(i, k), j, k); //* a'(j, k) = a(j, k) - u * a(i, k)
            }
            solution += `\\end{align}</span>`
        }
        solution += `<div>ได้เมทริกซ์แต่งเติมใหม่ คือ</div>` + matrixToHtml(m);
    }

    //? Back substitution step
    //! the last step of the algorithm
    let x = new Array(n).fill(0);
    for (let i = n - 1; i >= 0; i--) {
        let sum = 0;
        for (let j = i + 1; j < n; j++) {
            sum += m.getData(i, j) * x[j]; //* sum = a(i, j) * x(j)
        }
        x[i] = (m.getData(i, n) - sum) / m.getData(i, i);
        //* x(i) = (a(i, n) - sum) / a(i, i) and check if a(i, i) != 0
        x[i] = Number(x[i].toFixed(6)) //* to fix floating point precision issues
    }

    return [x, solution += `<hr>`];
}