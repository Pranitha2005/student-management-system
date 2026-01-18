const API_URL = "http://localhost:3000/students";

const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");

function loadStudents() {
  fetch(API_URL)
    .then(res => res.json())
    .then(data => {
      table.innerHTML = "";
      data.forEach(student => {
        table.innerHTML += `
          <tr>
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.course}</td>
            <td>
              <button class="delete" onclick="deleteStudent(${student.id})">
                Delete
              </button>
            </td>
          </tr>
        `;
      });
    });
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const student = {
    name: name.value,
    email: email.value,
    course: course.value
  };

  fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student)
  }).then(() => {
    form.reset();
    loadStudents();
  });
});

function deleteStudent(id) {
  fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  }).then(() => loadStudents());
}

loadStudents();
