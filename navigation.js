class NavigationMenu extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <style>
        @font-face {
          font-family: 'Sohne Breit';
          src: url('fonts/SohneBreit-Buch.woff2') format('woff2'),
               url('fonts/SohneBreit-Buch.woff') format('woff');
          font-weight: 400;
          font-style: normal;
          font-display: swap;
        }

        @font-face {
          font-family: 'Sohne Breit';
          src: url('fonts/SohneBreit-Kraftig.woff2') format('woff2'),
               url('fonts/SohneBreit-Kraftig.woff') format('woff');
          font-weight: 700;
          font-style: normal;
          font-display: swap;
        }

        body {
          font-family: 'Sohne Breit', 'Space Mono', monospace;
          margin: 0;
        }

        .wide-strip {
          position: absolute;
          top: 0; left: 0; width: 100%; height: 6vh;
          background-color: rgb(0, 0, 0); z-index: 10;
          display: flex; align-items: stretch;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }
        .nav-group { flex: 1; display: flex; position: relative; }
        .logo-island {
          flex: 0 0 120px; display: flex; justify-content: center; align-items: center;
          background-color: black;
          border-left: 1px solid rgba(255, 255, 255, 0.1);
          border-right: 1px solid rgba(255, 255, 255, 0.1);
          z-index: 11;
        }
        .logo-island a { display: block; height: 111%; }
        .logo-island img { height: 100%; filter: grayscale(1) brightness(2); }

        .tile {
          flex: 1; display: flex; justify-content: center; align-items: center; 
          background-color: #000;
          color: #fff;
          text-decoration: none; font-size: 1.3vh;
          letter-spacing: 2px; border-right: 1px solid rgba(255, 255, 255, 0.1);
          position: relative; overflow: hidden;
          text-transform: uppercase;
        }

        .tile::before {
          content: ''; 
          position: absolute; 
          inset: 0;
          background: #fff;
          transform: translateY(-102%);
          transition: transform 0.16s steps(3);
          z-index: 1;
        }

        .tile:hover::before { 
          transform: translateY(0); 
        }

        .tile .tile-label,
        .tile img.sitemap-icon {
          position: relative;
          z-index: 2;
          mix-blend-mode: difference;
        }

        .tile img.sitemap-icon {
          text-transform: lowercase;
          height: 3vh;
          width: auto;
          margin-right: 16px;
          vertical-align: middle;
          filter: grayscale(1) brightness(2);
        }

     
        footer.bottom-strip {
          position: fixed !important;
          bottom: 0 !important;
          left: 0 !important;
          right: 0 !important;
          width: 100% !important;
          max-width: 100% !important;
          height: calc(34px + env(safe-area-inset-bottom, 0px)) !important;
          min-height: 34px !important;
          padding: 0 0 env(safe-area-inset-bottom, 0px) 0 !important;
          margin: 0 !important;
          background-color: #000000 !important;
          z-index: 9997 !important;
          display: flex !important;
          flex-direction: row !important;
          align-items: stretch !important;
          justify-content: space-between !important;
          box-sizing: border-box !important;
          border-top: 1px solid rgba(255, 255, 255, 0.15) !important;
          color: rgba(255, 255, 255, 0.75) !important;
          text-transform: lowercase;
          transform: translate3d(0, 100%, 0);
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
          will-change: transform;
        }

        footer.bottom-strip.is-visible {
          transform: translate3d(0, 0, 0);
        }

        footer.bottom-strip .bottom-copyright {
          flex: 1 1 auto;
          min-width: 0;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          padding: 0 10px 0 14px;
          font-size: 11px;
          letter-spacing: 1.5px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        footer.bottom-strip a.bottom-directory-link {
          flex: 0 0 auto;
          margin-left: auto !important;
          margin-right: 0 !important;
          display: flex !important;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          color: #fff !important;
          font-size: 11px;
          letter-spacing: 2px;
          text-transform: lowercase;
          padding: 0 18px;
          border-left: 1px solid rgba(255, 255, 255, 0.15);
          position: relative;
          overflow: hidden;
          transition: color 0.3s;
          white-space: nowrap;
        }

        footer.bottom-strip a.bottom-directory-link::before {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 2px;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.9), transparent);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        footer.bottom-strip a.bottom-directory-link:hover::before {
          opacity: 1;
        }

        .mobile-menu-checkbox, .mobile-top-bar, .mobile-nav-overlay { display: none; }

        @media (max-width: 768px) {
          .wide-strip { display: none !important; }
          .mobile-top-bar {
            display: flex; flex-direction: row; position: fixed; top: 0; left: 0;
            width: 100%; height: 70px; background-color: #000;
            align-items: stretch; justify-content: space-between; z-index: 9999;
            border-bottom: 1px solid #262626;
          }
          .mobile-logo-left {
            height: 100%; display: flex; align-items: center; justify-content: center;
            background-color: #000; padding: 0 16px;
            border-right: 1px solid #1a1a1a;
          }
          .mobile-logo-left img { height: 58px; filter: grayscale(1) brightness(2); }
          .mobile-actions-right { display: flex; align-items: stretch; }
          .sitemap-btn {
            display: flex; align-items: center; color: #ccc;
            text-decoration: none; font-size: 12px; letter-spacing: 1px;
            padding: 0 14px;
            background-color: #000; border-left: 1px solid #262626;
            text-transform: lowercase;
            -webkit-tap-highlight-color: transparent;
          }
          .sitemap-btn:active {
            background-color: #161616;
            color: #fff;
          }

          .sitemap-btn img.sitemap-icon {
            height: 24px;
            width: auto;
            margin-right: 7px;
            vertical-align: middle;
            filter: grayscale(1) brightness(2);
          }

          .hamburger-btn {
            display: inline-flex; align-items: center; justify-content: center;
            gap: 8px; cursor: pointer;
            height: 100%; min-width: 108px; padding: 0 18px; background-color: #000;
            border-left: 1px solid #262626;
            text-transform: uppercase;
            position: relative;
            overflow: hidden;
            user-select: none;
            box-sizing: border-box;
            -webkit-tap-highlight-color: transparent;
          }

          .hamburger-btn::before {
            content: "";
            position: absolute;
            inset: 0;
            background: #fff;
            transform: translateY(102%);
            transition: transform 0.16s steps(3);
            z-index: 1;
          }

          .mobile-menu-checkbox:checked ~ .mobile-top-bar .hamburger-btn::before {
            transform: translateY(0);
          }

          .hamburger-text-left,
          .hamburger-text-right,
          .hamburger-icon {
            position: relative;
            z-index: 2;
            mix-blend-mode: difference;
          }

          .hamburger-text-left, .hamburger-text-right {
            color: #fff;
            font-size: 15px;
            font-weight: 700;
            letter-spacing: 1.5px;
          }

          .hamburger-icon {
            width: 18px;
            height: 14px;
            position: relative;
            flex-shrink: 0;
          }

          .hamburger-icon span {
            display: block;
            width: 100%;
            height: 2px;
            background: #fff;
            position: absolute;
            left: 0;
            transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), top 0.25s ease, opacity 0.2s ease;
          }
          .hamburger-icon span:nth-child(1) { top: 1px; }
          .hamburger-icon span:nth-child(2) { top: 6px; }
          .hamburger-icon span:nth-child(3) { top: 11px; }

          .mobile-menu-checkbox:checked ~ .mobile-top-bar .hamburger-icon span:nth-child(1) {
            top: 6px; transform: rotate(45deg);
          }
          .mobile-menu-checkbox:checked ~ .mobile-top-bar .hamburger-icon span:nth-child(2) {
            opacity: 0;
          }
          .mobile-menu-checkbox:checked ~ .mobile-top-bar .hamburger-icon span:nth-child(3) {
            top: 6px; transform: rotate(-45deg);
          }

          .mobile-nav-overlay {
            display: flex;
            position: fixed;
            top: 70px;
            left: 0;
            right: 0;
            bottom: 0;
            background: #000;
            z-index: 9998;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 20px 16px;
            box-sizing: border-box;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.18s steps(3);
            overflow-y: auto;
          }

          .mobile-menu-checkbox:checked ~ .mobile-nav-overlay {
            opacity: 1;
            pointer-events: auto;
          }

          .mobile-primary-links {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            width: 100%;
            max-width: 440px;
            margin: 0 auto;
            border-top: 1px solid #262626;
            border-left: 1px solid #262626;
            background: #000;
          }

          .mobile-primary-links a {
            display: flex;
            align-items: center;
            justify-content: center;
            aspect-ratio: 1 / 1;
            text-decoration: none;
            padding: 16px;
            box-sizing: border-box;
            text-transform: uppercase;
            text-align: center;
            border-right: 1px solid #262626;
            border-bottom: 1px solid #262626;
            background: #000;
            position: relative;
            overflow: hidden;
            user-select: none;
            -webkit-tap-highlight-color: transparent;
          }

          .mobile-primary-links a::before {
            content: "";
            position: absolute;
            inset: 0;
            background: #fff;
            transform: translateY(102%);
            transition: transform 0.16s steps(3);
            z-index: 1;
          }

          .mobile-primary-links a:hover::before,
          .mobile-primary-links a:active::before,
          .mobile-primary-links a.is-pressed::before {
            transform: translateY(0);
          }

          .mobile-primary-links .tile-label {
            position: relative;
            z-index: 2;
            color: #fff;
            mix-blend-mode: difference;
            font-size: 16px;
            font-weight: 700;
            letter-spacing: 2px;
            line-height: 1.3;
          }

          .tile-guestbook {
            background: #070707;
          }

          .tile-directory {
            grid-column: 1 / -1;
            aspect-ratio: auto !important;
            min-height: 76px;
            background: #0d0d0d;
          }

          /* DOPASOWANIE DOLNEGO PASKA DO MAŁYCH EKRANÓW */
          footer.bottom-strip {
            height: calc(38px + env(safe-area-inset-bottom, 0px)) !important;
            min-height: 38px !important;
          }

          footer.bottom-strip .bottom-copyright {
            padding: 0 8px 0 12px;
            font-size: 9.5px;
            letter-spacing: 0.6px;
          }

          footer.bottom-strip a.bottom-directory-link {
            font-size: 10px;
            letter-spacing: 1px;
            padding: 0 12px;
          }

          .mobile-guestbook, .mobile-bonus { display: none; }
        }
      </style>

      <div class="wide-strip">
        <div class="logo-island"><a href="/index.html"><img src="/images/logo/logo-mb.jpg" alt="mb"></a></div>

        <div class="nav-group">
          <a href="/works.html" class="tile" data-label="works"><span class="tile-label">works</span></a>
        </div>

        <div class="nav-group">
          <a href="/about.html" class="tile" data-label="about"><span class="tile-label">about</span></a>
          <a href="/contact.html" class="tile" data-label="contact"><span class="tile-label">contact</span></a>
          <a href="/sitemap.html" class="tile" data-label="sitemap"><img src="../rip3.webp" alt="" class="sitemap-icon"><span class="tile-label">sitemap</span></a>
        </div>
      </div>

      <input type="checkbox" id="menu-toggle" class="mobile-menu-checkbox">
      <div class="mobile-top-bar">
        <div class="mobile-logo-left"><a href="/index.html"><img src="/images/logo/logo-mb.jpg" alt="mb"></a></div>
        <div style="flex: 1;"></div>
        <div class="mobile-actions-right">
          <a href="/sitemap.html" class="sitemap-btn"><img src="../rip3.webp" alt="" class="sitemap-icon">sitemap</a>
          <label for="menu-toggle" class="hamburger-btn" aria-label="Menu">
            <span class="hamburger-text-left">m</span>
            <div class="hamburger-icon"><span></span><span></span><span></span></div>
            <span class="hamburger-text-right">nu</span>
          </label>
        </div>
      </div>

      <div class="mobile-nav-overlay">
        <nav class="mobile-primary-links">
          <a href="/works.html" class="tile-main" data-label="works">
            <span class="tile-label">works</span>
          </a>
          <a href="/about.html" class="tile-main" data-label="about">
            <span class="tile-label">about</span>
          </a>
          <a href="/contact.html" class="tile-main" data-label="contact">
            <span class="tile-label">contact</span>
          </a>
          <a href="https://annoise.atabook.org" target="_blank" class="tile-guestbook" data-label="guestbook">
            <span class="tile-label">guestbook</span>
          </a>
          <a href="/directory.html" class="tile-directory" data-label="web directory">
            <span class="tile-label">web directory</span>
          </a>
        </nav>
      </div>

      <footer class="bottom-strip">
        <span class="bottom-copyright">© maja braumberger. all rights reserved.</span>
        <a href="/directory.html" class="bottom-directory-link">web directory</a>
      </footer>
    `;

    const scrambleChars = "+#x*:./\\";
    const scrambleText = (element, targetText) => {
      if (!element) return;
      clearInterval(element._scrambleTimer);
      let frame = 0;
      const totalFrames = 3;

      element._scrambleTimer = setInterval(() => {
        if (frame >= totalFrames) {
          clearInterval(element._scrambleTimer);
          element.textContent = targetText;
          return;
        }
        element.textContent = targetText
          .split("")
          .map(char => (char === " " ? " " : scrambleChars[Math.floor(Math.random() * scrambleChars.length)]))
          .join("");
        frame++;
      }, 35);
    };

    const checkbox = this.querySelector('#menu-toggle');
    if (checkbox) {
      checkbox.addEventListener('change', () => {
        document.body.style.overflow = checkbox.checked ? 'hidden' : '';
        if (checkbox.checked) {
          this.querySelectorAll('.mobile-primary-links a').forEach(tile => {
            tile.classList.remove('is-pressed');
            const label = tile.querySelector('.tile-label');
            if (label) scrambleText(label, tile.dataset.label);
          });
        }
      });
    }

    this.querySelectorAll('.wide-strip .tile, .mobile-primary-links a').forEach(tile => {
      const label = tile.querySelector('.tile-label');
      tile.addEventListener('mouseenter', () => scrambleText(label, tile.dataset.label));
      tile.addEventListener('touchstart', () => {
        tile.classList.add('is-pressed');
        scrambleText(label, tile.dataset.label);
      }, { passive: true });
    });

    this.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        if (checkbox) {
          checkbox.checked = false;
          document.body.style.overflow = '';
        }
      });
    });

    const bottomStrip = this.querySelector('.bottom-strip');
    if (bottomStrip && document.body) {

      document.querySelectorAll('body > footer.bottom-strip').forEach(el => el.remove());
      document.body.appendChild(bottomStrip);

      const handleScroll = () => {
        const isMobile = window.innerWidth <= 768;
        const scrollThreshold = isMobile ? 60 : 250;
        const isShortPage = document.documentElement.scrollHeight <= window.innerHeight + 80;

        if (window.scrollY > scrollThreshold || (isMobile && isShortPage)) {
          bottomStrip.classList.add('is-visible');
        } else {
          bottomStrip.classList.remove('is-visible');
        }
      };

      window.addEventListener('scroll', handleScroll, { passive: true });
      window.addEventListener('resize', handleScroll, { passive: true });
      handleScroll();
    }
  }
}
customElements.define('navigation-menu', NavigationMenu);
