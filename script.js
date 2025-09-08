// Dark Mode Toggle
const darkModeBtn = document.getElementById("darkModeBtn");
darkModeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  darkModeBtn.textContent = 
    document.body.classList.contains("dark") ? "☀️ Light Mode" : "🌙 Dark Mode";
});

// Load More Projects
const loadMoreBtn = document.getElementById("loadMoreBtn");
const projectList = document.getElementById("project-list");

const moreProjects = [
  {
    title: "Weather App",
    desc: "A JavaScript weather app using OpenWeather API."
  },
  {
    title: "Quiz App",
    desc: "A fun interactive quiz app made with HTML, CSS, and JavaScript."
  },
  {
    title: "E-commerce Product Page",
    desc: "A responsive online shop product page with dynamic cart."
  }
];

let projectIndex = 0;

loadMoreBtn.addEventListener("click", () => {
  if (projectIndex < moreProjects.length) {
    const newProject = document.createElement("div");
    newProject.classList.add("project");
    newProject.innerHTML = `
      <h3>${moreProjects[projectIndex].title}</h3>
      <p>${moreProjects[projectIndex].desc}</p>
    `;
    projectList.appendChild(newProject);
    projectIndex++;
  }
  if (projectIndex === moreProjects.length) {
    loadMoreBtn.style.display = "none"; // hide button when all loaded
  }
});