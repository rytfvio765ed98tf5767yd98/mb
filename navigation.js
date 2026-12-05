class NavigationMenu extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `

      <style>
         <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        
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
}
  
        .wide-strip {
          position: absolute;
          top: 0; left: 0; width: 100%; height: 6vh;
          background-color: rgb(0, 0, 0); z-index: 10;
          display: flex; align-items: stretch;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }
        .nav-group { flex: 1; display: flex; position: relative; }
        .logo-island { flex: 0 0 120px; display: flex; justify-content: center; align-items: center; background-color: black; border-left: 1px solid rgba(255, 255, 255, 0.1); border-right: 1px solid rgba(255, 255, 255, 0.1); z-index: 11; }
        .logo-island a { display: block; height: 111%; }
        .logo-island img { height: 100%; filter: grayscale(1) brightness(2); }
        
        
        .tile { 
          flex: 1; display: flex; justify-content: center; align-items: center; color: white; 
          text-decoration: none; font-size: 1.3vh; 
          letter-spacing: 2px; border-right: 1px solid rgba(255, 255, 255, 0.1); 
          position: relative; overflow: hidden; transition: color 0.3s;
        }

        .tile img.sitemap-icon {
          height: 3vh;
          width: auto;
          margin-right: 16px;
          vertical-align: middle;
          filter: grayscale(1) brightness(2);
        }
        
        .tile::before {
          content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 2px;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.9), transparent);
          opacity: 0; transition: opacity 0.3s ease;
        }
        
        .tile:hover::before { opacity: 1; }
        .tile:hover { color: #fff; }

        .secondary-anchors { position: absolute; right: 0; top: 100%; width: 33.33%; display: flex; flex-direction: column; align-items: center; pointer-events: none; }
        
   
        .guestbook-tab { 
          pointer-events: auto; 
          text-decoration: none; 
          background: rgba(26, 26, 26, 0.75); 
          border: 1px solid rgba(255, 255, 255, 0.15); 
          border-top: none; 
          padding: 10px 20px; 
          width: fit-content; 
          min-width: 140px; 
          border-radius: 0; 
          transition: background 0.3s, transform 0.3s; 
          display: flex; 
          align-items: center; 
          justify-content: center; 
          gap: 10px; 
        }
        .guestbook-tab:hover { background: #2a2a2a; }
        .guestbook-tab .label-part { font-size: 11px; letter-spacing: 2px; color: white; text-transform: uppercase; opacity: 0.9; }

        .mobile-menu-checkbox, .mobile-top-bar, .mobile-nav-overlay { display: none; }

        @media (max-width: 768px) {
          .wide-strip { display: none !important; }
          .mobile-top-bar { display: flex; flex-direction: row; position: fixed; top: 0; left: 0; width: 100%; height: 80px; background-color: #050505; align-items: stretch; justify-content: space-between; z-index: 9999; border-bottom: 1px solid rgba(255, 255, 255, 0.1); }
          .mobile-logo-left { height: 100%; display: flex; align-items: center; justify-content: center; background-color: #000; padding: 0 20px; }
          .mobile-logo-left img { height: 80px; filter: grayscale(1) brightness(2); }
          .mobile-actions-right { display: flex; align-items: stretch; }
          .sitemap-btn { display: flex; align-items: center; color: rgba(255, 255, 255, 0.85); text-decoration: none; font-size: 12px; padding: 0 16px; background-color: #000; border-left: 1px solid rgba(255, 255, 255, 0.1); }
          
          .sitemap-btn img.sitemap-icon {
            height: 30px;
            width: auto;
            margin-right: 6px;
            vertical-align: middle;
            filter: grayscale(1) brightness(2);
          }

          .hamburger-btn { display: inline-flex; align-items: center; gap: 6px; cursor: pointer; height: 100%; padding: 0 20px; background-color: #000; border-left: 1px solid rgba(255, 255, 255, 0.1); }
          .hamburger-text-left, .hamburger-text-right { color: #fff; font-size: 16px; font-weight: 700; transition: 0.25s; }
          .hamburger-icon { width: 14px; height: 12px; position: relative; }
          .hamburger-icon span { display: block; width: 100%; height: 2px; background: white; position: absolute; transition: 0.3s; }
          .hamburger-icon span:nth-child(1) { top: 0px; } .hamburger-icon span:nth-child(2) { top: 5px; } .hamburger-icon span:nth-child(3) { top: 10px; }
          
          .mobile-menu-checkbox:checked ~ .mobile-top-bar .hamburger-icon span:nth-child(1) { top: 5px; transform: rotate(45deg); }
          .mobile-menu-checkbox:checked ~ .mobile-top-bar .hamburger-icon span:nth-child(2) { opacity: 0; }
          .mobile-menu-checkbox:checked ~ .mobile-top-bar .hamburger-icon span:nth-child(3) { top: 5px; transform: rotate(-45deg); }

          .mobile-nav-overlay { 
            display: flex; position: fixed; top: 80px; left: 0; right: 0; bottom: 0; 
            background: #050505; z-index: 9998; flex-direction: column; align-items: center; 
            justify-content: center; 
            padding: 20px; opacity: 0; pointer-events: none; 
            transition: 0.3s;
          }
          .mobile-menu-checkbox:checked ~ .mobile-nav-overlay { opacity: 1; pointer-events: auto; }
          

          .mobile-primary-links { 
            display: grid; 
            grid-template-columns: repeat(2, 1fr); 
            gap: 15px; 
            width: 100%; 
            max-width: 420px;
            margin: 0 auto;
          }
          
         
          .mobile-primary-links a { 
            display: flex;
            align-items: center;
            justify-content: center;
            aspect-ratio: 1 / 1; 
   
            text-decoration: none; 
            transition: all 0.2s;
            text-align: center;
            padding: 10px;
            box-sizing: border-box;
          }

    
          .tile-main {
            background: rgba(0, 0, 0, 0.5);
            border: 1px solid rgba(255, 255, 255, 0.2);
            color: #fff; 
            font-size: 14px; 
            letter-spacing: 1px;
          }
          
          .tile-main:hover {
            background: rgba(255, 255, 255, 0.08);
            border-color: rgba(255, 255, 255, 0.3);
          }

          .tile-guestbook {
            background: rgba(255, 255, 255, 0.07);
            border: 1px solid rgba(255, 255, 255, 0.21);
            color: #b8b8b8;
            font-size: 13px;
            font-weight: 700;
            text-transform: uppercase;
          }
          
          .tile-guestbook:hover {
            background: rgba(255, 255, 255, 0.05);
            border-color: rgba(204, 204, 204, 0.59);
          }

          .tile-directory {
            background: #1c1c1c;
            border: 1px solid rgba(255, 255, 255, 0.3);
            color: #ffffff;
            font-size: 11px;
            text-transform: uppercase;
            letter-spacing: 2px;
          }

          .tile-directory:hover {
            background: #2a2a2a;
            color: #fff;
            border-color: rgba(255, 255, 255, 0.5);
          }

          .mobile-guestbook, .mobile-bonus { display: none; }
        }
      </style>

      <div class="wide-strip">
          <div class="logo-island"><a href="/index.html"><img src="/images/logo/logo-mb.jpg" alt="MB"></a></div>
      
    
        <div class="nav-group">
          <a href="/works.html" class="tile">WORKS</a>
          <a href="/writings.html" class="tile">WRITINGS</a>

        </div>
          <div class="nav-group">
          <a href="/about.html" class="tile">ABOUT</a>
          <a href="/contact.html" class="tile">CONTACT</a>
          <a href="/sitemap.html" class="tile"><img src="../rip3.webp" alt="" class="sitemap-icon">sitemap</a>
          <div class="secondary-anchors">
            <a href="/directory.html" class="guestbook-tab">
              <span class="label-part">WEB DIRECTORY</span>
            </a>
          </div>
        </div>
      </div>

      <input type="checkbox" id="menu-toggle" class="mobile-menu-checkbox">
      <div class="mobile-top-bar">
        <div class="mobile-logo-left"><a href="/index.html"><img src="/images/logo/logo-mb.jpg" alt="MB"></a></div>
        <div style="flex: 1;"></div>
        <div class="mobile-actions-right">
          <a href="/sitemap.html" class="sitemap-btn"><img src="../rip3.webp" alt="" class="sitemap-icon">sitemap</a>
          <label for="menu-toggle" class="hamburger-btn">
            <span class="hamburger-text-left">M</span>
            <div class="hamburger-icon"><span></span><span></span><span></span></div>
            <span class="hamburger-text-right">NU</span>
          </label>
        </div>
      </div>

      <div class="mobile-nav-overlay">
        <nav class="mobile-primary-links">
          <a href="/works.html" class="tile-main">WORKS</a>
          <a href="/writings.html" class="tile-main">WRITINGS</a>
          <a href="/about.html" class="tile-main">ABOUT</a>
          <a href="/contact.html" class="tile-main">CONTACT</a>
          <a href="https://annoise.atabook.org" target="_blank" class="tile-guestbook">✎ GUESTBOOK</a>
          <a href="/directory.html" class="tile-directory">⟡ DIRECTORY</a>
        </nav>
      </div>
    `;

    const checkbox = this.querySelector('#menu-toggle');
    this.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => { if (checkbox) checkbox.checked = false; });
    });
  }
}
customElements.define('navigation-menu', NavigationMenu);
