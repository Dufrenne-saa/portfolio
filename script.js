/* ══════════════════════════════════════
  PARTIE CURSEUR
══════════════════════════════════════ */
const cursor   = document.getElementById('cursor');
const follower = document.getElementById('follower');
let mx = 0, my = 0, fx = 0, fy = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';
});

function animateFollower() {
  fx += (mx - fx) * 0.1;
  fy += (my - fy) * 0.1;
  follower.style.left = fx + 'px';
  follower.style.top  = fy + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

/* ══════════════════════════════════════
  NAVIGATION
══════════════════════════════════════ */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('stuck', window.scrollY > 60);
});

/* ══════════════════════════════════════
  MOBILE DRAWER
══════════════════════════════════════ */
const burger = document.getElementById('burger');
const drawer = document.getElementById('drawer');
burger.addEventListener('click', () => drawer.classList.toggle('open'));
function closeDrawer() { drawer.classList.remove('open'); }

/* ══════════════════════════════════════
  HERO TITLE CHAR ANIMATION
══════════════════════════════════════ */
document.querySelectorAll('.ht-line').forEach((line, i) => {
  line.style.opacity = '0';
  line.style.transform = 'translateY(60px)';
  line.style.transition = `opacity 0.9s cubic-bezier(.16,1,.3,1) ${i * 0.14}s,
                            transform 0.9s cubic-bezier(.16,1,.3,1) ${i * 0.14}s`;
  setTimeout(() => {
    line.style.opacity = '1';
    line.style.transform = 'none';
  }, 100);
});

/* Kicker + ctas */
['.hero-kicker', '.hero-ctas'].forEach((sel, i) => {
  const el = document.querySelector(sel);
  if (!el) return;
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = `opacity 0.8s ease ${0.5 + i * 0.15}s,
                          transform 0.8s ease ${0.5 + i * 0.15}s`;
  setTimeout(() => {
    el.style.opacity = '1';
    el.style.transform = 'none';
  }, 100);
});

/* ══════════════════════════════════════
  SCROLL REVEAL
══════════════════════════════════════ */
const reveals = document.querySelectorAll(
  '.wk-item, .skill-pill-group, .photo-frame, .about-text, .contact-form, .contact-infos, .an-item, .hc-row, .ci-row'
);

const ro = new IntersectionObserver((entries) => {
  entries.forEach((e, idx) => {
    if (e.isIntersecting) {
      // Stagger siblings
      const siblings = [...e.target.parentElement.children].filter(c => c.classList.contains(e.target.className.split(' ')[0]));
      const i = siblings.indexOf(e.target);
      setTimeout(() => e.target.classList.add('in'), i * 80);
      ro.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

reveals.forEach(el => {
  el.classList.add('reveal');
  ro.observe(el);
});

/* ══════════════════════════════════════
  CONTACT
══════════════════════════════════════ */
document.getElementById('sendBtn').addEventListener('click', () => {
  const name = document.getElementById('inp-name').value.trim();
  const email = document.getElementById('inp-email').value.trim();
  const subject = document.getElementById('inp-subject').value.trim();
  const msg = document.getElementById('inp-msg').value.trim();
  if (!name || !email || !msg) {
    alert('Merci de remplir au moins le nom, email et le message.');
    return;
  }
  const sub = encodeURIComponent(subject || 'Contact portfolio');
  const body = encodeURIComponent('De : ' + name + ' (' + email + ')\n\n' + msg);
  window.location.href = 'mailto: kouemegniyann90@gmail.com?subject=' + sub + '&body=' + body;
});

/* ══════════════════════════════════════
  WORK ITEM HOVER BG
══════════════════════════════════════ */
document.querySelectorAll('.wk-item').forEach(item => {
  item.addEventListener('mouseenter', () => {
    item.style.background = 'rgba(18,70,240,0.04)';
  });
  item.addEventListener('mouseleave', () => {
    item.style.background = '';
  });
});
