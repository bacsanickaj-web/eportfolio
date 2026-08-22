/* 
  Nicka Jane Bacsa — Refined Interactive & Scroll Engine
  Tech VA & AI Automation Portfolio
*/

document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Initialize Lucide Icons
  if (window.lucide) {
    lucide.createIcons();
  }

  // 2. Smooth Vertical Section-to-Section Entrance Transition
  const sections = document.querySelectorAll('section');
  const sectionObserverOptions = {
    root: null,
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.05
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('section-visible');
      }
    });
  }, sectionObserverOptions);

  sections.forEach((sec, idx) => {
    if (idx === 0) {
      sec.classList.add('section-visible');
    } else {
      sectionObserver.observe(sec);
    }
  });

  const revealTargets = document.querySelectorAll('section > div, .grid > div, .p-8, .p-6');

  revealTargets.forEach(el => {
    if (!el.classList.contains('reveal-on-scroll') && !el.closest('#navbar')) {
      el.classList.add('reveal-on-scroll');
    }
  });

  // Stagger grid item transitions slightly for elegant cascade
  const grids = document.querySelectorAll('.grid');
  grids.forEach(grid => {
    const children = grid.children;
    Array.from(children).forEach((child, idx) => {
      if (child.classList.contains('reveal-on-scroll')) {
        const delay = Math.min((idx % 4) * 0.06, 0.24);
        child.style.transitionDelay = `${delay}s`;
      }
    });
  });

  // IntersectionObserver for Scroll Reveal & Gold Line Reveal
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -40px 0px',
    threshold: 0.08
  };

  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, observerOptions);

  document.querySelectorAll('.reveal-on-scroll, .gold-line-reveal').forEach(target => {
    scrollObserver.observe(target);
  });

  // 2.5 Animated Stat Counter Engine
  const counterElements = document.querySelectorAll('.stat-counter');
  if (counterElements.length > 0) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
          entry.target.classList.add('counted');
          const targetNum = parseInt(entry.target.getAttribute('data-target'), 10);
          const prefix = entry.target.getAttribute('data-prefix') || '';
          const suffix = entry.target.getAttribute('data-suffix') || '';
          const duration = 1600;
          const startTimestamp = performance.now();

          function step(now) {
            const progress = Math.min((now - startTimestamp) / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const currentNum = Math.floor(easeOut * targetNum);
            entry.target.textContent = `${prefix}${currentNum}${suffix}`;
            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              entry.target.textContent = `${prefix}${targetNum}${suffix}`;
            }
          }
          requestAnimationFrame(step);
        }
      });
    }, { threshold: 0.4 });

    counterElements.forEach(el => counterObserver.observe(el));
  }

  // 3. Mobile Menu Toggle
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const isExpanded = mobileMenu.classList.contains('hidden');
      if (isExpanded) {
        mobileMenu.classList.remove('hidden');
      } else {
        mobileMenu.classList.add('hidden');
      }
    });

    mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }

  // 4. Navbar Scroll Blur State
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // 5. Interactive Live Workflow Simulator
  const playBtn = document.getElementById('sim-play-btn');
  const resetBtn = document.getElementById('sim-reset-btn');
  const statusDot = document.getElementById('sim-status-dot');
  const statusText = document.getElementById('sim-status-text');

  const totalSteps = 7;
  let currentStep = 0;
  let simInterval = null;
  let isRunning = false;

  const stepDescriptions = [
    "Step 1: Web Form submitted by potential client (Lead details entered)...",
    "Step 2: Zapier Webhook triggered instantly upon submission...",
    "Step 3: Data Validation running — checking required email & phone format...",
    "Step 4: AI Processing (ChatGPT) — analyzing client request & generating summary...",
    "Step 5: Google Sheets database updated — new record row appended...",
    "Step 6: Notification sent — Slack & Gmail alert dispatched to team...",
    "Step 7: Task Created in ClickUp — assigned to project manager with deadline!"
  ];

  function resetSim() {
    clearInterval(simInterval);
    isRunning = false;
    currentStep = 0;
    
    for (let i = 1; i <= totalSteps; i++) {
      const stepEl = document.getElementById(`wf-step-${i}`);
      if (stepEl) {
        stepEl.classList.remove('active', 'border-brand-gold', 'bg-brand-surface');
        stepEl.classList.add('border-brand-border', 'bg-brand-black');
      }
    }

    if (statusDot) {
      statusDot.className = "w-2.5 h-2.5 rounded-full bg-brand-gold animate-pulse";
    }
    if (statusText) {
      statusText.textContent = 'Status: Ready. Click "Play Simulation" to run data pipeline test.';
    }
    if (playBtn) {
      playBtn.innerHTML = `<i data-lucide="play" class="w-3.5 h-3.5"></i> Play Simulation`;
      if (window.lucide) lucide.createIcons();
    }
  }

  function runSimStep() {
    if (currentStep > 0) {
      const prevEl = document.getElementById(`wf-step-${currentStep}`);
      if (prevEl) {
        prevEl.classList.remove('active');
        prevEl.classList.add('border-brand-goldBorder/60', 'bg-brand-surface');
      }
    }

    currentStep++;

    if (currentStep > totalSteps) {
      clearInterval(simInterval);
      isRunning = false;
      if (statusDot) statusDot.className = "w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping";
      if (statusText) statusText.textContent = "✓ Workflow Execution Complete! 7 tasks automated in 1.2 seconds.";
      if (playBtn) {
        playBtn.innerHTML = `<i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i> Replay`;
        if (window.lucide) lucide.createIcons();
      }
      return;
    }

    const currentEl = document.getElementById(`wf-step-${currentStep}`);
    if (currentEl) {
      currentEl.classList.remove('border-brand-border', 'bg-brand-black');
      currentEl.classList.add('active');
    }

    if (statusDot) statusDot.className = "w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping";
    if (statusText) statusText.textContent = stepDescriptions[currentStep - 1];
  }

  if (playBtn) {
    playBtn.addEventListener('click', () => {
      if (isRunning) {
        clearInterval(simInterval);
        isRunning = false;
        playBtn.innerHTML = `<i data-lucide="play" class="w-3.5 h-3.5"></i> Resume`;
        if (window.lucide) lucide.createIcons();
      } else {
        if (currentStep >= totalSteps) {
          resetSim();
        }
        isRunning = true;
        playBtn.innerHTML = `<i data-lucide="pause" class="w-3.5 h-3.5"></i> Pause`;
        if (window.lucide) lucide.createIcons();
        runSimStep();
        simInterval = setInterval(runSimStep, 1600);
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', resetSim);
  }

  // 6. Accordion Tool Categories (Only 1 item open at a time)
  const accordionItems = document.querySelectorAll('.tool-accordion-item');
  accordionItems.forEach(item => {
    const header = item.querySelector('.tool-accordion-header');
    if (header) {
      header.addEventListener('click', () => {
        const isOpen = item.classList.contains('active');
        accordionItems.forEach(otherItem => otherItem.classList.remove('active'));
        if (!isOpen) {
          item.classList.add('active');
        }
      });
    }
  });

});
