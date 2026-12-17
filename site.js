(function () {
  var slides = Array.prototype.slice.call(document.querySelectorAll(".slide"));
  var thumbs = Array.prototype.slice.call(document.querySelectorAll(".thumb"));
  var index = 0;

  function show(next) {
    index = (next + slides.length) % slides.length;
    slides.forEach(function (slide, i) {
      var on = i === index;
      slide.hidden = !on;
      slide.classList.toggle("is-shown", on);
    });
    thumbs.forEach(function (thumb, i) {
      var on = i === index;
      thumb.classList.toggle("is-on", on);
      thumb.setAttribute("aria-selected", on ? "true" : "false");
    });
  }

  var prev = document.getElementById("prev");
  var next = document.getElementById("next");
  if (prev) prev.addEventListener("click", function () { show(index - 1); });
  if (next) next.addEventListener("click", function () { show(index + 1); });
  thumbs.forEach(function (thumb) {
    thumb.addEventListener("click", function () {
      show(Number(thumb.getAttribute("data-go")));
    });
  });

  var wish = document.getElementById("wish");
  var note = document.getElementById("wish-note");
  if (wish) {
    wish.addEventListener("click", function () {
      var on = wish.getAttribute("aria-pressed") === "true";
      wish.setAttribute("aria-pressed", on ? "false" : "true");
      wish.textContent = on ? "Wishlist" : "Wishlisted";
      if (note) note.hidden = on;
    });
  }
})();
