const API = "http://localhost:5000/students";

function loadStudents() {
    fetch(API)
        .then(res => res.json())
        .then(data => {
            const list = document.getElementById("studentList");
            list.innerHTML = "";
            data.forEach(s => {
                const li = document.createElement('li');
                li.className = 'student-item';
                li.innerHTML = `
          <div class="student-info">
            <strong>${escapeHtml(s.name)}</strong>
            <span>${escapeHtml(s.dept)}</span>
          </div>
          <button class="btn-delete" onclick="deleteStudent(${s.id})">Remove</button>
        `;
                list.appendChild(li);
            });
        })
        .catch(err => console.error("Error loading students:", err));
}

function addStudent() {
    const nameInput = document.getElementById("name");
    const deptInput = document.getElementById("dept");
    const name = nameInput.value.trim();
    const dept = deptInput.value.trim();

    if (!name || !dept) {
        alert("Please fill in both fields.");
        return;
    }

    fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            id: Date.now(),
            name,
            dept
        })
    }).then(() => {
        loadStudents();
        nameInput.value = "";
        deptInput.value = "";
        nameInput.focus();
    });
}

function deleteStudent(id) {
    fetch(`${API}/${id}`, { method: "DELETE" })
        .then(() => loadStudents());
}

function escapeHtml(text) {
    if (!text) return text;
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

loadStudents();
