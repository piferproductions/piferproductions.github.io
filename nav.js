/* Tiny site-nav helper: opens the Menu dropdown when ?menu=open or #menu is in the URL
   (used for previews). The menu itself is a <details> element and works without this file. */
(function () {
  var menu = document.getElementById("nav-menu");
  if (!menu) return;
  var params = new URLSearchParams(location.search);
  if (params.get("menu") === "open" || location.hash === "#menu") {
    menu.open = true;
  }
})();
