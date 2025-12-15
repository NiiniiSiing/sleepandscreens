// Theme toggle using localStorage
(function () {
  const body = document.body;
  const sun = document.getElementById("sunIcon");
  const moon = document.getElementById("moonIcon");

  const THEME_KEY = "sleep_screens_theme";

  function applyTheme(mode) {
    if (mode === "dark") {
      body.classList.add("dark-mode");
      if (sun && moon) {
        sun.style.display = "none";
        moon.style.display = "block";
      }
    } else {
      body.classList.remove("dark-mode");
      if (sun && moon) {
        sun.style.display = "block";
        moon.style.display = "none";
      }
    }
  }

  const savedTheme = localStorage.getItem(THEME_KEY);
  applyTheme(savedTheme === "dark" ? "dark" : "light");

  window.toggleTheme = function () {
    const isDark = body.classList.contains("dark-mode");
    const nextTheme = isDark ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem(THEME_KEY, nextTheme);
  };
})();


// Fade sections (if you use them elsewhere)
document.addEventListener("DOMContentLoaded", () => {
  const fadeSections = document.querySelectorAll(".fade-section");

  const fadeObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.2 }
  );

  fadeSections.forEach(section => fadeObserver.observe(section));
});


// Animate-on-scroll (About / Stimulation split)
const animatedSections = document.querySelectorAll('.animate-on-scroll');

const scrollObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        scrollObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.35 }
);

animatedSections.forEach(section => scrollObserver.observe(section));


// Stimulation survey logic


function calculateStimulation() {
  const questions = ["q1", "q2", "q3", "q4"];
  let score = 0;

  for (let q of questions) {
    const answer = document.querySelector(`input[name="${q}"]:checked`);
    if (!answer) {
      alert("Please answer all questions.");
      return;
    }
    if (answer.value === "high") score += 2;
    if (answer.value === "medium") score += 1;
  }

  const title = document.getElementById("resultTitle");
  const text = document.getElementById("resultText");
  const block = document.getElementById("resultBlock");

  if (score >= 6) {
    title.innerText = "High Stimulation";
    text.innerText =
      "Your evening habits keep your nervous system highly active. Stimulation may be delaying your body’s transition into rest.";
  } else if (score >= 3) {
    title.innerText = "Moderate Stimulation";
    text.innerText =
      "Your body is tired, but mental stimulation may still be affecting how smoothly you fall asleep.";
  } else {
    title.innerText = "Low Stimulation";
    text.innerText =
      "Your habits support a calmer shift toward sleep, allowing your nervous system to settle naturally.";
  }

  block.style.display = "block";
  block.scrollIntoView({ behavior: "smooth" });
}
