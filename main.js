(function () {
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  var stickyCta = document.getElementById("mobile-sticky-cta");
  var heroCta = document.getElementById("hero-app-store-cta");
  if (stickyCta && heroCta && "IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        var entry = entries[0];
        var shouldShow = !entry.isIntersecting && entry.boundingClientRect.top < 0;
        stickyCta.classList.toggle("is-visible", shouldShow);
        stickyCta.setAttribute("aria-hidden", shouldShow ? "false" : "true");
      },
      { threshold: 0.1 }
    );
    observer.observe(heroCta);
  }
})();
