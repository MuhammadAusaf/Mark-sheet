const table = document.getElementById("markTable");
let totalMarks = 0;
let totalObtained = 0;

for (let i = 1; i < table.rows.length - 1; i++) {
    let total = Number(table.rows[i].cells[2].innerText);
    let obtained = Number(table.rows[i].cells[3].innerText);

    let percent = (obtained / total * 100).toFixed(2);

    let grade = "";
    if (percent >= 90) grade = "A+";
    else if (percent >= 80) grade = "A";
    else if (percent >= 70) grade = "B";
    else if (percent >= 60) grade = "C";
    else if (percent >= 50) grade = "D";
    else grade = "F";

    table.rows[i].cells[4].innerText = grade;
    table.rows[i].cells[5].innerText = percent + "%";

    totalMarks += total;
    totalObtained += obtained;
}

let overallPercent = (totalObtained / totalMarks * 100).toFixed(2);

let overallGrade = "";
if (overallPercent >= 90) overallGrade = "A+";
else if (overallPercent >= 80) overallGrade = "A";
else if (overallPercent >= 70) overallGrade = "B";
else if (overallPercent >= 60) overallGrade = "C";
else if (overallPercent >= 50) overallGrade = "D";
else overallGrade = "F";

document.getElementById("totalObtained").innerText = totalObtained;
document.getElementById("overallPercent").innerText = overallPercent + "%";
document.getElementById("overallGrade").innerText = overallGrade; 