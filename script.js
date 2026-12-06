// 1. Typing Effect in Sidebar
const roles = [
  'Trainee Sub-Assistant Engineer',
  'Website & Portal Administrator',
  'IT Operations & Documentation',
  'MIT Student • University of Dhaka'
];

const typedEl = document.getElementById('typed-role');
let roleIdx = 0;
let charIdx = roles[0].length;
let isDeleting = true;

function runTypingEffect() {
  const current = roles[roleIdx];

  if (isDeleting) {
    charIdx--;
    typedEl.textContent = current.substring(0, charIdx);
  } else {
    charIdx++;
    typedEl.textContent = current.substring(0, charIdx);
  }

  let delay = isDeleting ? 38 : 68;

  if (!isDeleting && charIdx === current.length) {
    delay = 1800;
    isDeleting = true;
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false;
    roleIdx = (roleIdx + 1) % roles.length;
    delay = 320;
  }

  setTimeout(runTypingEffect, delay);
}
setTimeout(runTypingEffect, 1600);

// 2. Navigation Tabs + Skill Bar Animation Trigger
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.page-section');
const progressBars = document.querySelectorAll('.progress-fill');

function animateSkills() {
  progressBars.forEach((bar) => {
    bar.style.width = bar.dataset.width;
  });
}

navLinks.forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.target;

    navLinks.forEach((b) => b.classList.remove('active'));
    sections.forEach((sec) => sec.classList.remove('active'));

    btn.classList.add('active');
    const activeSection = document.getElementById(target);
    activeSection.classList.add('active');

    if (target === 'resume') {
      requestAnimationFrame(animateSkills);
    } else {
      progressBars.forEach((bar) => (bar.style.width = '0'));
    }
  });
});

// 3. Mobile Sidebar Toggle (Classic vCard Accordion Behavior)
const sidebar = document.getElementById('sidebar');
const sidebarToggle = document.getElementById('sidebarToggle');

sidebarToggle.addEventListener('click', () => {
  const expanded = sidebar.classList.toggle('expanded');
  sidebarToggle.setAttribute('aria-expanded', expanded);
  sidebarToggle.querySelector('span').textContent = expanded ? 'Hide Contacts' : 'Show Contacts';
});

// 4. Toast Helper & Copy-to-Clipboard Buttons
const toastEl = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2500);
}

document.querySelectorAll('.copy-btn').forEach((btn) => {
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      showToast(`Copied: ${btn.dataset.copy}`);
    } catch {
      showToast('Unable to copy automatically.');
    }
  });
});

// 5. Portfolio Category Filtering
const filterBtns = document.querySelectorAll('.filter-btn');
const workCards = document.querySelectorAll('.work-card');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    workCards.forEach((card) => {
      const matches = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !matches);
    });
  });
});

// 6. Interactive 3D Hover Tilt on Service Cards
document.querySelectorAll('.tilt-card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(700px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-3px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// 7. Project & Award Detail Modal
const modal = document.getElementById('detailModal');
const modalClose = document.getElementById('modalClose');
const modalTitle = document.getElementById('modalTitle');
const modalTag = document.getElementById('modalTag');
const modalDesc = document.getElementById('modalDesc');
const modalLink = document.getElementById('modalLink');

document.querySelectorAll('.detail-trigger').forEach((btn) => {
  btn.addEventListener('click', () => {
    modalTitle.textContent = btn.dataset.title;
    modalTag.textContent = btn.dataset.tag;
    modalDesc.textContent = btn.dataset.desc;

    if (btn.dataset.link) {
      modalLink.href = btn.dataset.link;
      modalLink.style.display = 'inline-flex';
    } else {
      modalLink.style.display = 'none';
    }

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  });
});

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
});

// 8. Contact Form Feedback
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const sender = document.getElementById('senderName').value.trim();
  showToast(`Thank you, ${sender}! Your message is ready.`);
  e.target.reset();
});