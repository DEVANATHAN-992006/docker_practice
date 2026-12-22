
document.getElementById("studentForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const student = {
        name: document.getElementById("name").value.trim(),
        regno: document.getElementById("regno").value.trim(),
        department: document.getElementById("department").value,
        email: document.getElementById("email").value.trim()
    };

    let students = JSON.parse(localStorage.getItem("students")) || [];

    const exists = students.some(s => s.regno === student.regno);

    if (exists) {
        document.getElementById("message").textContent =
            "Register number already exists!";
        document.getElementById("message").style.color = "red";
        return;
    }

    students.push(student);

    localStorage.setItem("students", JSON.stringify(students));

    document.getElementById("message").textContent =
        "Student added successfully!";

    document.getElementById("studentForm").reset();
});
