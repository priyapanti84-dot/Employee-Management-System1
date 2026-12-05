const params = new URLSearchParams(window.location.search);
const box = document.getElementById("loginMessage");
if (params.has("error")) {
  box.textContent = "Invalid username or password. Please try again.";
  box.className = "alert alert-danger";
} else if (params.has("logout")) {
  box.textContent = "You have been logged out successfully.";
  box.className = "alert alert-success";
}
