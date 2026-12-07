(function () {
  try {
    var d = document.documentElement;
    var c = d.classList;
    c.remove("light", "dark");
    var e = localStorage.getItem("theme");
    if (!e || e === "system") {
      var m = window.matchMedia("(prefers-color-scheme: dark)");
      if (m.matches) {
        d.style.colorScheme = "dark";
        c.add("dark");
      } else {
        d.style.colorScheme = "light";
        c.add("light");
      }
    } else {
      c.add(e);
      d.style.colorScheme = e;
    }
  } catch (_) {}
})();
