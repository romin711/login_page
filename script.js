// script.js
function validateLogin() {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
  
    if (!email || !password) {
      alert("Please fill in all fields.");
      return false;
    }
  
    // Simulate login success
    alert("Login successful!");
    return false; // Prevent actual form submission for demo
  }
  