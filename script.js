document.documentElement.classList.add("js-ready");

document.querySelectorAll("img[src='assets/BOTTLE.jpg']").forEach((image) => {
  const showFallback = () => {
    if (image.naturalWidth > 0) return;
    const frame = image.parentElement;
    frame.classList.add("image-missing");
    const placeholder = document.createElement("span");
    placeholder.className = "image-placeholder";
    placeholder.innerHTML = "Original MIDAS product photo<br><b>assets/BOTTLE.jpg</b>";
    frame.append(placeholder);
  };
  image.addEventListener("error", showFallback, { once: true });
  if (image.complete && image.naturalWidth === 0) showFallback();
});

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
  navigation.classList.toggle("is-open", !isOpen);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    navigation.classList.remove("is-open");
  }
});

document.querySelector("#current-year").textContent = new Date().getFullYear();

const enquiryForm = document.querySelector("#enquiry-form");
enquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!enquiryForm.reportValidity()) return;

  const details = new FormData(enquiryForm);
  const subject = encodeURIComponent(`MIDAS enquiry from ${details.get("name")}`);
  const body = encodeURIComponent(
    `Name: ${details.get("name")}\nMobile: ${details.get("mobile")}\nEmail: ${details.get("email")}\n\nMessage:\n${details.get("message")}`,
  );
  window.location.href = `mailto:parkarinnovations@gmail.com?subject=${subject}&body=${body}`;
});

const revealTargets = document.querySelectorAll(".section-kicker, .intro-grid, .product-grid, .feature-card, .gallery-image, .enquiry-copy, .enquiry-form, .contact-grid");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  revealTargets.forEach((target) => target.classList.add("reveal"));
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((target) => observer.observe(target));
}
