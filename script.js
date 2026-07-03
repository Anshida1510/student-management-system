const studentName = document.getElementById("StudentName");
const rollNumber = document.getElementById("rollNumber");
const department = document.getElementById("department");
const addStudentBtn = document.getElementById("addStudentBtn");
const studentList = document.getElementById("studentList");
const searchStudent = document.getElementById("searchStudent");
const studentCount = document.getElementById("studentCount");

let students = JSON.parse(localStorage.getItem("students")) || [];
let editingCard = null;

// Display Student Card
function displayStudent(student) {
    studentList.innerHTML += `
    <div class="student-card" data-roll="${student.roll}">
        <h3>${student.name}</h3>
        <p><strong>Roll Number:</strong> ${student.roll}</p>
        <p><strong>Department:</strong> ${student.dept}</p>

        <button class="editBtn">Edit</button>
        <button class="deleteBtn">Delete</button>
    </div>
    `;
}

// Update Student Count
function updateCount() {
    studentCount.textContent = "Total Students: " + students.length;
}

// Load Students
students.forEach(function(student) {
    displayStudent(student);
});

updateCount();

// Add / Update Student
addStudentBtn.addEventListener("click", function () {

    const name = studentName.value.trim();
    const roll = rollNumber.value.trim();
    const dept = department.value.trim();

    if (name === "" || roll === "" || dept === "") {
        alert("Please fill all the fields!");
        return;
    }

    // UPDATE STUDENT
    if (editingCard !== null) {

        editingCard.querySelector("h3").textContent = name;

        const paragraphs = editingCard.querySelectorAll("p");

        paragraphs[0].innerHTML = "<strong>Roll Number:</strong> " + roll;
        paragraphs[1].innerHTML = "<strong>Department:</strong> " + dept;

        students = students.map(function(student) {
            if (student.roll === editingCard.dataset.roll) {
                return {
                    name: name,
                    roll: roll,
                    dept: dept
                };
            }
            return student;
        });

        localStorage.setItem("students", JSON.stringify(students));

        editingCard.dataset.roll = roll;

        editingCard = null;

        addStudentBtn.textContent = "Add Student";

    } else {

        // Check Duplicate Roll Number
        const exists = students.some(function(student) {
            return student.roll === roll;
        });

        if (exists) {
            alert("Roll Number already exists!");
            return;
        }

        const student = {
            name: name,
            roll: roll,
            dept: dept
        };

        students.push(student);

        localStorage.setItem("students", JSON.stringify(students));

        displayStudent(student);

        updateCount();
    }

    studentName.value = "";
    rollNumber.value = "";
    department.value = "";
});

// Edit & Delete
document.addEventListener("click", function(event) {

    // EDIT
    if (event.target.classList.contains("editBtn")) {

        editingCard = event.target.parentElement;

        const heading = editingCard.querySelector("h3");
        const paragraphs = editingCard.querySelectorAll("p");

        studentName.value = heading.textContent;
        rollNumber.value = paragraphs[0].textContent.replace("Roll Number:", "").trim();
        department.value = paragraphs[1].textContent.replace("Department:", "").trim();

        addStudentBtn.textContent = "Update Student";
    }

    // DELETE
    if (event.target.classList.contains("deleteBtn")) {

        const card = event.target.parentElement;

        const roll = card.dataset.roll;

        students = students.filter(function(student) {
            return student.roll !== roll;
        });

        localStorage.setItem("students", JSON.stringify(students));

        card.remove();

        updateCount();
    }

});

// Search Student
searchStudent.addEventListener("keyup", function () {

    const searchValue = searchStudent.value.toLowerCase();

    const cards = document.querySelectorAll(".student-card");

    cards.forEach(function(card) {

        const name = card.querySelector("h3").textContent.toLowerCase();

        if (name.includes(searchValue)) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }

    });

});