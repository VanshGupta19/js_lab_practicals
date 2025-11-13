document.addEventListener('DOMContentLoaded', () => {
    
    const tableBody = document.getElementById('table-body');

    fetch('students.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok: ' + response.statusText);
            }
            return response.json();
        })
        .then(data => {
            populateTable(data);
        })
        .catch(error => {
            console.error('Error fetching data:', error);
            tableBody.innerHTML = `<tr><td colspan="4">Error loading data. Please check the console.</td></tr>`;
        });
});

function populateTable(students) {
    const tableBody = document.getElementById('table-body');
    tableBody.innerHTML = '';

    if (students.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="4">No student data found.</td></tr>`;
        return;
    }

    students.forEach(student => {
        const row = document.createElement('tr');

        // Helper function to create the grade pill class
        const gradeClass = 'grade-' + student.grade.toLowerCase().replace('+', 'plus').replace('-', 'minus');

        // Populate the row with cells
        row.innerHTML = `
            <td>${student.id || student.PRN}</td>  <td>${student.name}</td>
            <td>${student.major}</td>
            <td>
                <span class="grade-pill ${gradeClass}">${student.grade}</span>
            </td>
        `;

        tableBody.appendChild(row);
    });
}