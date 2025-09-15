// 🌙 Theme Toggle
const toggleBtn = document.getElementById("theme-toggle");
const body = document.body;

// ✅ Apply saved theme immediately
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  body.classList.add(savedTheme);
  toggleBtn.textContent = savedTheme === "light-theme" ? "☀️ Light Mode" : "🌙 Dark Mode";
} else {
  localStorage.setItem("theme", "dark-theme"); // default
}

toggleBtn.addEventListener("click", () => {
  if (body.classList.contains("light-theme")) {
    body.classList.remove("light-theme");
    localStorage.setItem("theme", "dark-theme");
    toggleBtn.textContent = "🌙 Dark Mode";
  } else {
    body.classList.add("light-theme");
    localStorage.setItem("theme", "light-theme");
    toggleBtn.textContent = "☀️ Light Mode";
  }
});

// ✏️ Editable Section (About Me)
const editBtn = document.getElementById("edit-btn");
const aboutText = document.getElementById("about-text");

// ✅ Restore saved text if available
const savedAbout = localStorage.getItem("aboutText");
if (savedAbout) {
  aboutText.innerHTML = savedAbout;
}

editBtn.addEventListener("click", () => {
  if (aboutText.isContentEditable) {
    // Save mode
    aboutText.contentEditable = "false";
    editBtn.textContent = "✏️ Edit";
    editBtn.style.background = "#FFA500";
    editBtn.style.color = "#181818";
    localStorage.setItem("aboutText", aboutText.innerHTML);
  } else {
    // Edit mode
    aboutText.contentEditable = "true";
    aboutText.focus();
    editBtn.textContent = "💾 Save";
    editBtn.style.background = "#28a745"; // green in edit mode
    editBtn.style.color = "#fff";
  }
});

// 📅 Auto-update footer year
document.getElementById("year").textContent = new Date().getFullYear();
/* End of scripts/main.js */