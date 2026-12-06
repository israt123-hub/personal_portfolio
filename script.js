// 1. Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');

mobileMenuBtn.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  mobileMenuBtn.setAttribute('aria-expanded', isOpen);
});

navMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  });
});

// 2. Active Nav Link on Scroll
const navItems = document.querySelectorAll('.nav-item');
const trackedSections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  let currentId = 'top';
  trackedSections.forEach((sec) => {
    const top = sec.offsetTop - 120;
    if (window.scrollY >= top) {
      currentId = sec.getAttribute('id');
    }
  });

  navItems.forEach((item) => {
    item.classList.toggle('active', item.getAttribute('href') === `#${currentId}`);
  });
});

// 3. Scroll Reveal Observer
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealEls.forEach((el) => observer.observe(el));

// 4. Project Filtering
const filterPills = document.querySelectorAll('.filter-pill');
const projectTiles = document.querySelectorAll('.project-tile');

filterPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    const selected = pill.dataset.filter;
    filterPills.forEach((p) => p.classList.remove('active'));
    pill.classList.add('active');

    projectTiles.forEach((tile) => {
      const show = selected === 'all' || tile.dataset.category === selected;
      tile.classList.toggle('is-hidden', !show);
    });
  });
});

// 5. Project Detail Modal + Direct Link Support
const modalOverlay = document.getElementById('projectModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalCategory = document.getElementById('modalCategory');
const modalHeading = document.getElementById('modalHeading');
const modalSummary = document.getElementById('modalSummary');
const modalProjectLink = document.getElementById('modalProjectLink');

document.querySelectorAll('.tile-more-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    modalCategory.textContent = btn.dataset.category;
    modalHeading.textContent = btn.dataset.title;
    modalSummary.textContent = btn.dataset.summary;

    if (btn.dataset.url) {
      modalProjectLink.href = btn.dataset.url;
      modalProjectLink.style.display = 'inline-flex';
    } else {
      modalProjectLink.style.display = 'none';
    }

    modalOverlay.classList.add('open');
    modalOverlay.setAttribute('aria-hidden', 'false');
  });
});

function hideModal() {
  modalOverlay.classList.remove('open');
  modalOverlay.setAttribute('aria-hidden', 'true');
}

closeModalBtn.addEventListener('click', hideModal);
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) hideModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modalOverlay.classList.contains('open')) hideModal();
});

// 6. Toast & Copy Actions
const toastMsg = document.getElementById('toastMsg');
let toastTimeout;

function triggerToast(text) {
  toastMsg.textContent = text;
  toastMsg.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toastMsg.classList.remove('show'), 2400);
}

document.querySelectorAll('.copy-mini').forEach((btn) => {
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      triggerToast(`Copied: ${btn.dataset.copy}`);
    } catch {
      triggerToast('Could not copy automatically.');
    }
  });
});

// 7. Footer Contact Form
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const visitor = document.getElementById('nameInput').value.trim();
  triggerToast(`Thanks, ${visitor}! Your inquiry has been noted.`);
  e.target.reset();
});
