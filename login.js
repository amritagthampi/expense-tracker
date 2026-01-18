// ===== login.js =====

// Get HTML elements
const loginBtn = document.getElementById("loginBtn");
const msg = document.getElementById("msg");

// Remove auto redirect on page load
// Instead, redirect only after login/signup success

// Login button click
loginBtn.addEventListener("click", () => {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!email || !password) {
    showMsg("Please enter email and password", "red");
    return;
  }

  loginBtn.disabled = true;
  loginBtn.innerText = "Logging in...";

  firebase.auth().signInWithEmailAndPassword(email, password)
    .then(() => {
      showMsg("Login successful 🎉", "green");

      // Redirect after short delay so user sees message
      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 1000);
    })
    .catch((error) => {
      showMsg(error.message, "red");
      loginBtn.disabled = false;
      loginBtn.innerText = "Login";
    });
});

// Signup function
function signup() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!email || !password) {
    showMsg("Please enter email and password", "red");
    return;
  }

  loginBtn.disabled = true;
  loginBtn.innerText = "Creating account...";

  firebase.auth().createUserWithEmailAndPassword(email, password)
    .then(() => {
      showMsg("Signup successful 🎉", "green");

      // Redirect after short delay so user sees message
      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 1000);
    })
    .catch((error) => {
      showMsg(error.message, "red");
      loginBtn.disabled = false;
      loginBtn.innerText = "Login";
    });
}

// Helper function to show messages
function showMsg(text, color) {
  msg.innerText = text;
  msg.style.color = color;
}


