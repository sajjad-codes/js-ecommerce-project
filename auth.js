// Show Forms
function showLogin() {
  document.getElementById("authContainer").style.display = "block";
  document.getElementById("loginForm").style.display = "block";
  document.getElementById("signupForm").style.display = "none";
}

function showSignup() {
  document.getElementById("authContainer").style.display = "block";
  document.getElementById("signupForm").style.display = "block";
  document.getElementById("loginForm").style.display = "none";
}

// Signup
function signup() {
  const name = document.getElementById("signupName").value;
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;

  if (!name || !email || !password) {
    alert("All fields required!");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  let exist = users.find(user => user.email === email);
  if (exist) {
    alert("User already exists!");
    return;
  }

  users.push({ name, email, password });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Signup successful!");
  showLogin();
}

// Login
function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];

  let validUser = users.find(
    user => user.email === email && user.password === password
  );

  if (validUser) {
    localStorage.setItem("currentUser", JSON.stringify(validUser));
    alert("Login successful!");

    window.location.href = "products.html"; // redirect
  } else {
    alert("Invalid credentials!");
  }
}

// Logout
function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
}