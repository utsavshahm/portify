// Global variables
let resumeData = {};
let experienceCount = 0;
let educationCount = 0;
let projectCount = 0;
let achievementCount = 0;

let demo_data = {
  name: "Utsav Shah",
  email: "shah.manojbhai.22031@iitgoa.ac.in",
  phone: "+91 7069115433",
  linkedin: "https://www.linkedin.com/in/shahutsavm",
  github: "https://github.com/utsavshahm",
  other_links: {
    codechef: "https://www.codechef.com/users/shahutsavm",
    leetcode: "https://leetcode.com/u/shah_utsav/",
    codeforces: "https://codeforces.com/profile/utsavshahm",
    portfolio: "https://utsavshah.vercel.app",
  },
  education: [
    {
      degree: "BTech, Computer Science and Engineering",
      institution: "Indian Institute of Technology Goa",
      year: "2022 – Present",
    },
    {
      degree: "Class 12, GSEB",
      institution: "Navkar Public School, Ahmedabad",
      year: "2021 – 2022",
    },
    {
      degree: "Class 10, GSEB",
      institution: "SKM School, Kodinar, Gujarat",
      year: "2019 – 2020",
    },
  ],
  experience: [
    {
      company: "Cognam",
      role: "Software Engineer Trainee",
      duration: "(May’25 – July’25)",
      description:
        "• Fine-tuned a local LLM using the MLX library for code generation in Blended, achieving 80%+ accuracy on internal test cases.\n• Trained a chatbot-style system by fine-tuning the LLM on documentation-based Q&A pairs, with dataset augmentation via para-phrasing.\n• Built a RAG pipeline using LangChain over the same documentation to enable dynamic, context-aware responses.\n• Conducted a comparative evaluation between the fine-tuned model and the RAG-based system to assess performance, accuracy, and reliability.",
      certificate: null,
    },
    {
      company: "Webanav",
      role: "Fullstack Developer Intern",
      duration: "(Mar’24 – Jun’24)",
      description:
        "• Designed and implemented an Analytics Dashboard feature, enabling real-time progress updates for users by developing REST APIs and integrating them with frontend.\n• Utilised socket technology to track user activity dynamically, extracting actionable data for analysis and report generation.\n• Implemented image uploading functionality via AWS S3 Bucket, ensuring seamless data management.\n• Utilized NextJS and a diverse tech stack including React, Node.js, Express, MySQL, and Prisma for website development.\n• Contributed effectively within a 5-member team to deliver impactful products, demonstrating strong teamwork and collaboration skills.",
      certificate:
        "https://drive.google.com/file/d/1bx9IMO6J82FXf6Da4nycAU9Qj9Nw98XY/view?usp=sharing",
    },
  ],
  projects: [
    {
      title: "TypeIT : A Typing Website",
      description:
        "• Developed a functional and interactive website for real-time typing tests.\n• Implemented multiple features including a dedicated user dashboard, precise test analysis, real-time typing speed data, and var-ious test time limits.\n• Utilized React JS and Material UI for the user interface, Node JS and Express for server-side operations, MongoDB for database management, and Redux for state management.",
      link: "https://my-typeit.vercel.app",
    },
    {
      title: "CPU Scheduling Algorithm Visualizer",
      description:
        "• Developed a web-based visualizer for CPU scheduling algorithms including Round Robin, FCFS, SJF, and MLFQ.\n• Designed a dynamic MLFQ configuration allowing users to customize queue count and assign FCFS or RR to each queue.\n• Enabled user-defined process timings, dynamically generating Gantt charts for visual clarity.\n• Provided detailed scheduling analysis including Turnaround Time, Completion Time, and Waiting Time for each process.",
      link: "https://cpu-algorithms-visualiser.vercel.app/",
    },
    {
      title: "Single Digit Classification using Neural Networks",
      description:
        "• Developed a neural network model from scratch for single-digit classification, implementing forward and backward propagation without using any external libraries.\n• Achieved an accuracy of 83% with relu activation function and 87% with tanh activation function on the classification task.\n• Learned core concepts and math behind working of neural networks.",
      link: "https://github.com/utsavshahm/single-digit-classification",
    },
  ],
  skills: [
    "C/C++",
    "Python",
    "JavaScript",
    "HTML",
    "CSS",
    "Node. JS",
    "Express. JS",
    "React JS",
    "Redux",
    "Next JS",
    "MongoDB",
    "AWS S3",
    "Bash",
    "Haskell",
    "Object Oriented Programming (OOPS)",
    "Data Structures and Algorithms",
    "Artificial Intelligence",
    "Probability and Statistics",
    "Discrete Mathematics",
    "Digital System Design",
    "Computer Networks",
    "Computer Architecture",
    "Machine Learning",
    "Compilers",
    "Number Theory",
  ],
  achievements: [
    "Our team NUKE secured Rank 58 at ICPC Chennai Regionals’ 25",
    "Our team UKO, was selected as one of the 19 finalists out of over 420 participating teams in the CyberHackathon organized by the Thoothukudi Police Department.",
    "Secured 3384 Rank in JEE Advanced 2022 among over 150,000 shortlisted candidates.",
  ],
};

// Initialize page
function showError(error) {
  console.log("Error : ", error);
}
document.addEventListener("DOMContentLoaded", function () {
  // Check if we have data in sessionStorage first
  const storedData = localStorage.getItem("resumeData");
  console.log(storedData);

  if (storedData) {
    try {
      const data = JSON.parse(storedData);
      resumeData = data;
      populateForm(data);
      // showLoading(false);
    } catch (error) {
      console.error("Error parsing stored resume data:", error);
      showError("Error loading resume data. Please try uploading again.");
    }
  } else {
    // No data found
    showError(
      "No resume data found. Please go back and upload your resume again. Using demo data"
    );
    resumeData = demo_data;
    populateForm(resumeData);
    // showLoading(false);
  }
});

// Populate form with parsed data
function populateForm(data) {
  // Personal Information
  // console.log("populate data")
  document.getElementById("form-container").style.display = "block";
  document.getElementById("fullName").value = data.name || "";
  document.getElementById("email").value = data.email || "";
  document.getElementById("phone").value = data.phone || "";
  document.getElementById("location").value = data.location || "";
  document.getElementById("linkedin").value = data.linkedin || "";
  document.getElementById("website").value = data.other_links?.portfolio || "";
  document.getElementById("github").value = data.github || "";

  // Professional Summary (if available)
  document.getElementById("summary").value = data.summary || "";

  // Skills
  if (data.skills && Array.isArray(data.skills)) {
    document.getElementById("skills").value = data.skills.join(", ");
  }

  // Experience
  if (data.experience && Array.isArray(data.experience)) {
    data.experience.forEach((exp) => addExperience(exp));
  }

  // Education
  if (data.education && Array.isArray(data.education)) {
    data.education.forEach((edu) => addEducation(edu));
  }

  // Projects
  if (data.projects && Array.isArray(data.projects)) {
    data.projects.forEach((project) => addProject(project));
  }

  // Achievements
  if (data.achievements && Array.isArray(data.achievements)) {
    data.achievements.forEach((achievement) =>
      addAchievement(achievement)
    );
  }
}

// Add experience item
function addExperience(data = {}) {
  experienceCount++;
  const container = document.getElementById("experience-list");
  const item = document.createElement("div");
  item.className = "list-item";
  item.innerHTML = `
        <div class="list-item-header">
            <div class="list-item-title">Experience #${experienceCount}</div>
            <button type="button" class="remove-btn" onclick="removeItem(this)">Remove</button>
        </div>
        <div class="form-grid">
            <div class="form-group">
                <label class="form-label">Company</label>
                <input type="text" class="form-input" value="${
                  data.company || ""
                }" placeholder="Company Name">
            </div>
            <div class="form-group">
                <label class="form-label">Position</label>
                <input type="text" class="form-input" value="${
                  data.role || ""
                }" placeholder="Job Title">
            </div>
            <div class="form-group">
                <label class="form-label">Duration</label>
                <input type="text" class="form-input" value="${
                  data.duration || ""
                }" placeholder="Jan 2020 - Dec 2022">
            </div>
            <div class="form-group">
                <label class="form-label">Certificate/Link</label>
                <input type="url" class="form-input" value="${
                  data.certificate || ""
                }" placeholder="https://...">
            </div>
            <div class="form-group full-width">
                <label class="form-label">Description</label>
                <textarea class="form-input form-textarea" placeholder="Describe your responsibilities and achievements...">${
                  data.description || ""
                }</textarea>
            </div>
        </div>
    `;
  container.appendChild(item);
}

// Add education item
function addEducation(data = {}) {
  educationCount++;
  const container = document.getElementById("education-list");
  const item = document.createElement("div");
  item.className = "list-item";
  item.innerHTML = `
        <div class="list-item-header">
            <div class="list-item-title">Education #${educationCount}</div>
            <button type="button" class="remove-btn" onclick="removeItem(this)">Remove</button>
        </div>
        <div class="form-grid">
            <div class="form-group">
                <label class="form-label">Degree</label>
                <input type="text" class="form-input" value="${
                  data.degree || ""
                }" placeholder="Bachelor of Science">
            </div>
            <div class="form-group">
                <label class="form-label">Institution</label>
                <input type="text" class="form-input" value="${
                  data.institution || ""
                }" placeholder="University Name">
            </div>
            <div class="form-group">
                <label class="form-label">Year</label>
                <input type="text" class="form-input" value="${
                  data.year || ""
                }" placeholder="2018 - 2022">
            </div>
            <div class="form-group">
                <label class="form-label">GPA/Grade (optional)</label>
                <input type="text" class="form-input" value="${
                  data.gpa || ""
                }" placeholder="3.8/4.0">
            </div>
        </div>
    `;
  container.appendChild(item);
}

// Add project item
function addProject(data = {}) {
  projectCount++;
  const container = document.getElementById("projects-list");
  const item = document.createElement("div");
  item.className = "list-item";
  item.innerHTML = `
        <div class="list-item-header">
            <div class="list-item-title">Project #${projectCount}</div>
            <button type="button" class="remove-btn" onclick="removeItem(this)">Remove</button>
        </div>
        <div class="form-grid">
            <div class="form-group">
                <label class="form-label">Project Title</label>
                <input type="text" class="form-input" value="${
                  data.title || ""
                }" placeholder="Project Name">
            </div>
            <div class="form-group">
                <label class="form-label">Link</label>
                <input type="url" class="form-input" value="${
                  data.link || ""
                }" placeholder="https://github.com/...">
            </div>
            <div class="form-group full-width">
                <label class="form-label">Description</label>
                <textarea class="form-input form-textarea" placeholder="Describe your project and technologies used...">${
                  data.description || ""
                }</textarea>
            </div>
        </div>
    `;
  container.appendChild(item);
}

// Add achievement item
function addAchievement(data) {
  achievementCount++;
  const container = document.getElementById("achievements-list");
  const item = document.createElement("div");
  item.className = "list-item";
  item.innerHTML = `
        <div class="list-item-header">
            <div class="list-item-title">Achievement #${achievementCount}</div>
            <button type="button" class="remove-btn" onclick="removeItem(this)">Remove</button>
        </div>
        <div class="form-group">
            <label class="form-label">Achievement</label>
            <textarea class="form-input" rows="2" placeholder="Describe your achievement...">${
              data || ""
            }</textarea>
        </div>
    `;
  container.appendChild(item);
}

// Remove item
function removeItem(button) {
  const item = button.closest(".list-item");
  item.remove();
}

// Collect form data
function collectFormData() {
  const formData = {
    name: document.getElementById("fullName").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    location: document.getElementById("location").value,
    linkedin: document.getElementById("linkedin").value,
    github: document.getElementById("github").value,
    other_links: {
      portfolio: document.getElementById("website").value,
    },
    summary: document.getElementById("summary").value,
    skills: document
      .getElementById("skills")
      .value.split(",")
      .map((s) => s.trim())
      .filter((s) => s),
    experience: [],
    education: [],
    projects: [],
    achievements: [],
  };

  // Collect experience
  document.querySelectorAll("#experience-list .list-item").forEach((item) => {
    const inputs = item.querySelectorAll(".form-input");
    formData.experience.push({
      company: inputs[0].value,
      role: inputs[1].value,
      duration: inputs[2].value,
      certificate: inputs[3].value,
      description: inputs[4].value,
    });
  });

  // Collect education
  document.querySelectorAll("#education-list .list-item").forEach((item) => {
    const inputs = item.querySelectorAll(".form-input");
    formData.education.push({
      degree: inputs[0].value,
      institution: inputs[1].value,
      year: inputs[2].value,
      gpa: inputs[3].value,
    });
  });

  // Collect projects
  document.querySelectorAll("#projects-list .list-item").forEach((item) => {
    const inputs = item.querySelectorAll(".form-input");
    formData.projects.push({
      title: inputs[0].value,
      description: inputs[2].value,
      link: inputs[1].value,
    });
  });

  // collect achivements
  document.querySelectorAll("#achievements-list .list-item").forEach((item) => {
    const inputs = item.querySelectorAll(".form-input");
    console.log(inputs);
    formData.achievements.push(inputs[0].value);
  });

  return formData;
}

function goBack() {
  window.location.href = "/";
}


function proceedToPreview() {
  const formData = collectFormData();
  window.localStorage.setItem("resumeData", JSON.stringify(formData));
  window.location.href = "/preview";
}

async function saveDraft() {
  const resumeData = JSON.parse(localStorage.getItem("resumeData"));

  try {
    const response = await fetch("/portfolio/save/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": getCookie("csrftoken"),
      },
      body: JSON.stringify({
        data: resumeData,
        template: "modern",
      }),
    });

    if (response.status === 403) {
      showToast("You are not authenticated. Please log in first.", "error");
      return;
    }

    if (!response.ok) {
      throw new Error("Failed to save draft");
    }

    const result = await response.json();
    showToast("Draft saved successfully!", "success");
    console.log("Draft ID:", result.id);

  } catch (err) {
    console.error(err);
    showToast("Error saving draft. Try again.", "error");
  }
}

