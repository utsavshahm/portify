function showToast(message, type = "success") {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.className = `toast ${type}`;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}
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

async function logout() {
  if (confirm("Are you sure you want to logout?")) {
    // showLoading(true);
    
    await fetch("/accounts/logout/", {
        method: "POST",
        headers: { "X-CSRFToken": getCookie("csrftoken") },
    });

    window.location.href = '/'; 

    // showToast("Logging out...", "success");
  }
}