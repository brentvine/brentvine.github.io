// Click-to-enlarge for the portrait strip on the about page.
//
// Markup contract: <a data-photo data-caption="…" href="whole-photo.jpg"> around
// each thumbnail. Without this script the links simply open the whole photo.
// Left/right arrow keys (or the on-screen arrows) step through the photos;
// Esc, the close button or a click outside the photo closes the viewer.
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll("a[data-photo]"));
  if (!links.length || typeof HTMLDialogElement === "undefined") return;

  var dialog = document.createElement("dialog");
  dialog.className = "bv-lightbox";
  dialog.setAttribute("aria-label", "Photograph");
  dialog.innerHTML =
    '<figure><img alt=""><figcaption></figcaption></figure>' +
    '<button type="button" class="bv-lightbox-prev" aria-label="Earlier photo">&#8249;</button>' +
    '<button type="button" class="bv-lightbox-next" aria-label="Later photo">&#8250;</button>' +
    '<button type="button" class="bv-lightbox-close" aria-label="Close">&times;</button>';
  document.body.appendChild(dialog);

  var img = dialog.querySelector("img");
  var caption = dialog.querySelector("figcaption");
  var prev = dialog.querySelector(".bv-lightbox-prev");
  var next = dialog.querySelector(".bv-lightbox-next");
  var current = 0;

  function show(index) {
    current = index;
    var link = links[index];
    img.src = link.href;
    img.alt = link.getAttribute("data-caption") || "";
    caption.textContent = img.alt;
    prev.disabled = index === 0;
    next.disabled = index === links.length - 1;
  }

  function step(delta) {
    var index = current + delta;
    if (index >= 0 && index < links.length) show(index);
  }

  links.forEach(function (link, index) {
    link.addEventListener("click", function (event) {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) return;
      event.preventDefault();
      show(index);
      dialog.showModal();
    });
  });

  prev.addEventListener("click", function () {
    step(-1);
  });
  next.addEventListener("click", function () {
    step(1);
  });
  dialog.querySelector(".bv-lightbox-close").addEventListener("click", function () {
    dialog.close();
  });
  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
  });
  dialog.addEventListener("close", function () {
    links[current].focus();
  });
})();
