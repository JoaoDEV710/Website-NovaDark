// Ponto do cursor via CSS custom properties
document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  document.body.style.setProperty('--cx', e.clientX + 'px');
  document.body.style.setProperty('--cy', e.clientY + 'px');
});

// GSAP + ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// CURSOR PERSONALIZADO
const spotlight = document.getElementById('spotlight');
let mouseX = window.innerWidth / 2;
let mouseY = window.innerWidth / 2;

// POSIÇÃO SUAVE USANDO GSAP 
gsap.ticker.add(() => {
  spotlight.style.setProperty('--mx', mouseX + 'px');
  spotlight.style.setProperty('--my', mouseY + 'px');
});

// NAV BAR SCROLL EFECT

const navbar = document.getElementById('navbar');

ScrollTrigger.create({
  start: 80,
  onEnter: () => navbar.classList.add ('scrolled')
})

// HERO  - ANIMAÇÕES
const heroLines = gsap.utils.toArray('hero-title .gsap-lines')

const heroTl = gsap.timeline({ delay: 0.3 });

// Eyebrow
heroTl.to('.hero-eyebrow', {
  opacity: 1,
  y: 0,
  duration: 0.8,
  ease: 'power3.out',
}, 0);
 
// Linhas do título: entram de baixo com clip
heroTl.from(heroLines, {
  yPercent: 110,
  opacity: 0,
  duration: 0.9,
  ease: 'power4.out',
  stagger: 0.12,
}, 0.2);
 
// Subtítulo e botões
heroTl.to(['.hero-sub', '.hero-actions'], {
  opacity: 1,
  y: 0,
  duration: 0.8,
  ease: 'power3.out',
  stagger: 0.15,
}, 0.7);
 
// Badge
heroTl.to('.hero-badge', {
  opacity: 1,
  y: 0,
  duration: 1,
  ease: 'power3.out',
}, 1.0);
 
// Estado inicial dos elementos que vão animar
gsap.set(['.hero-sub', '.hero-actions', '.hero-badge'], { y: 20 });

// SCROLL ANIMATIONS
gsap.from('.sobre-left .section-title', {
  scrollTrigger: {
    trigger: '.sobre-left',
    start: 'top 82%',
    toggleActions: 'play none none reverse',
  },
  opacity: 0,
  x: -40,
  duration: 1,
  ease: 'power3.out',
});

// Textos da direita com stagger
gsap.from('.sobre-text', {
  scrollTrigger: {
    trigger: '.sobre-right',
    start: 'top 80%',
    toggleActions: 'play none none reverse',
  },
  opacity: 0,
  y: 30,
  duration: 0.9,
  ease: 'power3.out',
  stagger: 0.18,
});
 
// Contador dos números
document.querySelectorAll('.stat-num').forEach((el) => {
  const target = parseInt(el.dataset.val);
  ScrollTrigger.create({
    trigger: el,
    start: 'top 88%',
    onEnter: () => {
      gsap.to({ val: 0 }, {
        val: target,
        duration: 1.6,
        ease: 'power2.out',
        onUpdate() {
          el.textContent = Math.round(this.targets()[0].val);
        },
        onComplete() {
          el.textContent = target;
        }
      });
    },
    once: true,
  });
});
 
 
// ================================================
// 5. SCROLL — Serviços (cards)
// ================================================
 
gsap.from('.card', {
  scrollTrigger: {
    trigger: '.cards-grid',
    start: 'top 80%',
    toggleActions: 'play none none reverse',
  },
  opacity: 0,
  y: 50,
  duration: 0.8,
  ease: 'power3.out',
  stagger: 0.12,
});
 
// Efeito de glow que segue o mouse dentro do card
document.querySelectorAll('.card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const gx = ((e.clientX - rect.left) / rect.width) * 100;
    const gy = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--gx', gx + '%');
    card.style.setProperty('--gy', gy + '%');
  });
 
  // Efeito magnético leve no hover
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / rect.width * 8;
    const dy = (e.clientY - cy) / rect.height * 8;
    gsap.to(card, { x: dx, y: dy, duration: 0.5, ease: 'power2.out' });
  });
 
  card.addEventListener('mouseleave', () => {
    gsap.to(card, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
  });
});
 
 
// ================================================
// 6. SCROLL — Projetos
// ================================================
 
gsap.from('.projeto-item', {
  scrollTrigger: {
    trigger: '.projetos-list',
    start: 'top 82%',
    toggleActions: 'play none none reverse',
  },
  opacity: 0,
  x: -30,
  duration: 0.7,
  ease: 'power3.out',
  stagger: 0.1,
});
 
 
// ================================================
// 7. SCROLL — CTA Section
// ================================================
 
gsap.from(['.cta-eyebrow', '.cta-title', '.cta-section .btn'], {
  scrollTrigger: {
    trigger: '.cta-section',
    start: 'top 75%',
    toggleActions: 'play none none reverse',
  },
  opacity: 0,
  y: 35,
  duration: 0.9,
  ease: 'power3.out',
  stagger: 0.15,
});
 
 
// ================================================
// 8. EFEITO MAGNÉTICO — botões primários
// ================================================
 
document.querySelectorAll('.btn-primary').forEach((btn) => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) * 0.35;
    const dy = (e.clientY - cy) * 0.35;
    gsap.to(btn, { x: dx, y: dy, duration: 0.4, ease: 'power2.out' });
  });
  btn.addEventListener('mouseleave', () => {
    gsap.to(btn, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' });
  });
});
 
 
// ================================================
// 9. HAMBURGER MENU (mobile)
// ================================================
 
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
 
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  const isOpen = navLinks.classList.contains('open');
 
  gsap.to(spans[0], { rotation: isOpen ? 45 : 0, y: isOpen ? 6.5 : 0, duration: 0.3 });
  gsap.to(spans[1], { opacity: isOpen ? 0 : 1, duration: 0.2 });
  gsap.to(spans[2], { rotation: isOpen ? -45 : 0, y: isOpen ? -6.5 : 0, duration: 0.3 });
});
 
// Fecha ao clicar num link
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    const spans = hamburger.querySelectorAll('span');
    gsap.to(spans[0], { rotation: 0, y: 0, duration: 0.3 });
    gsap.to(spans[1], { opacity: 1, duration: 0.2 });
    gsap.to(spans[2], { rotation: 0, y: 0, duration: 0.3 });
  });
});
 
 
// ================================================
// 10. PARALLAX SUAVE nas linhas de fundo do hero
// ================================================
 
gsap.to('.h-line', {
  scrollTrigger: {
    trigger: '.hero',
    start: 'top top',
    end: 'bottom top',
    scrub: 1.5,
  },
  scaleY: 1.2,
  opacity: 0,
  stagger: 0.1,
  ease: 'none',
});