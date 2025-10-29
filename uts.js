document.addEventListener('DOMContentLoaded', () => {

    
    const studentForm = document.getElementById('student-form');
    const tableBody = document.getElementById('student-table-body');

    let students = [
        {
            nama: "Muhammad Fazriel",
            nim: "2411102441297",
            semester: 3,
            prodi: "TI",
            email: "mfazriel889@gmail.com"
        },
        {
            nama: "Muhammad Soraya",
            nim: "2511102441297",
            semester: 1,
            prodi: "SI",
            email: "muhammadsoraya28@gmail.com"
        }
    ];

  
    function renderTable() {
        tableBody.innerHTML = '';

        students.forEach((student, index) => {
            const row = tableBody.insertRow();

            const cellNo = row.insertCell();
            const cellNama = row.insertCell();
            const cellInfo = row.insertCell();

            cellNo.textContent = index + 1; 
            cellNama.textContent = student.nama;
            
            cellInfo.innerHTML = `
                <strong>Prodi:</strong> ${student.prodi} <br>
                <strong>Semester:</strong> ${student.semester}
            `;
        });
        
        console.log("Jumlah data saat ini:", students.length);
    }

    function handleSubmit(event) {
        event.preventDefault();

        const nama = document.getElementById('nama').value;
        const nim = document.getElementById('nim').value;
        const semester = document.getElementById('semester').value;
        const prodi = document.getElementById('prodi').value;
        const email = document.getElementById('email').value;

        const newStudent = {
            nama: nama,
            nim: nim,
            semester: parseInt(semester), 
            prodi: prodi,
            email: email
        };

        console.log("Data baru ditambahkan:", newStudent);

        students.push(newStudent);

        renderTable();

        studentForm.reset();
    }

    studentForm.addEventListener('submit', handleSubmit);

    renderTable();

});