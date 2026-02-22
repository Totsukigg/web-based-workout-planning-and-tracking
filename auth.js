// Get users from localStorage
function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

// Save users
function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

// REGISTER
function register() {
  let username = document.getElementById("regUsername").value;
  let password = document.getElementById("regPassword").value;
  let message = document.getElementById("registerMessage");

  if (username === "" || password === "") {
    message.innerText = "Please fill all fields.";
    return;
  }

  let users = getUsers();

  let userExists = users.find(u => u.username === username);

  if (userExists) {
    message.innerText = "Username already exists.";
    return;
  }

  users.push({
    username: username,
    password: password,
    workoutPlans: []
  });

  saveUsers(users);
  message.innerText = "Registration successful!";
}

// LOGIN
function login() {
  let username = document.getElementById("loginUsername").value;
  let password = document.getElementById("loginPassword").value;
  let error = document.getElementById("loginError");

  let users = getUsers();

  let validUser = users.find(u => 
    u.username === username && u.password === password
  );

  if (!validUser) {
    error.innerText = "Invalid username or password.";
    return;
  }

  localStorage.setItem("currentUser", username);
  window.location.href = "dashboard.html";
}