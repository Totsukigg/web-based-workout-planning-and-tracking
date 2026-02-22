if (!localStorage.getItem("currentUser")) {
  window.location.href = "index.html";
}

function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

function loadProgress() {
  let users = getUsers();
  let currentUser = localStorage.getItem("currentUser");
  let user = users.find(u => u.username === currentUser);

  let workouts = user.workoutPlans;

  let total = workouts.length;
  let done = workouts.filter(w => w.status === "Done").length;
  let skipped = workouts.filter(w => w.status === "Skipped").length;
  let pending = workouts.filter(w => w.status === "Not Done").length;

  let percentage = total === 0 ? 0 : Math.round((done / total) * 100);

  document.getElementById("progressData").innerHTML = `
    <p>Total Workouts: ${total}</p>
    <p>Completed: ${done}</p>
  `;

  animateProgressBar(percentage);
  renderChart(done, skipped, pending);
  calculateStreak(workouts);
}

function animateProgressBar(target) {
  let bar = document.getElementById("progressBar");
  let percentText = document.getElementById("percent");

  let current = 0;
  let interval = setInterval(() => {
    if (current >= target) {
      clearInterval(interval);
    } else {
      current++;
      bar.style.width = current + "%";
      percentText.innerText = current + "%";
    }
  }, 15);
}

function renderChart(done, skipped, pending) {
  const ctx = document.getElementById("statsChart").getContext("2d");

  new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Done", "Skipped", "Pending"],
      datasets: [{
        label: "Workout Status Count",
        data: [done, skipped, pending],
        backgroundColor: [
          "#2ecc71",
          "#e74c3c",
          "#f39c12"
        ]
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false }
      }
    }
  });
}

function calculateStreak(workouts) {
  // Simple streak logic:
  // Consecutive Done workouts from most recent

  let sorted = workouts.slice().reverse(); // latest first
  let streak = 0;

  for (let workout of sorted) {
    if (workout.status === "Done") {
      streak++;
    } else {
      break;
    }
  }

  document.getElementById("streakDisplay").innerText =
    streak + " Day(s)";
}

function goBack() {
  window.location.href = "dashboard.html";
}

loadProgress();