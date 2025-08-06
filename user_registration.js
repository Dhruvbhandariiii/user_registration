document.getElementById("registrationForm").addEventListener("submit", function (e) {
    e.preventDefault();
  
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const message = document.getElementById("message");
  
    if (!username || !email || !password || !confirmPassword) {
      message.textContent = "Please fill out all fields.";
      return;
    }
  
    if (password !== confirmPassword) {
      message.textContent = "Passwords do not match.";
      return;
    }
  
    // Simulate success
    message.style.color = "green";
    message.textContent = "Registration successful!";
    this.reset();
  });
  