/* ==========================================================================
   Isha Thakor — Developer Portfolio
   Interactive Vanilla JavaScript (Zero Dependencies)
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  const header = document.getElementById('site-header');
  const scrollProgress = document.getElementById('scroll-progress');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const revealElements = Array.from(document.querySelectorAll('.reveal'));
  const backToTopBtn = document.getElementById('back-to-top');
  const footerTopBtn = document.getElementById('footer-top-btn');
  const currentYearEl = document.getElementById('current-year');
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyEmailLabel = document.getElementById('copy-email-label');
  const copyFeedback = document.getElementById('copy-feedback');

  /* ------------------------------------------------------------------------
     1. Automatic Copyright Year
     ------------------------------------------------------------------------ */
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const setNavOpen = (isOpen) => {
    if (!navToggle || !navMenu) return;
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navMenu.classList.toggle('open', isOpen);
    document.body.classList.toggle('nav-open', isOpen);
  };

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      setNavOpen(!isExpanded);
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (navMenu.classList.contains('open')) {
          setNavOpen(false);
        }
      });
    });

    document.addEventListener('click', (event) => {
      if (!navMenu.classList.contains('open')) return;
      const target = event.target;
      if (!navMenu.contains(target) && !navToggle.contains(target)) {
        setNavOpen(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navMenu.classList.contains('open')) {
        setNavOpen(false);
        navToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 820 && navMenu.classList.contains('open')) {
        setNavOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Header Scroll State, Progress Hairline, Back-to-Top & Active Nav Spy
     ------------------------------------------------------------------------ */
  const updateActiveNav = () => {
    if (!sections.length || !navLinks.length) return;

    const scrollPosition = window.scrollY;
    const viewportHeight = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;
    const headerOffset = (header ? header.offsetHeight : 78) + 90;

    let activeId = '';

    if (scrollPosition + viewportHeight >= docHeight - 24) {
      activeId = sections[sections.length - 1].id;
    } else {
      for (const section of sections) {
        const top = section.offsetTop - headerOffset;
        const bottom = top + section.offsetHeight;
        if (scrollPosition >= top && scrollPosition < bottom) {
          activeId = section.id;
          break;
        }
      }
    }

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      const isMatch = activeId && href === `#${activeId}`;
      link.classList.toggle('active', Boolean(isMatch));
      if (isMatch) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  let ticking = false;
  const onScrollUpdate = () => {
    const scrollY = window.scrollY;

    if (header) {
      header.classList.toggle('scrolled', scrollY > 24);
    }

    if (scrollProgress) {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(Math.max(scrollY / maxScroll, 0), 1) : 0;
      scrollProgress.style.transform = `scaleX(${ratio})`;
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', scrollY > 420);
    }

    updateActiveNav();
    ticking = false;
  };

  const requestScrollUpdate = () => {
    if (!ticking) {
      window.requestAnimationFrame(onScrollUpdate);
      ticking = true;
    }
  };

  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate, { passive: true });
  onScrollUpdate();

  /* ------------------------------------------------------------------------
     4. Scroll Reveal Animations (IntersectionObserver)
     ------------------------------------------------------------------------ */
  if (revealElements.length) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealElements.forEach((el) => el.classList.add('is-visible'));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.06,
          rootMargin: '0px 0px -24px 0px',
        }
      );

      revealElements.forEach((el) => revealObserver.observe(el));
    }
  }

  /* ------------------------------------------------------------------------
     5. Smooth Back-to-Top Controls
     ------------------------------------------------------------------------ */
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', scrollToTop);
  }

  if (footerTopBtn) {
    footerTopBtn.addEventListener('click', scrollToTop);
  }

  /* ------------------------------------------------------------------------
     6. Copy Email Button with Accessible Live Feedback
     ------------------------------------------------------------------------ */
  if (copyEmailBtn && copyEmailLabel && copyFeedback) {
    const defaultFeedbackText = copyFeedback.textContent;
    let feedbackTimer = null;

    const showCopiedState = (email, success) => {
      if (feedbackTimer) {
        window.clearTimeout(feedbackTimer);
      }

      if (success) {
        copyEmailLabel.textContent = 'Copied!';
        copyFeedback.textContent = `Copied ${email} to your clipboard.`;
        copyFeedback.classList.add('copied');
      } else {
        copyFeedback.textContent = `Please copy manually: ${email}`;
        copyFeedback.classList.remove('copied');
      }

      feedbackTimer = window.setTimeout(() => {
        copyEmailLabel.textContent = 'Copy Email';
        copyFeedback.textContent = defaultFeedbackText;
        copyFeedback.classList.remove('copied');
      }, 3000);
    };

    const fallbackCopy = (text) => {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      let copied = false;
      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      }
      document.body.removeChild(textarea);
      return copied;
    };

    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.getAttribute('data-email') || '';
      if (!email) return;

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(email);
          showCopiedState(email, true);
          return;
        } catch {
          // Fall back to legacy copy method below
        }
      }

      const ok = fallbackCopy(email);
      showCopiedState(email, ok);
    });
  }

  /* ------------------------------------------------------------------------
     7. Graceful Portrait Fallback
     ------------------------------------------------------------------------ */
  document.querySelectorAll('img[data-fallback]').forEach((img) => {
    const applyFallback = () => {
      const fallbackSrc = img.getAttribute('data-fallback');
      if (fallbackSrc && img.getAttribute('src') !== fallbackSrc) {
        img.setAttribute('src', fallbackSrc);
        img.setAttribute(
          'alt',
          'Minimalist gold monogram portrait placeholder for Isha Thakor'
        );
      }
    };

    img.addEventListener('error', applyFallback, { once: true });

    if (img.complete && img.naturalWidth === 0) {
      applyFallback();
    }
  });
})();
