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

// Demo CMS: konten terbit di admin dibaca dari penyimpanan lokal browser yang sama.
(function renderDemoContent(){
  const key="yw-demo-content-v1";let entries=[];try{entries=JSON.parse(localStorage.getItem(key)||"[]")}catch{}
  const groups={thought:"#pemikiran",story:"#cerita",video:"#video",gallery:"#galeri",activity:"#aktivitas",publication:"#publikasi"};
  const empty={thought:".thought-section .empty-editorial",story:".story-section .story-placeholder",video:".video-section .media-empty",gallery:".gallery-section .gallery-empty",activity:".activity-section .empty-editorial",publication:".publication-section .publication-list"};
  const escapeHTML=s=>String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  Object.keys(groups).forEach(type=>{const target=document.querySelector(groups[type]);if(!target)return;const published=entries.filter(x=>x.type===type&&x.status==="published");if(!published.length)return;const old=target.querySelectorAll(".demo-published");old.forEach(n=>n.remove());published.forEach(item=>{const article=document.createElement("article");article.className="demo-published";article.innerHTML='<p class="section-kicker">'+escapeHTML(item.category||"CATATAN")+' · '+escapeHTML(item.date||"")+'</p><h3>'+escapeHTML(item.title)+'</h3><p>'+escapeHTML(item.excerpt||item.body||"")+'</p>'+(item.media?'<a class="button button-primary" href="'+escapeHTML(item.media)+'" target="_blank" rel="noopener">Buka media</a>':"");target.appendChild(article)});const placeholder=document.querySelector(empty[type]);if(placeholder)placeholder.hidden=true});
})();
const contactForm=document.querySelector("#public-contact-form");contactForm?.addEventListener("submit",event=>{event.preventDefault();const data=new FormData(contactForm);const item={name:data.get("name"),email:data.get("email"),message:data.get("message")};try{const key="yw-demo-messages-v1",list=JSON.parse(localStorage.getItem(key)||"[]");list.unshift({...item,date:new Date().toLocaleString("id-ID")});localStorage.setItem(key,JSON.stringify(list));document.querySelector("#contact-feedback").textContent="Pesan demo tersimpan pada browser ini. Buka Ruang Admin demo untuk melihatnya.";contactForm.reset()}catch{document.querySelector("#contact-feedback").textContent="Penyimpanan lokal browser tidak tersedia."}});
const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
