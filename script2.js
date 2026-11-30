/* ================================================
   KOBER ASY-SYIAARU — script1.js
================================================ */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {

    /* ---------------------------------------------
       1. MOBILE MENU
    --------------------------------------------- */
    var btn  = document.getElementById('mobileMenuBtn');
    var menu = document.getElementById('mobileMenu');

    if (btn && menu) {
      var toggleMenu = function (open) {
        menu.classList.toggle('hidden', !open);
        btn.classList.toggle('open', open);
        btn.setAttribute('aria-expanded', String(open));
        var icon = btn.querySelector('i');
        if (icon) {
          icon.className = open ? 'fas fa-times' : 'fas fa-bars';
        }
      };

      btn.addEventListener('click', function () {
        toggleMenu(menu.classList.contains('hidden'));
      });

      menu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () { toggleMenu(false); });
      });

      document.addEventListener('click', function (e) {
        if (!menu.classList.contains('hidden') &&
            !menu.contains(e.target) &&
            !btn.contains(e.target)) {
          toggleMenu(false);
        }
      });

      window.addEventListener('resize', function () {
        if (window.innerWidth > 900 && !menu.classList.contains('hidden')) {
          toggleMenu(false);
        }
      });
    }

    /* ---------------------------------------------
       2. NAVBAR SCROLL SHADOW
    --------------------------------------------- */
    var navbar = document.getElementById('navbar');
    if (navbar) {
      var onScroll = function () {
        navbar.classList.toggle('scrolled', window.scrollY > 10);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    /* ---------------------------------------------
       3. COUNTER ANIMATION (.counter)
    --------------------------------------------- */
    var counters = document.querySelectorAll('.counter');

    var animateCounter = function (el) {
      var target   = parseInt(el.getAttribute('data-target') || '0', 10);
      var duration = 1500;
      var start    = null;

      var step = function (timestamp) {
        if (!start) start = timestamp;
        var progress = Math.min((timestamp - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased);
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = target;
        }
      };
      requestAnimationFrame(step);
    };

    if ('IntersectionObserver' in window) {
      var counterObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.4 });

      counters.forEach(function (c) { counterObserver.observe(c); });
    } else {
      counters.forEach(animateCounter);
    }

    /* ---------------------------------------------
       4. SCROLL REVEAL
    --------------------------------------------- */
    var revealTargets = document.querySelectorAll(
      '.section-header, .welcome-card, .profile-card, .program-card, ' +
      '.schedule-card, .emoji-item, .teacher-card, .stat-item, ' +
      '.legend, .calendar-dashboard, .achievement-card, .gallery-item, ' +
      '.contact-info, .map-wrap'
    );

    if ('IntersectionObserver' in window && revealTargets.length) {
      revealTargets.forEach(function (el, i) {
        el.classList.add('reveal');
        el.style.transitionDelay = Math.min(i * 40, 240) + 'ms';
      });

      var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

      revealTargets.forEach(function (el) { revealObserver.observe(el); });
    }

    /* ---------------------------------------------
       5. FOOTER YEAR
    --------------------------------------------- */
    var yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ---------------------------------------------
       6. ACTIVE NAV LINK (Scroll Spy)
    --------------------------------------------- */
    var navLinks = document.querySelectorAll('.nav-link');
    var sections = [];
    navLinks.forEach(function (link) {
      var id = link.getAttribute('href');
      if (id && id.charAt(0) === '#') {
        var sec = document.querySelector(id);
        if (sec) sections.push({ link: link, sec: sec });
      }
    });

    if (sections.length && 'IntersectionObserver' in window) {
      var spyObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            navLinks.forEach(function (l) { l.classList.remove('active'); });
            var match = sections.find(function (s) { return s.sec === entry.target; });
            if (match) match.link.classList.add('active');
          }
        });
      }, { rootMargin: '-45% 0px -50% 0px' });

      sections.forEach(function (s) { spyObserver.observe(s.sec); });
    }
  });
})();