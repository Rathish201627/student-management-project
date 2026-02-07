const API = "http://localhost:5000/students";

function loadStudents() {
  fetch(API)
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById("studentList");
      list.innerHTML = "";
      data.forEach(s => {
        list.innerHTML += `
          <li>
            ${s.name} - ${s.dept}
            <button onclick="deleteStudent(${s.id})">Delete</button>
          </li>
        `;
      });
    });
}

function addStudent() {
  const name = document.getElementById("name").value;
  const dept = document.getElementById("dept").value;

  fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      id: Date.now(),
      name,
      dept
    })
  }).then(() => loadStudents());
}

function deleteStudent(id) {
  fetch(`${API}/${id}`, { method: "DELETE" })
    .then(() => loadStudents());
}

loadStudents();
