if (!localStorage.getItem("currentUser")) {
  window.location.href = "index.html";
}

let currentFilter = "all";

function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

function setFilter(filter) {
  currentFilter = filter;
  loadWorkouts();
}

function loadWorkouts() {
  let users = getUsers();
  let currentUser = localStorage.getItem("currentUser");
  let user = users.find(u => u.username === currentUser);

  let container = document.getElementById("workoutList");
  container.innerHTML = "";

  let workouts = user.workoutPlans;

  if (currentFilter !== "all") {
    workouts = workouts.filter(w => w.status === currentFilter);
  }

  workouts.forEach(workout => {
    let badgeClass = "";

    if (workout.status === "Done") badgeClass = "badge-done";
    else if (workout.status === "Skipped") badgeClass = "badge-skipped";
    else badgeClass = "badge-pending";

    container.innerHTML += `
      <div class="workout-card">
        <h4>${workout.name}</h4>
        <p>${workout.exercises} - ${workout.sets} sets x ${workout.reps} reps</p>
        <p>Schedule: ${workout.schedule}</p>
        <span class="badge ${badgeClass}">${workout.status}</span>
        <br><br>
        <button onclick="updateStatus(${workout.id}, 'Done')">Done</button>
        <button onclick="updateStatus(${workout.id}, 'Skipped')">Skipped</button>
        <button class="delete-btn" onclick="deleteWorkout(${workout.id})">Delete</button>
      </div>
    `;
  });
}

function updateStatus(id, status) {
  let users = getUsers();
  let currentUser = localStorage.getItem("currentUser");
  let user = users.find(u => u.username === currentUser);

  let workout = user.workoutPlans.find(w => w.id === id);
  workout.status = status;

  saveUsers(users);
  loadWorkouts();
}

function deleteWorkout(id) {
  let users = getUsers();
  let currentUser = localStorage.getItem("currentUser");
  let user = users.find(u => u.username === currentUser);

  user.workoutPlans = user.workoutPlans.filter(w => w.id !== id);

  saveUsers(users);
  loadWorkouts();
}

function goBack() {
  window.location.href = "dashboard.html";
}

loadWorkouts();