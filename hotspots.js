// Each hotspot uses the same behavior and keeps its own state.
document.querySelectorAll(".hotspot").forEach((hotspot) => {
  const button = hotspot.querySelector(".hotspot-button");
  const label = hotspot.querySelector(".price-label");
  let hovered = false;
  let keyboardFocused = false;
  let tapped = false;

  function update() {
    const open = hovered || keyboardFocused || tapped;
    label.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
    hotspot.classList.toggle("is-open", open);
  }

  function close() {
    hovered = keyboardFocused = tapped = false;
    update();
  }

  hotspot.addEventListener("pointerenter", (event) => {
    // Touch can also fire pointerenter. Only a mouse should open on hover.
    if (event.pointerType !== "mouse") return;
    hovered = true;
    update();
  });

  hotspot.addEventListener("pointerleave", (event) => {
    if (event.pointerType !== "mouse") return;
    hovered = false;
    update();
  });

  button.addEventListener("focus", () => {
    // Tab focus opens the label; pointer focus alone should not toggle it.
    keyboardFocused = button.matches(":focus-visible");
    update();
  });

  button.addEventListener("blur", () => {
    keyboardFocused = false;
    update();
  });

  button.addEventListener("click", (event) => {
    // Native buttons generate a click for Enter and Space, too.
    if (event.detail === 0) {
      keyboardFocused = true;
    } else if (!hovered) {
      tapped = !tapped;
      keyboardFocused = false;
    }
    update();
  });

  document.addEventListener("click", (event) => {
    if (!hotspot.contains(event.target)) close();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });
});
