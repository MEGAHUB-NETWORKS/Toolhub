
/**
 * Tools Hub Main Entry Point
 * This file is automatically loaded as an ES6 module.
 */

console.log("Tools Hub Initialized");

// Ensure theme is applied immediately
if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light");
}
