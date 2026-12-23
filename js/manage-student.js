
// Get students from localStorage
function getStudents() {
    try {
        return JSON.parse(localStorage.getItem("students")) || [];
    } catch (error) {
        return [];
    }
}

// Display students in table
function displayStudents(studentList) {

    const table = document.getElementById("studentTable");

    table.innerHTML = "";

    document.getElementById("count").textContent =
        "Total Students: " + studentList.length;

    if (studentList.length === 0) {

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 5;
        cell.textContent = "No students found";

        row.appendChild(cell);
        table.appendChild(row);

        return;
    }

    studentList.forEach(function(student) {

        const row = document.createElement("tr");

        // Student details
        const nameCell = document.createElement("td");
        nameCell.textContent = student.name;

        const regCell = document.createElement("td");
        regCell.textContent = student.regno;

        const deptCell = document.createElement("td");
        deptCell.textContent = student.department;

        const emailCell = document.createElement("td");
        emailCell.textContent = student.email;

        // Edit button
        const editButton = document.createElement("button");

        editButton.textContent = "Edit";
        editButton.className = "edit-btn";

        editButton.onclick = function() {
            editStudent(student.regno);
        };

        // Delete button
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.onclick = function() {
            deleteStudent(student.regno);
        };

        const actionCell = document.createElement("td");

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        // Add all cells to row
        row.appendChild(nameCell);
        row.appendChild(regCell);
        row.appendChild(deptCell);
        row.appendChild(emailCell);
        row.appendChild(actionCell);

        table.appendChild(row);
    });
}

// Edit student details
function editStudent(regno) {

    let students = getStudents();

    const index = students.findIndex(function(student) {
        return student.regno === regno;
    });

    if (index === -1) {
        return;
    }

    const student = students[index];

    const name = prompt("Enter Student Name:", student.name);

    if (name === null) return;

    const department = prompt(
        "Enter Department:",
        student.department
    );

    if (department === null) return;

    const email = prompt("Enter Email:", student.email);

    if (email === null) return;

    if (
        name.trim() === "" ||
        department.trim() === "" ||
        email.trim() === ""
    ) {
        alert("All fields are required!");
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        alert("Enter a valid email address!");
        return;
    }

    // Update student
    students[index].name = name.trim();
    students[index].department = department.trim();
    students[index].email = email.trim();

    // Save updated data
    localStorage.setItem("students", JSON.stringify(students));

    alert("Student updated successfully!");

    displayStudents(getFilteredStudents());
}

// Delete student details
function deleteStudent(regno) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {

        let students = getStudents();

        students = students.filter(function(student) {
            return student.regno !== regno;
        });

        localStorage.setItem(
            "students",
            JSON.stringify(students)
        );

        alert("Student deleted successfully!");

        displayStudents(getFilteredStudents());
    }
}

// Get filtered student list
function getFilteredStudents() {

    const searchValue = document
        .getElementById("search")
        .value.toLowerCase();

    const students = getStudents();

    return students.filter(function(student) {

        return (
            student.name.toLowerCase().includes(searchValue) ||
            student.regno.toLowerCase().includes(searchValue)
        );
    });
}

// Search students
document.getElementById("search").addEventListener(
    "input",
    function() {
        displayStudents(getFilteredStudents());
    }
);

// Load students when page opens
displayStudents(getStudents());
