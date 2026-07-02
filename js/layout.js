/**
 * Metalux d.o.o. — layout.js
 * Injects shared navbar and footer into every page.
 * Uses relative paths so it works from both root and /pages/.
 */

(function () {
  const isPages = window.location.pathname.includes('/pages/');
  const base    = isPages ? '../' : './';
  const logoSrc = base + 'assets/logos/logo-wordmark.png';

  /* ---- NAV HTML ---- */
  const navHTML = `
<nav id="navbar" class="transparent" role="navigation" aria-label="Main navigation">
  <div class="nav-inner">

    <!-- Logo -->
    <a href="${base}index.html" class="nav-logo" aria-label="Metalux - Početna">
      <img src="${logoSrc}" alt="Metalux logo" class="nav-logo-img" />
    </a>

    <!-- Desktop links -->
    <ul class="nav-links" role="list">
      <li><a href="${base}index.html"          class="nav-link" data-i18n="nav_home">Početna</a></li>
      <li><a href="${base}pages/about.html"    class="nav-link" data-i18n="nav_about">O nama</a></li>
      <li><a href="${base}pages/programs.html" class="nav-link" data-i18n="nav_programs">Programi</a></li>
      <li><a href="${base}pages/contact.html"  class="nav-link" data-i18n="nav_contact">Kontakt</a></li>

      <!-- Language switcher (desktop) -->
      <li class="lang-switcher" role="group" aria-label="Language">
        <button class="lang-btn active" data-lang-btn="bs" aria-label="Bosanski">BS</button>
        <span class="lang-sep" aria-hidden="true">/</span>
        <button class="lang-btn" data-lang-btn="en" aria-label="English">EN</button>
      </li>
    </ul>

    <!-- Mobile hamburger -->
    <button id="nav-hamburger" class="nav-hamburger" aria-label="Toggle menu" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </div>
</nav>

<!-- Mobile drawer -->
<div id="nav-drawer" class="nav-drawer" aria-hidden="true">
  <a href="${base}index.html"          class="nav-link" data-i18n="nav_home">Početna</a>
  <a href="${base}pages/about.html"    class="nav-link" data-i18n="nav_about">O nama</a>
  <a href="${base}pages/programs.html" class="nav-link" data-i18n="nav_programs">Programi</a>
  <a href="${base}pages/contact.html"  class="nav-link" data-i18n="nav_contact">Kontakt</a>
  <div class="lang-switcher">
    <button class="lang-btn active" data-lang-btn="bs">BS</button>
    <span class="lang-sep">/</span>
    <button class="lang-btn" data-lang-btn="en">EN</button>
  </div>
</div>`;

  /* ---- FOOTER HTML ---- */
  const footerHTML = `
<footer>
  <div class="container">
    <div class="footer-grid">

      <!-- Brand -->
      <div class="footer-brand">
        <img src="${logoSrc}" alt="Metalux logo" class="footer-brand-logo" />
        <p data-i18n="footer_desc">Pouzdan partner za kablovske regale, gromobraniju i ovjesne sisteme.</p>
      </div>

      <!-- Pages -->
      <div class="footer-col">
        <h5 data-i18n="footer_pages">Stranice</h5>
        <ul class="footer-links">
          <li><a href="${base}index.html"          class="footer-link" data-i18n="nav_home">Početna</a></li>
          <li><a href="${base}pages/about.html"    class="footer-link" data-i18n="nav_about">O nama</a></li>
          <li><a href="${base}pages/programs.html" class="footer-link" data-i18n="nav_programs">Programi</a></li>
          <li><a href="${base}pages/contact.html"  class="footer-link" data-i18n="nav_contact">Kontakt</a></li>
        </ul>
      </div>

      <!-- Contact -->
      <div class="footer-col">
        <h5 data-i18n="footer_contact_title">Kontakt</h5>
        <div class="footer-contact-item">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 13.5a19.79 19.79 0 01-3.07-8.67A2 2 0 012 2.84h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 10.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 17z"/></svg>
          <span data-i18n="contact_phone">+387 61 909 996</span>
        </div>
        <div class="footer-contact-item">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
          <span data-i18n="contact_email">info@metalux.ba</span>
        </div>
        <div class="footer-contact-item">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
          <span data-i18n="contact_address">Sarajevo, Bosna i Hercegovina</span>
        </div>
      </div>
    </div>

    <div class="footer-bottom">
      <span data-i18n="footer_copy">© 2024 Metalux d.o.o. Sarajevo. Sva prava zadržana.</span>
    </div>
  </div>
</footer>`;

  /* ---- INJECT ---- */
  document.addEventListener('DOMContentLoaded', () => {
    // Nav — inject before body content
    const navWrapper = document.createElement('div');
    navWrapper.innerHTML = navHTML;
    document.body.prepend(...navWrapper.childNodes);

    // Footer — inject at end of body
    const footerWrapper = document.createElement('div');
    footerWrapper.innerHTML = footerHTML;
    document.body.append(...footerWrapper.childNodes);
  });
})();
