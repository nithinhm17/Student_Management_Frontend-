const apiUrl = "http://localhost:8080/api/students";

document.addEventListener("DOMContentLoaded", () => {
    loadStudents();

    document.getElementById("studentForm").addEventListener("submit", saveStudent);
});

// Load all students
function loadStudents() {
    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {
            const tableBody = document.getElementById("studentTableBody");
            tableBody.innerHTML = "";

            data.forEach(student => {
                const row = document.createElement("tr");

                row.innerHTML = `
                    <td>${student.id}</td>
                    <td>${student.name}</td>
                    <td>${student.email}</td>
                    <td>${student.course}</td>
                    <td>${student.age}</td>
                    <td>
                        <button class="action-btn" onclick="editStudent(${student.id})">Edit</button>
                        <button class="action-btn" onclick="deleteStudent(${student.id})">Delete</button>
                    </td>
                `;

                tableBody.appendChild(row);
            });
        });
}

// Add or Update student
function saveStudent(event) {
    event.preventDefault();

    const id = document.getElementById("studentId").value;
    const student = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        course: document.getElementById("course").value,
        age: document.getElementById("age").value
    };

    const method = id ? "PUT" : "POST";
    const url = id ? `${apiUrl}/${id}` : apiUrl;

    fetch(url, {
        method: method,
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(student)
    })
    .then(() => {
        resetForm();
        loadStudents();
    });
}

// Edit student
function editStudent(id) {
    fetch(`${apiUrl}/${id}`)
        .then(response => response.json())
        .then(student => {
            document.getElementById("studentId").value = student.id;
            document.getElementById("name").value = student.name;
            document.getElementById("email").value = student.email;
            document.getElementById("course").value = student.course;
            document.getElementById("age").value = student.age;
        });
}

// Delete student
function deleteStudent(id) {
    if (confirm("Are you sure you want to delete this student?")) {
        fetch(`${apiUrl}/${id}`, {
            method: "DELETE"
        })
        .then(() => loadStudents());
    }
}

// Reset form
function resetForm() {
    document.getElementById("studentId").value = "";
    document.getElementById("studentForm").reset();
}
