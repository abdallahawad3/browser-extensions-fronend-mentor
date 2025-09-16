const toggleTheme = function () {
  const currentTheme = document.documentElement.getAttribute("data-theme") ?? "light"
  const newTheme = currentTheme === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", newTheme)
  localStorage.setItem("theme", newTheme)
}


window.addEventListener("DOMContentLoaded", () => {
  const storedTheme = localStorage.getItem("theme")
  const themeBtn = document.querySelector(".theme-btn");
  themeBtn.addEventListener("click", toggleTheme)
  document.documentElement.setAttribute("data-theme", storedTheme)

})