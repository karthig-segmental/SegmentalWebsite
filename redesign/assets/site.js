/* ============================================================
   Segmental AI — shared client script
   Loaded by every page. Each module is feature-detected and
   silently no-ops if the relevant DOM is missing on this page.
   ============================================================ */

(function () {
  'use strict';

  /* --- Mobile nav sheet ------------------------------------------
     Below 900px the desktop nav-items list is hidden and only the
     hamburger button is visible. Clicking the hamburger toggles a
     slide-down sheet containing the same nav links + CTA. Closes
     on ESC, outside tap, or link click. Updates aria-expanded
     and aria-hidden so screen readers track state correctly. */
  (function navMobileSheet() {
    var trigger = document.querySelector('.ds-nav-mobile-trigger');
    var sheet = document.getElementById('ds-nav-mobile-sheet');
    if (!trigger || !sheet) return;

    function close() {
      if (!sheet.classList.contains('is-open')) return;
      sheet.classList.remove('is-open');
      trigger.setAttribute('aria-expanded', 'false');
      trigger.setAttribute('aria-label', 'Open menu');
    }

    function toggle() {
      var willOpen = !sheet.classList.contains('is-open');
      sheet.classList.toggle('is-open', willOpen);
      trigger.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      trigger.setAttribute('aria-label', willOpen ? 'Close menu' : 'Open menu');
    }

    trigger.addEventListener('click', function (e) {
      e.stopPropagation();
      toggle();
    });

    // ESC closes and returns focus to the trigger.
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && sheet.classList.contains('is-open')) {
        close();
        trigger.focus();
      }
    });

    // Tap outside the sheet (and outside the trigger) closes it.
    document.addEventListener('click', function (e) {
      if (!sheet.classList.contains('is-open')) return;
      if (sheet.contains(e.target)) return;
      if (trigger.contains(e.target)) return;
      close();
    });

    // Any link click inside the sheet closes it before navigation.
    var links = sheet.querySelectorAll('a');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', close);
    }

    // Returning to desktop width invalidates an open sheet; the CSS
    // hides it visually, but we keep the JS state consistent too.
    var mq = window.matchMedia('(min-width: 901px)');
    if (mq.addEventListener) {
      mq.addEventListener('change', function (e) {
        if (e.matches) close();
      });
    } else if (mq.addListener) {
      mq.addListener(function (e) {
        if (e.matches) close();
      });
    }
  })();

  /* --- Nav contraction on scroll --------------------------------
     At scrollY > 80, the nav contracts from 72px to 56px in a
     220ms ease-out-quart transition (CSS-driven). Background stays
     Paper Canvas (no blur, no glassmorphism). This is the only
     nav animation across the system. */
  (function navContraction() {
    var nav = document.getElementById('ds-nav');
    if (!nav) return;

    var contracted = false;
    function onScroll() {
      var shouldContract = window.scrollY > 80;
      if (shouldContract !== contracted) {
        contracted = shouldContract;
        nav.classList.toggle('is-contracted', contracted);
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  })();

  /* --- Context Graph entrance choreography ----------------------
     When the Context Graph section enters the viewport, add the
     .is-revealed class to trigger the CSS animation sequence
     (cluster labels → peripheral nodes → edges drawing in →
     central anchor → hot path). The CSS handles all timing,
     easing, and the prefers-reduced-motion fallback. */
  (function contextGraphEntrance() {
    var section = document.querySelector('.home-cg-section');
    if (!section) return;
    if (!('IntersectionObserver' in window)) {
      section.classList.add('is-revealed');
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3, rootMargin: '0px 0px -10% 0px' });

    observer.observe(section);
  })();


})();
