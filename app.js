// ============================================
// Claude Code × OpenSpec Tutorial - App JS
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  initNavToggle();
  initScrollProgress();
  initSidebarHighlight();
  initCopyButtons();
  initTypingAnimation();
});

// ===== Navigation Toggle (Mobile) =====
function initNavToggle() {
  const toggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (!toggle || !navLinks) return;

  toggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    toggle.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!toggle.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('open');
      toggle.textContent = '☰';
    }
  });
}

// ===== Scroll Progress Bar =====
function initScrollProgress() {
  const bar = document.getElementById('progressBar');
  if (!bar) return;

  const update = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = pct + '%';
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
}

// ===== Active Sidebar Link on Scroll =====
function initSidebarHighlight() {
  const sidebarLinks = document.querySelectorAll('.sidebar-nav a[href^="#"]');
  if (!sidebarLinks.length) return;

  const headings = [];
  sidebarLinks.forEach(link => {
    const id = link.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (el) headings.push({ el, link });
  });

  const onScroll = () => {
    const scrollY = window.scrollY + 120;
    let current = headings[0];

    for (const item of headings) {
      if (item.el.offsetTop <= scrollY) {
        current = item;
      }
    }

    sidebarLinks.forEach(l => l.classList.remove('active'));
    if (current) current.link.classList.add('active');
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// ===== Copy Code Buttons =====
function initCopyButtons() {
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => copyCode(btn));
  });
}

function copyCode(btn) {
  const block = btn.closest('.code-block');
  if (!block) return;

  const pre = block.querySelector('pre');
  if (!pre) return;

  // Get text content without HTML tags
  const text = pre.innerText || pre.textContent;

  navigator.clipboard.writeText(text).then(() => {
    const orig = btn.textContent;
    btn.textContent = '✓ 已复制';
    btn.style.color = 'var(--success)';
    btn.style.borderColor = 'var(--success)';

    setTimeout(() => {
      btn.textContent = orig;
      btn.style.color = '';
      btn.style.borderColor = '';
    }, 2000);
  }).catch(() => {
    // Fallback for older browsers
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);

    btn.textContent = '✓ 已复制';
    setTimeout(() => { btn.textContent = '复制'; }, 2000);
  });
}

// ===== Hero Typing Animation =====
function initTypingAnimation() {
  const typingEl = document.querySelector('.typing');
  if (!typingEl) return;

  const messages = [
    '✨ 正在生成规格文档...',
    '📋 proposal.md 已创建',
    '📄 spec.md 已创建',
    '✅ 任务清单已生成',
    '🚀 开始使用 /opsx:apply'
  ];

  let i = 0;
  let charIndex = 0;
  let isDeleting = false;
  let currentMsg = messages[0];

  function type() {
    typingEl.textContent = currentMsg.slice(0, charIndex);

    if (!isDeleting && charIndex < currentMsg.length) {
      charIndex++;
      setTimeout(type, 50);
    } else if (isDeleting && charIndex > 0) {
      charIndex--;
      setTimeout(type, 30);
    } else if (!isDeleting && charIndex === currentMsg.length) {
      isDeleting = true;
      setTimeout(type, 1500);
    } else {
      isDeleting = false;
      i = (i + 1) % messages.length;
      currentMsg = messages[i];
      setTimeout(type, 300);
    }
  }

  // Start after a short delay
  setTimeout(type, 1000);
}

// ===== Smooth scroll for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
