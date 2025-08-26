/**
 * Generates a random hexadecimal color code.
 *
 * @returns {string} A random 6-digit hex color string, e.g., "#a3e1b7".
 */
function getRandomHexColor() {
  const hex = "0123456789abcdef";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += hex[Math.floor(Math.random() * 16)];
  }
  return color;
}

/**
 * Creates and appends a new div to the body with a random background color.
 * The div has a fixed size and is centered on the page.
 */
function createRandomColorBox() {
  const box = document.createElement("div");
  box.style.width = "100px";
  box.style.height = "100px";
  box.style.backgroundColor = getRandomHexColor();
  box.style.margin = "20px auto";
  box.style.border = "1px solid #333";
  box.style.boxShadow = "2px 2px 5px rgba(0,0,0,0.2)";

  document.body.appendChild(box);
}

// Create 5 random color boxes and append them to the document body.
for (let i = 0; i < 5; i++) {
  createRandomColorBox();
}
