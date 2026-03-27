let students = JSON.parse(localStorage.getItem("students")) || [];

function render() {
    let table = document.getElementById("tableBody");
    table.innerHTML = "";
    students.forEach((student, index) => {
        table.innerHTML += `
        <tr>
            <td>${index + 1}</td>
            <td class="td-name">${student.name}</td>
            <td>${student.birth}</td>
            <td class="td-email">${student.email}</td>
            <td>${student.adress}</td>
            <td>
                <div class="td-actions">
                    <button class="btn btn-sm btn-edit" onclick="editStudent(${student.id})">✏ Sửa</button>
                    <button class="btn btn-sm btn-delete" onclick="deleteStudent(${student.id})">✕ Xóa</button>
                </div>
            </td>
        </tr>`;
    });
    document.getElementById("totalBadge").innerText = students.length + " nhân viên";
}

function addStudent() {
    let nameInput = document.getElementById("inputName").value.trim();
    let birthInput = document.getElementById("inputDob").value;
    let emailInput = document.getElementById("inputEmail").value.trim();
    let adressInput = document.getElementById("inputAddress").value.trim();
    if (!nameInput || !birthInput || !emailInput) {
        alert("Vui lòng nhập đầy đủ thông tin");
        return;
    }
    if (editId === null) {
        let newStudent = {
            id: students.length !== 0 ? students[students.length - 1].id + 1 : 1,
            name: nameInput,
            birth: birthInput,
            email: emailInput,
            adress: adressInput,
        };
        students.push(newStudent);
    } else {
        let index = students.findIndex(s => s.id === editId);
        students[index].name = nameInput;
        students[index].birth = birthInput;
        students[index].email = emailInput;
        students[index].adress = adressInput;

        editId = null;
        document.getElementById("btnSubmit").innerText = "Thêm nhân viên";
    }
    localStorage.setItem("students", JSON.stringify(students));
    document.getElementById("inputName").value = "";
    document.getElementById("inputDob").value = "";
    document.getElementById("inputEmail").value = "";
    document.getElementById("inputAddress").value = "";
    render();
}

function resestForm() {
    document.getElementById("inputName").value = "";
    document.getElementById("inputDob").value = "";
    document.getElementById("inputEmail").value = "";
    document.getElementById("inputAddress").value = "";
}

function deleteStudent(id) {
    let confirmDelete = confirm("Bạn có muốn xóa không?");
    if (!confirmDelete) return;
    students = students.filter(s => s.id !== id);
    localStorage.setItem("students", JSON.stringify(students));
    render();
}
function editStudent(id) {
    let student = students.find(s => s.id === id);
    document.getElementById("inputName").value = student.name;
    document.getElementById("inputDob").value = student.birth;
    document.getElementById("inputEmail").value = student.email;
    document.getElementById("inputAddress").value = student.adress;
    editId = id;
    document.getElementById("btnSubmit").innerText = "Lưu";
}

function deleteStudent(id) {
    let confirmDelete = confirm("Bạn có muốn xóa không?");
    if (!confirmDelete) return;
    students = students.filter(s => s.id !== id);
    localStorage.setItem("students", JSON.stringify(students));
    render();
}

render();