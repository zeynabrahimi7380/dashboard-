document.addEventListener("DOMContentLoaded", function () {

    let users = [
      { name: "علی رضایی", email: "ali@email.com", status: "فعال" },
      { name: "مریم احمدی", email: "maryam@email.com", status: "غیرفعال" }
    ];
  
    const table = document.getElementById("userTable");
    const userCount = document.getElementById("userCount");
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const statusInput = document.getElementById("status");
    const addBtn = document.getElementById("addBtn");
  
    function renderUsers() {
      table.innerHTML = "";
  
      users.forEach((user, index) => {
        table.innerHTML += ` 
          <tr>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.status}</td>
            <td>
              <button onclick="deleteUser(${index})">❌ حذف</button>
            </td>
          </tr>
        `;
      });
  
      userCount.textContent = users.length;
    }
  
    window.deleteUser = function (index) {
      users.splice(index, 1);
      renderUsers();
    };
  
    function addUser() {
      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const status = statusInput.value;
  
      if (name === "" || email === "") {
        alert("لطفاً همه فیلدها را پر کنید");
        return;
      }
  
      users.push({ name, email, status });
  
      nameInput.value = "";
      emailInput.value = "";
  
      renderUsers();
    }
  
    addBtn.addEventListener("click", addUser);
  
    renderUsers();
  });