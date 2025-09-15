// Global variables for resume data
let resumeData = {};
let experienceCount = 0;
let educationCount = 0;
let projectCount = 0;
let achievementCount = 0;

// Initialize with demo data or stored data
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

// Template mapping to your HTML files
const templates = {
  modern: "/preview/modern",
};

let currentTemplate = "modern";

document.addEventListener("DOMContentLoaded", function () {
  // Check if we have data in sessionStorage first
  const storedData = localStorage.getItem("resumeData");
  console.log(storedData);

  if (storedData) {
    try {
      const data = JSON.parse(storedData);
      resumeData = data;
      populateForm(data);
      loadTemplate(currentTemplate);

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
    loadTemplate(currentTemplate);

    // showLoading(false);
  }
});

// Load template HTML file
function loadTemplate(templateName) {
  const iframe = document.getElementById("template-iframe");
  const templateUrl = templates[templateName];

  iframe.src = templateUrl;
  currentTemplate = templateName;
}

// Update preview function - called whenever form data changes
function updatePreview() {
  const currentData = collectCurrentFormData();
  localStorage.setItem('resumeData', JSON.stringify(currentData));

  const iframe = document.getElementById("template-iframe");
  iframe.src = iframe.src;
}

// Collect current form data (mix of form inputs + original data)
function collectCurrentFormData() {
  // Collect form data and format it for the template
  const formData = {
    name:
      document.getElementById("fullName")?.value ||
      resumeData.name ||
      "Your Name",
    email:
      document.getElementById("email")?.value ||
      resumeData.email ||
      "email@example.com",
    phone:
      document.getElementById("phone")?.value ||
      resumeData.phone ||
      "+1 (555) 123-4567",
    location:
      document.getElementById("location")?.value ||
      resumeData.location ||
      "City, State",
    linkedin:
      document.getElementById("linkedin")?.value || resumeData.linkedin || "",
    github: document.getElementById("github")?.value || resumeData.github || "",
    website:
      document.getElementById("website")?.value ||
      resumeData.other_links?.portfolio ||
      "",
    summary:
      document.getElementById("summary")?.value ||
      resumeData.about ||
      resumeData.summary ||
      "",
    skills: [],
    experience: resumeData.experience || [],
    education: resumeData.education || [],
    projects: resumeData.projects || [],
    achievements: resumeData.achievements || [],
    profession: resumeData.profession || "Software Developer",
  };

  console.log("==== ", formData.achievements);

  // Process skills
  const skillsText = document.getElementById("skills")?.value || "";
  if (skillsText.trim()) {
    formData.skills = skillsText
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s);
  } else if (resumeData.skills) {
    formData.skills = resumeData.skills;
  }

  // Collect dynamic experience data from form
  const experienceItems = document.querySelectorAll(
    "#experience-list .list-item"
  );
  if (experienceItems.length > 0) {
    formData.experience = [];
    experienceItems.forEach((item) => {
      const inputs = item.querySelectorAll(".form-input");
      if (inputs.length >= 5) {
        formData.experience.push({
          company: inputs[0].value,
          role: inputs[1].value,
          duration: inputs[2].value,
          certificate: inputs[3].value,
          description: inputs[4].value,
        });
      }
    });
  }

  // Collect dynamic education data from form
  const educationItems = document.querySelectorAll(
    "#education-list .list-item"
  );
  if (educationItems.length > 0) {
    formData.education = [];
    educationItems.forEach((item) => {
      const inputs = item.querySelectorAll(".form-input");
      if (inputs.length >= 4) {
        formData.education.push({
          degree: inputs[0].value,
          institution: inputs[1].value,
          year: inputs[2].value,
          gpa: inputs[3].value,
        });
      }
    });
  }

  // Collect dynamic projects data from form
  const projectItems = document.querySelectorAll("#projects-list .list-item");
  if (projectItems.length > 0) {
    formData.projects = [];
    projectItems.forEach((item) => {
      const inputs = item.querySelectorAll(".form-input");
      if (inputs.length >= 2) {
        formData.projects.push({
          title: inputs[0].value,
          link: inputs[1].value,
          description: inputs[2]?.value || "",
        });
      }
    });
  }

  // Collect dynamic achievements data from form
  const achievementItems = document.querySelectorAll(
    "#achievements-list .list-item"
  );
  if (achievementItems.length > 0) {
    formData.achievements = [];
    achievementItems.forEach((item) => {
      const inputs = item.querySelectorAll(".form-input");
      console.log(inputs);
      if (inputs.length >= 1) {
        formData.achievements.push({
          description: inputs[0]?.value || "",
        });
      }
    });
  }

  return formData;
}

// Template switching
function changeTemplate(templateName) {
  loadTemplate(templateName);

  // Update dropdown
  document.getElementById("template-select").value = templateName;
}

// Device preview switching
function setPreviewSize(size) {
  const frame = document.getElementById("preview-iframe");
  const buttons = document.querySelectorAll(".device-btn");

  buttons.forEach((btn) => btn.classList.remove("active"));
  event.target.classList.add("active");

  frame.className = "preview-iframe";
  if (size !== "desktop") {
    frame.classList.add(size);
  }
}

// Navigation functions
function goBack() {
  // Navigate back to review page or previous step
  console.log("Going back to review");
}

function deployWebsite() {
  // Deploy the website with current data and template
  console.log("Deploying website...");
  alert("Website deployment feature coming soon!");
}
// Initialize page
function showError(error) {
  console.log("Error : ", error);
}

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
    data.achievements.forEach((achievement) => addAchievement(achievement));
  }
}
