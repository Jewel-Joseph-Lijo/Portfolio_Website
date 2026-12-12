(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ========================================================================
     1. Page Loader
     ======================================================================== */
  const loader = document.getElementById('page-loader');
  const hideLoader = () => {
    if (loader && !loader.classList.contains('is-hidden')) {
      loader.classList.add('is-hidden');
    }
  };

  window.addEventListener('load', () => {
    setTimeout(hideLoader, 180);
  });
  setTimeout(hideLoader, 1500);

  /* ========================================================================
     2. Scroll Progress Bar, Header State & Back-to-Top Button
     ======================================================================== */
  const header = document.getElementById('header');
  const scrollProgress = document.getElementById('scroll-progress');
  const backToTopBtn = document.getElementById('back-to-top');

  const updateOnScroll = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${progress}%`;
    }

    if (header) {
      header.classList.toggle('scrolled', scrollTop > 24);
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle('is-visible', scrollTop > 420);
    }
  };

  window.addEventListener('scroll', updateOnScroll, { passive: true });
  updateOnScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  }

  /* ========================================================================
     3. Active Section Indicator & Mobile Nav Auto-Close
     ======================================================================== */
  const navLinks = document.querySelectorAll('#navbarSupportedContent .nav-link');
  const sections = document.querySelectorAll('main section[id]');
  const navCollapseEl = document.getElementById('navbarSupportedContent');

  if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            const matches = link.getAttribute('href') === `#${activeId}`;
            link.classList.toggle('active', matches);
          });
        });
      },
      {
        rootMargin: '-35% 0px -50% 0px',
        threshold: 0.05,
      }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (navCollapseEl && navCollapseEl.classList.contains('show') && window.bootstrap) {
        const bsCollapse = window.bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
        bsCollapse.hide();
      }
    });
  });

  /* ========================================================================
     4. Typing Animation (Typed.js + Lightweight Fallback)
     ======================================================================== */
  const typedTarget = document.getElementById('typed-roles');
  const roles = [
    'Web Developer',
    'Python Developer',
    'Backend Developer',
    'Machine Learning Enthusiast',
    'AI Enthusiast',
    'Data Science Enthusiast'
  ];
  let typedStarted = false;

  const startTypingAnimation = () => {
    if (!typedTarget || typedStarted) return;
    typedStarted = true;

    if (typeof window.Typed === 'function') {
      new window.Typed('#typed-roles', {
        strings: roles,
        typeSpeed: 55,
        backSpeed: 34,
        backDelay: 1600,
        startDelay: 250,
        loop: true,
        smartBackspace: true,
      });
    } else {
      // Lightweight fallback if CDN is unavailable
      let roleIdx = 0;
      let charIdx = 0;
      let deleting = false;

      const tick = () => {
        const current = roles[roleIdx];
        if (!deleting) {
          charIdx++;
          typedTarget.textContent = current.slice(0, charIdx);
          if (charIdx === current.length) {
            deleting = true;
            setTimeout(tick, 1600);
            return;
          }
          setTimeout(tick, 60);
        } else {
          charIdx--;
          typedTarget.textContent = current.slice(0, charIdx);
          if (charIdx === 0) {
            deleting = false;
            roleIdx = (roleIdx + 1) % roles.length;
            setTimeout(tick, 300);
            return;
          }
          setTimeout(tick, 35);
        }
      };

      tick();
    }
  };

  /* ========================================================================
     5. GSAP + ScrollTrigger Entrance & Scroll Reveals (with IO Fallback)
     ======================================================================== */
  let heroPlayed = false;
  const playHeroEntrance = () => {
    if (heroPlayed) return;
    heroPlayed = true;
    if (!prefersReducedMotion && typeof window.gsap !== 'undefined') {
      window.gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.11,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }
  };

  const initGsapAnimations = () => {
    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);

    // Upward reveals
    gsap.utils.toArray('.reveal-up').forEach((el) => {
      gsap.from(el, {
        y: 34,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true,
        },
      });
    });

    // Left & Right reveals
    gsap.utils.toArray('.reveal-left').forEach((el) => {
      gsap.from(el, {
        x: -36,
        opacity: 0,
        duration: 0.85,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true,
        },
      });
    });

    gsap.utils.toArray('.reveal-right').forEach((el) => {
      gsap.from(el, {
        x: 36,
        opacity: 0,
        duration: 0.85,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true,
        },
      });
    });

    // Staggered skill cards
    const skillCards = gsap.utils.toArray('.skills-grid .reveal-stagger');
    if (skillCards.length) {
      gsap.from(skillCards, {
        y: 30,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.skills-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }

    // Staggered project cards
    gsap.utils.toArray('.projects-stack .reveal-stagger').forEach((card, index) => {
      gsap.from(card, {
        y: 38,
        opacity: 0,
        duration: 0.8,
        delay: Math.min(index * 0.06, 0.2),
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: card,
          start: 'top 88%',
          once: true,
        },
      });
    });
  };

  const initFallbackReveal = () => {
    const revealItems = document.querySelectorAll(
      '.reveal-up, .reveal-left, .reveal-right, .reveal-stagger'
    );
    if (!revealItems.length) return;

    document.documentElement.classList.add('reveal-ready');

    if (!('IntersectionObserver' in window)) {
      revealItems.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  };

  if (!prefersReducedMotion && typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined') {
    initGsapAnimations();
  } else {
    initFallbackReveal();
  }

  /* ========================================================================
     6. Prevent Unintended Page Reload on Empty Source Code Links
     ======================================================================== */
  document.querySelectorAll('a[data-empty-link="true"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href');
      if (!href || href.trim() === '') {
        event.preventDefault();
      }
    });
  });

  /* ========================================================================
     7. Terminal-Style Intro Animation (Once Per Session)
     ======================================================================== */
  const terminalIntro = document.getElementById('terminal-intro');
  const terminalOutput = document.getElementById('terminal-output');
  const skipIntroBtn = document.getElementById('skip-intro');
  const INTRO_STORAGE_KEY = 'portfolio_intro_seen';

  const getIntroSeen = () => {
    try {
      return window.sessionStorage.getItem(INTRO_STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  };

  const markIntroSeen = () => {
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  };

  if (terminalIntro && terminalOutput && !getIntroSeen()) {
    let introCancelled = false;
    terminalIntro.hidden = false;

    const closeTerminalIntro = () => {
      if (introCancelled) return;
      introCancelled = true;
      markIntroSeen();
      terminalIntro.classList.add('is-closing');
      playHeroEntrance();
      startTypingAnimation();
      setTimeout(() => {
        terminalIntro.hidden = true;
      }, 600);
    };

    if (skipIntroBtn) {
      skipIntroBtn.addEventListener('click', closeTerminalIntro);
    }

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !terminalIntro.hidden) {
        closeTerminalIntro();
      }
    });

    const sequence = [
      { text: '> initializing portfolio...\n', className: 'terminal-line-cmd', speed: 28, pause: 240 },
      { text: '> loading developer profile...\n', className: 'terminal-line-green', speed: 26, pause: 240 },
      { text: '> loading skills and projects...\n', className: 'terminal-line-green', speed: 26, pause: 240 },
      { text: '> establishing connection...\n', className: 'terminal-line-amber', speed: 26, pause: 320 },
      {
        box: true,
        parts: [
          { text: '[ SUCCESS ] ', className: 'terminal-line-success', speed: 20 },
          { text: 'Portfolio loaded successfully. Welcome to my digital space!', className: 'terminal-line-welcome', speed: 22 },
        ],
        pause: 380,
      },
      { text: '> launching...', className: 'terminal-line-cmd', speed: 30, pause: 550 },
    ];

    const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    const typeIntoSpan = async (parent, text, className, speed) => {
      const span = document.createElement('span');
      if (className) {
        span.className = className;
      }
      parent.appendChild(span);

      for (let i = 0; i < text.length; i++) {
        if (introCancelled) return;
        span.textContent += text[i];
        await sleep(speed);
      }
    };

    const runTerminalSequence = async () => {
      for (const item of sequence) {
        if (introCancelled) return;

        if (item.box && Array.isArray(item.parts)) {
          const box = document.createElement('span');
          box.className = 'terminal-success-box';
          terminalOutput.appendChild(box);
          for (const part of item.parts) {
            if (introCancelled) return;
            await typeIntoSpan(box, part.text, part.className, part.speed);
          }
        } else {
          await typeIntoSpan(terminalOutput, item.text, item.className, item.speed);
        }

        if (item.pause) {
          await sleep(item.pause);
        }
      }

      if (!introCancelled) {
        closeTerminalIntro();
      }
    };

    runTerminalSequence();
  } else {
    playHeroEntrance();
    startTypingAnimation();
  }

  /* ========================================================================
     8. Continuous Raining Effect (Layered Raindrops)
     ======================================================================== */
  const rainContainer = document.getElementById('rain-effect');
  if (rainContainer) {
    const dropCount = 80;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < dropCount; i++) {
      const drop = document.createElement('div');
      drop.className = 'raindrop';

      // Evenly distribute raindrops across the entire top edge
      const xPos = ((i * 0.61803398875 + 0.03) % 1) * 104 - 2;
      const isForeground = i % 4 === 0;
      const width = isForeground ? 1.8 : 1.1;
      const height = isForeground ? 78 + ((i * 7) % 36) : 45 + ((i * 5) % 28);
      const opacity = isForeground
        ? (0.34 + ((i * 3) % 18) / 100).toFixed(2)
        : (0.14 + ((i * 3) % 16) / 100).toFixed(2);
      const duration = isForeground
        ? (0.65 + ((i * 11) % 30) / 100).toFixed(2)
        : (0.95 + ((i * 13) % 45) / 100).toFixed(2);
      const delay = (-1 * ((i * 0.17) % 1.8)).toFixed(2);

      drop.style.setProperty('--rain-x', `${xPos.toFixed(1)}%`);
      drop.style.setProperty('--rain-w', `${width}px`);
      drop.style.setProperty('--rain-h', `${height}px`);
      drop.style.setProperty('--rain-opacity', opacity);
      drop.style.setProperty('--rain-dur', `${duration}s`);
      drop.style.setProperty('--rain-delay', `${delay}s`);

      fragment.appendChild(drop);
    }

    rainContainer.appendChild(fragment);
  }
})();
