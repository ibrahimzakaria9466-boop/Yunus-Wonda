const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
const navLinks = [...document.querySelectorAll(".nav-link")];
const sections = navLinks.map(link => document.querySelector(link.getAttribute("href"))).filter(Boolean);

function closeNavigation() {
  navigation?.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
  menuButton?.setAttribute("aria-label", "Buka navigasi");
}

menuButton?.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Tutup navigasi" : "Buka navigasi");
});

navLinks.forEach(link => link.addEventListener("click", closeNavigation));
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeNavigation();
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    navLinks.forEach(link => {
      const active = link.getAttribute("href") === "#" + visible.target.id;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }, { rootMargin: "-24% 0px -60% 0px", threshold: [0, .15, .35, .6] });
  sections.forEach(section => observer.observe(section));
} else {
  const updateActiveLink = () => {
    const marker = window.scrollY + window.innerHeight * .35;
    let current = sections[0];
    sections.forEach(section => {
      if (section.offsetTop <= marker) current = section;
    });
    navLinks.forEach(link => {
      const active = link.getAttribute("href") === "#" + current?.id;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  };
  window.addEventListener("scroll", updateActiveLink, { passive: true });
  updateActiveLink();
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
