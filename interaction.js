

/*
  This file handles user state across pages.
  It does NOT control theme, layout, or animation.
*/



function saveStimulationLevel(level) {
  localStorage.setItem("stimulationLevel", level);
}



function getStimulationLevel() {
  return localStorage.getItem("stimulationLevel");
}



document.addEventListener("DOMContentLoaded", () => {
  const disruptorContext = document.getElementById("disruptorContext");
  const level = getStimulationLevel();

  if (!disruptorContext || !level) return;

  if (level === "high") {
    disruptorContext.innerText =
      "Your responses suggest a highly stimulated nervous system. Disruptors may feel stronger and more persistent.";
  }

  if (level === "medium") {
    disruptorContext.innerText =
      "Your stimulation levels appear moderate. Some disruptors may still interfere with rest.";
  }

  if (level === "low") {
    disruptorContext.innerText =
      "Your stimulation levels appear low. Disruptors may be subtle but still present.";
  }
});
