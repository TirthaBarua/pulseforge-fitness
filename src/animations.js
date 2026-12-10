/**
 * PulseForge Interactive JS Animation Engine
 * Coordinates scroll-triggered choreography, reading progress, subtle parallax,
 * pointer-tracked spotlight cards, and smooth cubic-eased metric counters.
 */

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Observes all elements marked with `.pf-reveal*` classes and reveals them
 * smoothly as they enter the viewport. Also reveals elements already above
 * or near the fold immediately so content is never stuck hidden.
 */
export function initScrollReveal(root = document) {
  const targets = Array.from(
    root.querySelectorAll('.pf-reveal, .pf-reveal-left, .pf-reveal-right, .pf-reveal-scale')
  );

  if (!targets.length) return () => {};

  if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
    targets.forEach((el) => el.classList.add('is-visible'));
    return () => {};
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  targets.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      el.classList.add('is-visible');
    } else {
      observer.observe(el);
    }
  });

  // Safety reveal pass in case dynamic height changes occur
  const fallbackTimer = window.setTimeout(() => {
    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.15) {
        el.classList.add('is-visible');
      }
    });
  }, 500);

  return () => {
    window.clearTimeout(fallbackTimer);
    observer.disconnect();
  };
}

/**
 * Drives the top reading progress bar and subtle hero background parallax
 * using requestAnimationFrame and compositor-only transforms.
 */
export function initScrollChoreography(progressEl, heroMediaEl) {
  if (prefersReducedMotion()) {
    if (progressEl) progressEl.style.transform = 'scaleX(0)';
    return () => {};
  }

  let rafId = null;

  const update = () => {
    rafId = null;
    const scrollTop = window.scrollY || window.pageYOffset || 0;
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));

    if (progressEl) {
      progressEl.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    if (heroMediaEl && scrollTop < window.innerHeight * 1.2) {
      const offset = Math.min(72, scrollTop * 0.14);
      heroMediaEl.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.06)`;
    }
  };

  const onScroll = () => {
    if (rafId === null) {
      rafId = window.requestAnimationFrame(update);
    }
  };

  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  return () => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
    if (rafId !== null) window.cancelAnimationFrame(rafId);
  };
}

/**
 * Attaches smooth mouse-tracked spotlight glow and subtle 3D tilt to
 * `.pf-spotlight-card` elements.
 */
export function initSpotlightCards(root = document) {
  if (prefersReducedMotion()) return () => {};

  const cards = Array.from(root.querySelectorAll('.pf-spotlight-card'));
  if (!cards.length) return () => {};

  const cleanups = cards.map((card) => {
    const onMove = (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      card.style.setProperty('--mx', `${x.toFixed(0)}px`);
      card.style.setProperty('--my', `${y.toFixed(0)}px`);

      if (card.dataset.tilt === 'true') {
        const rotateY = ((x / rect.width) - 0.5) * 5;
        const rotateX = ((y / rect.height) - 0.5) * -5;
        card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-2px)`;
      }
    };

    const onLeave = () => {
      if (card.dataset.tilt === 'true') {
        card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';
      }
    };

    card.addEventListener('mousemove', onMove, { passive: true });
    card.addEventListener('mouseleave', onLeave, { passive: true });

    return () => {
      card.removeEventListener('mousemove', onMove);
      card.removeEventListener('mouseleave', onLeave);
    };
  });

  return () => cleanups.forEach((fn) => fn());
}

/**
 * Smoothly interpolates a numeric metric using easeOutCubic via requestAnimationFrame.
 */
export function animateCounter(from, to, durationMs, onUpdate) {
  if (prefersReducedMotion() || durationMs <= 0 || from === to) {
    onUpdate(to);
    return () => {};
  }

  let frameId = null;
  const start = performance.now();

  const tick = (now) => {
    const elapsed = now - start;
    const progress = Math.min(1, elapsed / durationMs);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(from + (to - from) * eased);
    onUpdate(current);

    if (progress < 1) {
      frameId = window.requestAnimationFrame(tick);
    }
  };

  frameId = window.requestAnimationFrame(tick);

  return () => {
    if (frameId !== null) window.cancelAnimationFrame(frameId);
  };
}
