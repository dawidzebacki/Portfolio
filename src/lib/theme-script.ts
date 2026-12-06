// Runs before first paint to avoid a flash of the wrong theme.
// Stored value: "light" | "dark"; anything else means "follow the system".
export const themeScript = `(function(){
  var root = document.documentElement;
  var mq = window.matchMedia("(prefers-color-scheme: dark)");
  function apply() {
    var t = null;
    try { t = localStorage.getItem("theme"); } catch (e) {}
    var dark = t === "dark" || (t !== "light" && mq.matches);
    root.classList.toggle("dark", dark);
    root.style.colorScheme = dark ? "dark" : "light";
  }
  apply();
  mq.addEventListener("change", apply);
  window.addEventListener("themechange", apply);
})();`;
