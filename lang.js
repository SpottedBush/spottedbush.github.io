// The language switch of gradatim.gg: French at /, English at /en/. The two links work without this file; it only
// remembers the choice, and sends a visitor who chose English from / to /en/. /en/ itself never redirects.
(function () {
  var CLE = "gradatim-langue";
  function lire() { try { return localStorage.getItem(CLE); } catch (e) { return null; } }
  function ecrire(v) { try { localStorage.setItem(CLE, v); } catch (e) { /* storage off: the links still work */ } }

  if (document.documentElement.lang === "fr" && lire() === "en") {
    location.replace("en/" + location.hash);
    return;
  }
  var liens = document.querySelectorAll(".lang a[data-lang]");
  for (var i = 0; i < liens.length; i++) {
    liens[i].addEventListener("click", function () { ecrire(this.getAttribute("data-lang")); });
  }
})();
