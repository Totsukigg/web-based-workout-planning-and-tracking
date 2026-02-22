// Check session
if (!localStorage.getItem("currentUser")) {
  window.location.href = "index.html";
}

function goPlanning() {
  window.location.href = "planning.html";
}

function goTracking() {
  window.location.href = "tracking.html";
}

function goProgress() {
  window.location.href = "progress.html";
}

function logout() {
  localStorage.removeItem("currentUser");
  alert("Logout successful");
  window.location.href = "index.html";
}

function goPlanning() {
  document.body.style.opacity = "0";
  setTimeout(() => {
    window.location.href = "planning.html";
  }, 300);
}