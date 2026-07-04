/**
 * Metalux d.o.o. Sarajevo — shared.js
 * Handles: navbar scroll state, mobile nav, language switcher, scroll reveal
 */

/* ============================================================
   TRANSLATIONS
   ============================================================ */
const translations = {
  bs: {
    // Nav
    nav_home:     'Početna',
    nav_about:    'O nama',
    nav_programs: 'Programi',
    nav_contact:  'Kontakt',

    // Footer
    footer_desc: 'Pouzdan partner za kablovske regale, gromobraniju i ovjesne sisteme.',
    footer_pages: 'Stranice',
    footer_contact_title: 'Kontakt',
    footer_copy: '© 2024 Metalux d.o.o. Sarajevo. Sva prava zadržana.',

    // Contact info placeholders
    contact_phone: '+387 61 909 996',
    contact_email: 'info@metalux.ba',
    contact_address: 'Sarajevo, Bosna i Hercegovina',

    // CTA Banner (home & inner)
    cta_title:   'Spremi za saradnju?',
    cta_desc:    'Kontaktirajte nas i razgovarajmo o vašim projektnim potrebama. Odgovaramo brzo i profesionalno.',
    cta_btn1:    'Kontaktirajte nas',
    cta_btn2:    'Pogledajte programe',

    // Generic
    learn_more:  'Saznajte više',
    contact_us:  'Kontaktirajte nas',
    our_programs:'Naši programi',
  },

  en: {
    // Nav
    nav_home:     'Home',
    nav_about:    'About Us',
    nav_programs: 'Programs',
    nav_contact:  'Contact',

    // Footer
    footer_desc: 'A reliable partner for industrial electrical solutions. Cable trays, lightning protection, and suspension systems.',
    footer_pages: 'Pages',
    footer_contact_title: 'Contact',
    footer_copy: '© 2024 Metalux d.o.o. Sarajevo. All rights reserved.',

    // Contact info placeholders
    contact_phone: '+387 61 909 996',
    contact_email: 'info@metalux.ba',
    contact_address: 'Sarajevo, Bosnia and Herzegovina',

    // CTA Banner
    cta_title:   'Ready to cooperate?',
    cta_desc:    'Contact us and let\'s discuss your project requirements. We respond quickly and professionally.',
    cta_btn1:    'Contact us',
    cta_btn2:    'View programs',

    // Generic
    learn_more:  'Learn more',
    contact_us:  'Contact us',
    our_programs:'Our programs',
  }
};

/* ============================================================
   LANGUAGE SWITCHER
   ============================================================ */
const LangManager = (() => {
  const STORAGE_KEY = 'metalux_lang';
  let current = localStorage.getItem(STORAGE_KEY) || 'bs';

  function apply(lang) {
    current = lang;
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang === 'bs' ? 'bs' : 'en';

    // Update all [data-i18n] elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key] !== undefined) {
        el.textContent = translations[lang][key];
      }
    });

    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (translations[lang] && translations[lang][key] !== undefined) {
        el.placeholder = translations[lang][key];
      }
    });

    // Toggle lang-bs / lang-en visibility blocks
    document.querySelectorAll('[data-lang]').forEach(el => {
      el.style.display = el.getAttribute('data-lang') === lang ? '' : 'none';
    });

    // Update active lang button
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-lang-btn') === lang);
    });
  }

  function init() {
    // Bind all lang buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => apply(btn.getAttribute('data-lang-btn')));
    });
    apply(current);
  }

  return { init, apply, get: () => current };
})();


/* ============================================================
   NAVBAR
   ============================================================ */
const Navbar = (() => {
  function init() {
    const nav = document.getElementById('navbar');
    if (!nav) return;

    const isHeroPage = document.querySelector('.hero') !== null;

    function updateState() {
      const scrolled = window.scrollY > 40;
      if (isHeroPage) {
        nav.classList.toggle('scrolled', scrolled);
        nav.classList.toggle('transparent', !scrolled);
      } else {
        nav.classList.add('scrolled');
        nav.classList.remove('transparent');
      }
    }

    window.addEventListener('scroll', updateState, { passive: true });
    updateState();

    // Mark active link
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
      const href = link.getAttribute('href').split('/').pop();
      link.classList.toggle('active', href === currentPath);
    });

    // Mobile hamburger
    const hamburger = document.getElementById('nav-hamburger');
    const drawer    = document.getElementById('nav-drawer');

    if (hamburger && drawer) {
      hamburger.addEventListener('click', () => {
        const open = drawer.classList.toggle('open');
        hamburger.classList.toggle('open', open);
        hamburger.setAttribute('aria-expanded', open);
      });

      // Close on link click
      drawer.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
          drawer.classList.remove('open');
          hamburger.classList.remove('open');
        });
      });

      // Close on outside click
      document.addEventListener('click', e => {
        if (!nav.contains(e.target) && !drawer.contains(e.target)) {
          drawer.classList.remove('open');
          hamburger.classList.remove('open');
        }
      });
    }
  }

  return { init };
})();


/* ============================================================
   SCROLL REVEAL
   ============================================================ */
const ScrollReveal = (() => {
  function init() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }

  return { init };
})();


/* ============================================================
   CONTACT FORM
   ============================================================ */
// const ContactForm = (() => {
//   function init() {
//     const form = document.getElementById('contact-form');
//     if (!form) return;

//     form.addEventListener('submit', e => {
//       e.preventDefault();

//       const btn = form.querySelector('[type="submit"]');
//       const msgEl = document.getElementById('form-message');
//       const lang = LangManager.get();

//       btn.disabled = true;
//       btn.textContent = lang === 'bs' ? 'Slanje...' : 'Sending...';

//       // Simulate send (no backend)
//       setTimeout(() => {
//         msgEl.className = 'form-message success';
//         msgEl.textContent = lang === 'bs'
//           ? 'Vaša poruka je poslana. Javit ćemo se uskoro.'
//           : 'Your message has been sent. We will get back to you shortly.';

//         form.reset();
//         btn.disabled = false;
//         btn.textContent = lang === 'bs' ? 'Pošaljite poruku' : 'Send message';
//       }, 1200);
//     });
//   }

//   return { init };
// })();


/* ============================================================
   HERO SCROLL CTA
   ============================================================ */
function initHeroScroll() {
  const scrollEl = document.getElementById('hero-scroll');
  if (!scrollEl) return;
  scrollEl.addEventListener('click', () => {
    const next = document.querySelector('.hero').nextElementSibling;
    if (next) next.scrollIntoView({ behavior: 'smooth' });
  });
}


/* ============================================================
   INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  Navbar.init();
  LangManager.init();
  ScrollReveal.init();
  initHeroScroll();
});
