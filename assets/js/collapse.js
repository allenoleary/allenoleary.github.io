document.querySelectorAll(".collapsible").forEach(function (button) {
  button.setAttribute("aria-expanded", "false");
  button.addEventListener("click", function () {
    var open = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(open));
    button.textContent = open ? "Details [-]" : "Details [+]";
  });
});
