let userData = {};
function getCookie(name) {
  let cookieValue = null;
  if (document.cookie && document.cookie !== "") {
    const cookies = document.cookie.split(";");
    for (let i = 0; i < cookies.length; i++) {
      const cookie = cookies[i].trim();
      if (cookie.substring(0, name.length + 1) === name + "=") {
        cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
        break;
      }
    }
  }
  return cookieValue;
}

// Action functions
function startBuilding() {
  showToast("Starting portfolio builder...", "success");
  // In real app: redirect to portfolio builder
  setTimeout(() => {
    window.location.href = "/";
  }, 1000);
}
function viewPortfolio(id) {
  const portfolio = userData.portfolios.find((p) => p.id === id);
  if (portfolio && portfolio.url != "") {
    showToast("Opening portfolio...", "success");
    // In real app: open portfolio URL
    setTimeout(() => {
      window.open(portfolio.url, "_blank");
    }, 500);
  }
}

function editPortfolio(id) {
  showToast("Opening editor...", "success");
  // In real app: redirect to editor with portfolio ID
  setTimeout(() => {
    window.location.href = `/editor/${id}`;
  }, 1000);
}

function continueEditing(id) {
  showToast("Continuing where you left off...", "success");
  // In real app: redirect to editor with portfolio ID
  setTimeout(() => {
    window.location.href = `/preview/${id}`;
  }, 1000);
}

function deletePortfolio(id) {
  const portfolio = userData.portfolios.find((p) => p.id === id);
  if (
    portfolio &&
    confirm(`Are you sure you want to delete "${portfolio.title}"?`)
  ) {
    showLoading(true);

    // Simulate API call
    setTimeout(() => {
      userData.portfolios = userData.portfolios.filter((p) => p.id !== id);
      setupPortfolioSection();
      showLoading(false);
      showToast("Portfolio deleted successfully", "success");
    }, 1000);
  }
}

function goToHome() {
  showToast("Going to home...", "success");
  // In real app: redirect to home page
  setTimeout(() => {
    window.location.href = "/";
  }, 1000);
}

async function logout() {
  if (confirm("Are you sure you want to logout?")) {
    // showLoading(true);
    
    await fetch("/accounts/logout/", {
        method: "POST",
        headers: { "X-CSRFToken": getCookie("csrftoken") },
    });

    showToast("Logging out...", "success");
    setTimeout(()=>{
        window.location.href = '/'
    }, 2000)
  }
}

// Initialize dashboard when page loads
document.addEventListener("DOMContentLoaded", function () {
  showLoading(true);
  fetchUserData();
  // Simulate API call delay
  setTimeout(() => {
    initializeDashboard();
    showLoading(false);
  }, 1000);
});

// Initialize dashboard with user data
function initializeDashboard() {
  setupUserProfile();
  setupPortfolioSection();
}

// Setup user profile section
function setupUserProfile() {
  const userNameElement = document.getElementById("userName");
  const avatarElement = document.getElementById("userAvatar");

  if (userNameElement) {
    userNameElement.textContent = userData.name;
  }

  if (avatarElement) {
    // Generate initials for avatar
    const initials = userData.name
      .split(" ")
      .map((name) => name.charAt(0))
      .join("")
      .toUpperCase();
    avatarElement.textContent = initials;
  }
}

// Setup portfolio section
function setupPortfolioSection() {
  const portfolioContent = document.getElementById("portfolioContent");

  if (!portfolioContent) return;

  if (userData.portfolios.length === 0) {
    portfolioContent.innerHTML = createEmptyState();
  } else {
    portfolioContent.innerHTML = createPortfolioGrid();
  }
}

// Create empty state HTML
function createEmptyState() {
  return `
        <div class="empty-state">
            <div class="empty-icon">📄</div>
            <h3 class="empty-title">No Portfolio Yet</h3>
            <p class="empty-description">
                Start building your professional portfolio to showcase your skills and experience to potential employers.
            </p>
            <button class="empty-action" onclick="startBuilding()">
                <span>✨</span> Start Building
            </button>
        </div>
    `;
}

// Create portfolio grid HTML
function createPortfolioGrid() {
  const portfolioCards = userData.portfolios
    .map((portfolio) => createPortfolioCard(portfolio))
    .join("");

  return `<div class="portfolio-grid">${portfolioCards}</div>`;
}

// Create individual portfolio card HTML
function createPortfolioCard(portfolio) {
  const isHosted = portfolio.vercel_url != "" ? true : false;
  const statusClass = isHosted ? "status-hosted" : "status-draft";
  const statusText = isHosted ? "Hosted" : "Draft";
  const statusIcon = isHosted ? "🌐" : "📝";

  let actions = "";

  if (isHosted) {
    actions = `
            <button class="action-btn btn-primary" onclick="viewPortfolio(${portfolio.id})">
                <span>👀</span> View
            </button>
            <button class="action-btn btn-secondary" onclick="editPortfolio(${portfolio.id})">
                <span>✏️</span> Edit
            </button>
            <button class="action-btn btn-danger" onclick="deletePortfolio(${portfolio.id})">
                <span>🗑️</span> Delete
            </button>
        `;
  } else {
    actions = `
            <button class="action-btn btn-primary" onclick="continueEditing(${portfolio.id})">
                <span>⚡</span> Continue Editing
            </button>
            <button class="action-btn btn-danger" onclick="deletePortfolio(${portfolio.id})">
                <span>🗑️</span> Delete
            </button>
        `;
  }

  return `
        <div class="portfolio-card">
            <div class="portfolio-header">
                <div>
                    <h4 class="portfolio-title">${portfolio.title}</h4>
                    <div class="portfolio-status ${statusClass}">
                        <span>${statusIcon}</span> ${statusText}
                    </div>
                </div>
            </div>
            <p class="portfolio-description">${portfolio.description}</p>
            <div class="portfolio-actions">
                ${actions}
            </div>
        </div>
    `;
}

// Utility functions
function showToast(message, type = "success") {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.className = `toast ${type}`;

  // Show toast
  setTimeout(() => {
    toast.classList.add("show");
  }, 100);

  // Hide toast after 3 seconds
  setTimeout(() => {
    toast.classList.remove("show");
  }, 3100);
}

function showLoading(show) {
  const overlay = document.getElementById("loadingOverlay");
  if (!overlay) return;

  if (show) {
    overlay.classList.add("show");
  } else {
    overlay.classList.remove("show");
  }
}

// Mock API functions (replace with real API calls)
async function fetchUserData() {
  // Simulate API call delay

  try {
    const response = await fetch("/accounts/get_user_data", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": getCookie("csrftoken"), // for Django
      },
    });

    if (response.ok) {
      const json = await response.json();
      userData = json.data;
      // console.log("fetched data successfully!", json)
    }
  } catch (error) {
    console.log("Cannot fetch data, error : ", error);
  }
}
async function updatePortfolio(id, data) {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      const portfolioIndex = userData.portfolios.findIndex((p) => p.id === id);
      if (portfolioIndex !== -1) {
        userData.portfolios[portfolioIndex] = {
          ...userData.portfolios[portfolioIndex],
          ...data,
        };
      }
      resolve(userData.portfolios[portfolioIndex]);
    }, 500);
  });
}

async function createPortfolio(data) {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      const newPortfolio = {
        id: Date.now(),
        isHosted: false,
        lastModified: new Date().toISOString().split("T")[0],
        ...data,
      };
      userData.portfolios.push(newPortfolio);
      resolve(newPortfolio);
    }, 500);
  });
}

// Handle browser back/forward buttons
window.addEventListener("popstate", function (event) {
  // Handle navigation state if needed
  initializeDashboard();
});

// Add some interactive enhancements
document.addEventListener("mouseover", function (e) {
  if (e.target.classList.contains("portfolio-card")) {
    e.target.style.transform = "translateY(-4px)";
  }
});

document.addEventListener("mouseout", function (e) {
  if (e.target.classList.contains("portfolio-card")) {
    e.target.style.transform = "translateY(0)";
  }
});
