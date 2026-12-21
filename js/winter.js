/* =====================================================================
   VINTERVERSION (jul 2026) – tillfällig
   Lägger till julelementen på startsidan. Inget i index.html behöver
   ändras utöver raderna som laddar css/winter.css och den här filen.
   Se WINTER.md för hur det tas bort efter jul.
   ===================================================================== */
(function () {
  var A = "assets/winter/";

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html) n.innerHTML = html;
    n.setAttribute("aria-hidden", "true");
    return n;
  }
  function boilImgs(name) {
    return '<img src="' + A + name + '-1.svg" alt="" /><img src="' + A + name + '-2.svg" alt="" /><img src="' + A + name + '-3.svg" alt="" />';
  }

  // Ljusslinga överst, ovanför navigeringen
  var nav = document.querySelector(".site-nav");
  if (nav) nav.parentNode.insertBefore(el("div", "winter-lights"), nav);

  // Tomteluva på porträttet
  var portrait = document.querySelector(".hero__portrait");
  if (portrait) portrait.appendChild(el("div", "winter-hat", '<img src="' + A + 'santa-hat.svg" alt="" />'));

  // Tomteluva på katten vid Stallbacken
  var cat = document.querySelector(".project-cat");
  // (tre bildrutor som byts i takt med kattens tre bildrutor)
  if (cat) {
    var hatImg = '<img src="' + A + 'santa-hat.svg" alt="" />';
    var hat = cat.appendChild(el("div", "boil winter-cat-hat", hatImg + hatImg + hatImg));
    // The hat's frames start later than the cat's (added by this script),
    // so line their animations up with the cat's frame by frame.
    var catFrames = cat.querySelectorAll(":scope > img");
    var hatFrames = hat.querySelectorAll("img");
    if (hatFrames[0].getAnimations) {
      hatFrames.forEach(function (hatFrame, i) {
        var c = catFrames[i] && catFrames[i].getAnimations()[0];
        var h = hatFrame.getAnimations()[0];
        if (!c || !h) return;
        Promise.all([c.ready, h.ready]).then(function () {
          h.currentTime = c.currentTime;
        });
      });
    }
  }

  // Snödriva med snögubbe-katt längst ned i footern
  var footer = document.querySelector(".site-footer");
  if (footer) {
    var drift = el("div", "winter-drift");
    drift.appendChild(el("div", "boil winter-snowcat", boilImgs("snowcat")));
    footer.appendChild(drift);
  }

  // Snöfall över hela sidan
  var snow = el("div", "winter-snow");
  snow.appendChild(el("div", "winter-snow__layer"));
  document.body.appendChild(snow);
})();
