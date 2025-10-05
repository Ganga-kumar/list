document.querySelector('.img-btn').addEventListener('click', function()
	{
		document.querySelector('.cont').classList.toggle('s-signup')
	}
);
function register() {
    let user = document.getElementById("regUser").value;
    let pass = document.getElementById("regPass").value;
    if (user && pass) {
        localStorage.setItem("user", JSON.stringify({ user, pass }));
        alert("Registered Successfully!");
        change_to_login()
    } else {
        alert("Please fill all fields");
    }
}

// Login user
function login() {
    let user = document.getElementById("loginUser").value;
    let pass = document.getElementById("loginPass").value;
    let stored = JSON.parse(localStorage.getItem("user"));
    if (stored && stored.user === user && stored.pass === pass) {
        localStorage.setItem("loggedIn", "true");
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid credentials");
    }
}
// Navigation (toggle sections)
function showSection(sectionId) {
    document.getElementById("addEmployeeSection").classList.add("hidden");
    document.getElementById("employeeListSection").classList.add("hidden");
    document.getElementById(sectionId).classList.remove("hidden");
}

// Logout
function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "index.html";
}

// Load Employees
function loadEmployees() {
    let employees = JSON.parse(localStorage.getItem("employees")) || [];
    let table = document.getElementById("employeeTable");
    if (!table) return;
    table.innerHTML = "";
    employees.forEach((emp, index) => {
        table.innerHTML += `
      <tr>
        <td class="p-2 border">${emp.id}</td>
        <td class="p-2 border">${emp.name}</td>
        <td class="p-2 border">${emp.phone}</td>
        <td class="p-2 border flex gap-2 justify-center">
          <button onclick="editEmployee(${index})" class="bg-yellow-500 text-white px-2 py-1 rounded">Edit</button>
          <button onclick="deleteEmployee(${index})" class="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
        </td>
      </tr>
    `;
    });
}

// Add Employee
function addEmployee() {
    let id = document.getElementById("empId").value.trim();
    let name = document.getElementById("empName").value.trim();
    let phone = document.getElementById("empPhone").value.trim();

    if (id && name && phone) {
        let employees = JSON.parse(localStorage.getItem("employees")) || [];

        // Prevent duplicate IDs
        if (employees.some(emp => emp.id === id)) {
            alert("Employee ID already exists. Please use a unique ID.");
            return;
        }

        employees.push({ id, name, phone });
        localStorage.setItem("employees", JSON.stringify(employees));

        // Clear input fields
        document.getElementById("empId").value = "";
        document.getElementById("empName").value = "";
        document.getElementById("empPhone").value = "";

        loadEmployees();
        showSection("employeeListSection");
    } else {
        alert("Please fill all fields (ID, Name, Phone)");
    }
}

// Edit Employee
function editEmployee(index) {
    let employees = JSON.parse(localStorage.getItem("employees")) || [];
    let newName = prompt("Edit Name:", employees[index].name);
    let newPhone = prompt("Edit Phone:", employees[index].phone);

    if (newName && newPhone) {
        employees[index].name = newName;
        employees[index].phone = newPhone;
        localStorage.setItem("employees", JSON.stringify(employees));
        loadEmployees();
    }
}

// Delete Employee
function deleteEmployee(index) {
    let employees = JSON.parse(localStorage.getItem("employees")) || [];
    if (confirm("Are you sure you want to delete this employee?")) {
        employees.splice(index, 1);
        localStorage.setItem("employees", JSON.stringify(employees));
        loadEmployees();
    }
}

// Search Employee by ID
function searchEmployee() {
    let input = document.getElementById("searchId").value.toLowerCase();
    let employees = JSON.parse(localStorage.getItem("employees")) || [];
    let table = document.getElementById("employeeTable");
    table.innerHTML = "";
    employees
        .filter(emp => emp.id.toLowerCase().includes(input))
        .forEach((emp, index) => {
            table.innerHTML += `
        <tr>
          <td class="p-2 border">${emp.id}</td>
          <td class="p-2 border">${emp.name}</td>
          <td class="p-2 border">${emp.phone}</td>
          <td class="p-2 border flex gap-2 justify-center">
            <button onclick="editEmployee(${index})" class="bg-yellow-500 text-white px-2 py-1 rounded">Edit</button>
            <button onclick="deleteEmployee(${index})" class="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
          </td>
        </tr>
      `;
        });
}
