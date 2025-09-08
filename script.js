// ====== WELCOME ALERT ======
window.addEventListener("load", () => {
  alert("👋 Welcome to my Student Portfolio!");
});

// ====== SMOOTH SCROLL FOR NAV LINKS ======
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    document.querySelector(link.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});

// ====== PROJECT HIGHLIGHT EFFECT ======
const projects = document.querySelectorAll(".projects div");
projects.forEach(project => {
  project.addEventListener("mouseenter", () => {
    project.style.backgroundColor = "#8e44ad";
    project.style.color = "white";
    project.style.transform = "scale(1.05)";
    project.style.transition = "0.3s";
  });

  project.addEventListener("mouseleave", () => {
    project.style.backgroundColor = "#f39c12";
    project.style.color = "black";
    project.style.transform = "scale(1)";
  });
});

// ====== THEME TOGGLE BUTTON ======
const themeBtn = document.createElement("button");
themeBtn.textContent = "🌙 Dark Mode";
themeBtn.style.position = "fixed";
themeBtn.style.bottom = "20px";
themeBtn.style.right = "20px";
themeBtn.style.padding = "10px 15px";
themeBtn.style.borderRadius = "10px";
themeBtn.style.border = "none";
themeBtn.style.cursor = "pointer";
themeBtn.style.background = "#2c3e50";
themeBtn.style.color = "white";
themeBtn.style.fontWeight = "bold";
document.body.appendChild(themeBtn);

let darkMode = false;
themeBtn.addEventListener("click", () => {
  darkMode = !darkMode;
  if (darkMode) {
    document.body.style.background = "linear-gradient(to right, #000000, #434343)";
    document.body.style.color = "white";
    themeBtn.textContent = "☀️ Light Mode";
  } else {
    document.body.style.background = "linear-gradient(to right, #f9d423, #ff4e50)";
    document.body.style.color = "black";
    themeBtn.textContent = "🌙 Dark Mode";
  }
});