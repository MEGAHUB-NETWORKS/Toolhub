
document.addEventListener("click", function() {
  if (sessionStorage.getItem("pop_shown")) return;
  
  // Delay slightly to not interrupt the immediate click
  setTimeout(() => {
    // Replace with actual monetization link
    // window.open("https://example-monetization-link.com", "_blank");
    sessionStorage.setItem("pop_shown", "true");
    console.log("Monetization trigger engaged.");
  }, 1000);
}, { once: true });
