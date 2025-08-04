import "./style.css";
import logoSvg from "./assets/ShivLogo.svg?raw";

const logoContainer = document.querySelector<HTMLDivElement>("#logo-container");

if (logoContainer) {
  logoContainer.innerHTML = logoSvg;

  // ---- ADD THIS PART ----
  // Find the new SVG element we just added
  const svgElement = logoContainer.querySelector("svg");
  // Set its width and height for stable sizing
  if (svgElement) {
    svgElement.setAttribute("width", "250");
    svgElement.setAttribute("height", "250");
  }
  // ---- END OF ADDITION ----
}

// The path length script remains the same
const logoPath = document.querySelector("#logo-outline path");
if (logoPath) {
  console.log("Path Length:", (logoPath as SVGPathElement).getTotalLength());
}
