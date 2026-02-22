// Session check
if (!localStorage.getItem("currentUser")) {
  window.location.href = "index.html";
}

function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

function saveWorkout() {
  let name = document.getElementById("workoutName").value;
  let exercises = document.getElementById("exercises").value;
  let sets = document.getElementById("sets").value;
  let reps = document.getElementById("reps").value;
  let schedule = document.getElementById("schedule").value;
  let message = document.getElementById("message");

  if (!name || !exercises || !sets || !reps || !schedule) {
    message.innerText = "Please fill all fields.";
    return;
  }

  let users = getUsers();
  let currentUser = localStorage.getItem("currentUser");

  let user = users.find(u => u.username === currentUser);

  user.workoutPlans.push({
    id: Date.now(),
    name,
    exercises,
    sets,
    reps,
    schedule,
    status: "Not Done"
  });

  saveUsers(users);

  message.innerText = "Workout saved successfully!";
}

function goBack() {
  window.location.href = "dashboard.html";
}

function goPlanning() {
  document.body.style.opacity = "0";
  setTimeout(() => {
    window.location.href = "planning.html";
  }, 300);
}