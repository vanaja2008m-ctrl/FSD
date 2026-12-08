
const subjects = [
    {
        name: "Python",
        semester: "II",
        marks: 85
    },
    {
        name: "DBMS",
        semester: "II",
        marks: 90
    },
    {
        name: "Statistics",
        semester: "II",
        marks: 87
    },
    {
        name: "Network Security",
        semester: "II",
        marks: 80
    }
];

const table = document.getElementById("marksData");

subjects.forEach((subject, index) => {

    let percentage = (subject.marks / 100) * 100;

    let row = `
        <tr>
            <td>${index + 1}</td>
            <td>${subject.name}</td>
            <td>${subject.semester}</td>
            <td>${subject.marks}</td>
            <td>${percentage}%</td>
        </tr>
    `;

    table.innerHTML += row;

});
