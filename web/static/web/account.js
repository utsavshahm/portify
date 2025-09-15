// Form switching

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const showSignupBtn = document.getElementById("showSignup");
const showLoginBtn = document.getElementById("showLogin");
let usernameCheckTimeout;
let isUsernameAvailable = false;

showSignupBtn.addEventListener("click", () => {
  loginForm.classList.add("hidden");
  signupForm.classList.remove("hidden");
});

showLoginBtn.addEventListener("click", () => {
  signupForm.classList.add("hidden");
  loginForm.classList.remove("hidden");
});

// Username preview
// Username availability checking
const signupUsername = document.getElementById("signupUsername");
const usernamePreview = document.getElementById("usernamePreview");

async function checkUsernameAvailability(username) {
  try {
    // API call to check username availability
    // console.log("hello")
    const response = await fetch("/accounts/check-username/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": getCookie("csrftoken"), // for Django

      },
      body: JSON.stringify({ username }),
    });

    const data = await response.json();
    return data.available;
  } catch (error) {
    // For demo purposes, simulate some usernames as taken
    const takenUsernames = [
      "admin",
      "test",
      "demo",
      "user",
      "app",
      "api",
      "www",
      "mail",
      "blog",
    ];
    return !takenUsernames.includes(username.toLowerCase());
  }
}

signupUsername.addEventListener("input", (e) => {
  const username = e.target.value.trim();

  // Clear previous timeout
  clearTimeout(usernameCheckTimeout);

  if (!username) {
    usernamePreview.textContent = "";
    usernamePreview.className = "username-preview";
    isUsernameAvailable = false;
    return;
  }

  // Validate format first
  if (username.length < 4) {
    usernamePreview.textContent = "Username too short (minimum 4 characters)";
    usernamePreview.className = "username-preview taken";
    isUsernameAvailable = false;
    return;
  }

  if (username.length > 12) {
    usernamePreview.textContent = "Username too long (maximum 12 characters)";
    usernamePreview.className = "username-preview taken";
    isUsernameAvailable = false;
    return;
  }

  if (!/^[a-zA-Z0-9-]+$/.test(username)) {
    usernamePreview.textContent =
      "Invalid characters (letters, numbers, hyphens only)";
    usernamePreview.className = "username-preview taken";
    isUsernameAvailable = false;
    return;
  }

  // Show checking state
  usernamePreview.textContent = "Checking availability...";
  usernamePreview.className = "username-preview checking";
  isUsernameAvailable = false;

  // Debounce the API call
  usernameCheckTimeout = setTimeout(async () => {
    const available = await checkUsernameAvailability(username);

    if (available) {
      usernamePreview.textContent = `✓ Available! Your site: ${username}.vercel.app`;
      usernamePreview.className = "username-preview available";
      isUsernameAvailable = true;
    } else {
      usernamePreview.textContent = "✗ Username is already taken";
      usernamePreview.className = "username-preview taken";
      isUsernameAvailable = false;
    }
  }, 800); // Wait 800ms after user stops typing
});

// Username validation
signupUsername.addEventListener("input", (e) => {
  const value = e.target.value;
  const validChars = /^[a-zA-Z0-9-]*$/;

  if (!validChars.test(value)) {
    e.target.value = value.replace(/[^a-zA-Z0-9-]/g, "");
  }
});


// Form submissions
document.getElementById("loginFormEl").addEventListener("submit", async (e) => {
  e.preventDefault();
  const button = e.target.querySelector(".auth-button");
  const username = document.getElementById("loginUsername").value;
  const password = document.getElementById("loginPassword").value;

  if (!username || !password) {
    showToast("Please fill in all fields", "error");
    return;
  }

  // Add loading state
  button.classList.add("loading");
  button.disabled = true;
try {
      // Simulate API call
      const response = await fetch("/accounts/login/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRFToken": getCookie("csrftoken"), // for Django
        },
        body: JSON.stringify({ username, password }),
      });

      if (response.ok) {
        const data = await response.json();
        showToast("Welcome, back!", "success");

        // Redirect after toast
        setTimeout(() => {
          window.location.href = "/accounts/dashboard/"; // dashboard page
        }, 1500);
      } else {
        const errorData = await response.json();
        showToast(
          errorData.error || "Login failed. Please try again.",
          "error"
        );
        throw errorData; 
      }
    } catch (error) {
    showToast("Invalid credentials. Please try again.", "error");
  } finally {
    button.classList.remove("loading");
    button.disabled = false;
  }
});

document.getElementById("signupFormEl").addEventListener("submit", async (e) => {
    e.preventDefault();
    const button = e.target.querySelector(".auth-button");
    const username = document.getElementById("signupUsername").value;
    const password = document.getElementById("signupPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    // Validation
    if (!username || !password || !confirmPassword) {
      showToast("Please fill in all fields", "error");
      return;
    }

    if (!isUsernameAvailable) {
      showToast("Please choose an available username", "error");
      return;
    }

    if (password.length < 6) {
      showToast("Password must be at least 6 characters long", "error");
      return;
    }

    if (password !== confirmPassword) {
      showToast("Passwords do not match", "error");
      return;
    }

    // Add loading state
    button.classList.add("loading");
    button.disabled = true;

    try {
      // Simulate API call
      const response = await fetch("/accounts/signup/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRFToken": getCookie("csrftoken"), // for Django
        },
        body: JSON.stringify({ username, password }),
      });

      if (response.ok) {
        const data = await response.json();
        showToast("Account created successfully! Welcome!", "success");

        // Redirect after toast
        setTimeout(() => {
          window.location.href = "/"; // main page
        }, 1500);
      } else {
        const errorData = await response.json();
        showToast(
          errorData.error || "Registration failed. Please try again.",
          "error"
        );
        throw errorData; 
      }
    } catch (error) {
      showToast("Registration failed. Please try again.", "error");
    } finally {
      button.classList.remove("loading");
      button.disabled = false;
    }
  });
