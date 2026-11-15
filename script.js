const splitCard = document.getElementById("splitCard");

// Hover works on desktop. Tap toggles the same reveal state on touch devices.
splitCard.addEventListener("click", () => {
  const isOpen = splitCard.classList.toggle("is-open");
  splitCard.setAttribute("aria-pressed", String(isOpen));
});

// Remove the tap-open state when the pointer leaves, so desktop hover remains natural.
splitCard.addEventListener("mouseleave", () => {
  splitCard.classList.remove("is-open");
  splitCard.setAttribute("aria-pressed", "false");
});
