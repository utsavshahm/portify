const uploadArea = document.getElementById("uploadArea");
const fileInput = document.getElementById("fileInput");
const uploadInitial = document.getElementById("upload-initial");
const uploadProcessing = document.getElementById("upload-processing");


// Drag and drop functionality
uploadArea.addEventListener("dragover", (e) => {
  e.preventDefault();
  uploadArea.classList.add("dragover");
});

uploadArea.addEventListener("dragleave", (e) => {
  e.preventDefault();
  uploadArea.classList.remove("dragover");
});

uploadArea.addEventListener("drop", (e) => {
  e.preventDefault();
  uploadArea.classList.remove("dragover");
  const files = e.dataTransfer.files;
  if (files.length > 0 && files[0].type === "application/pdf") {
    handleFile(files[0]);
  }
});

// Click to upload
uploadArea.addEventListener("click", () => {
  fileInput.click();
});

fileInput.addEventListener("change", (e) => {
  if (e.target.files.length > 0) {
    handleFile(e.target.files[0]);
  }
});

function handleFile(file) {
  if (file.type !== "application/pdf") {
    alert("Please upload a PDF file.");
    return;
  }

  // Show processing state
  uploadInitial.style.display = "none";
  uploadProcessing.style.display = "block";

  // Simulate processing time
  setTimeout(async () => {
    // Get the file input element

    if (!file) {
      alert("Please select a file first!");
      return;
    }

    // Build FormData to send PDF
    const formData = new FormData();
    formData.append("resume", file);

    try {
      const response = await fetch("/portfolio/upload-resume/", {
        method: "POST",
        body: formData,
        headers : {
          "X-CSRFToken": getCookie("csrftoken") ,
        }
      });

      if (!response.ok) {
        throw new Error("Failed to process resume");
      }

      const resumeData = await response.json();

      // Store parsed JSON in localStorage
      localStorage.setItem("resumeData", JSON.stringify(resumeData));

      // Redirect to review screen
      window.location.href = "/review";
    } catch (err) {
      console.error(err);
      alert("Error processing resume. Try again.");
    }
  }, 3000);
}

// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
      });
    }
  });
});
function toggleDropdown() {
  const dropdown = document.getElementById('dropdownMenu');
  const container = dropdown.parentElement.querySelector('.user-avatar-container');
  
  dropdown.classList.toggle('show');
  container.classList.toggle('active');
}

// Close dropdown when clicking outside
document.addEventListener('click', function(event) {
  const userMenu = document.querySelector('.user-menu');
  const dropdown = document.getElementById('dropdownMenu');
  const container = document.querySelector('.user-avatar-container');
  
  if (userMenu && !userMenu.contains(event.target)) {
    dropdown?.classList.remove('show');
    container?.classList.remove('active');
  }
});

// Close dropdown on escape key
document.addEventListener('keydown', function(event) {
  if (event.key === 'Escape') {
    const dropdown = document.getElementById('dropdownMenu');
    const container = document.querySelector('.user-avatar-container');
    
    dropdown?.classList.remove('show');
    container?.classList.remove('active');
  }
});

// Initialize avatar with user initials
document.addEventListener('DOMContentLoaded', function() {
  const headerAvatar = document.getElementById('headerAvatar');
  if (headerAvatar && !headerAvatar.textContent.trim()) {
    // Fallback if Django template doesn't work
    headerAvatar.textContent = 'U'; // Default initial
  }
});

