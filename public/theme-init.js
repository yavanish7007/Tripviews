(function () {
  var root = document.documentElement;
  var saved = null;
  try {
    saved = localStorage.getItem("tripviews-theme");
  } catch (_) {
    // The default theme still applies when browser storage is unavailable.
  }
  var theme = saved === "light" || saved === "dark" ? saved : "dark";
  root.setAttribute("data-theme", theme);
  root.setAttribute("data-theme-source", saved === "light" || saved === "dark" ? "user" : "default");
  document.querySelectorAll('meta[name="theme-color"]').forEach(function (meta) {
    meta.content = theme === "dark" ? "#090a0c" : "#f3f5f0";
  });
})();
