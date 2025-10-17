document.getElementById("loginForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  if (username === "Mylene Santiago" && password === "27") {
    window.location.href = "main.html";
  } else {
    alert("Access Denied 💔 Only Mylene Santiago can enter.");
  }
});
