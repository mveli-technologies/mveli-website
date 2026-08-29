function header(active=''){
  return `<header class="site-header">
    <div class="container nav">
      <a class="brand" href="index.html">
        <img class="brand-logo" src="assets/mveli-logo-reversed-approved.png?v=5" alt="Mveli Technologies Limited">
      </a>

      <nav class="nav-links">
        <a class="${active==='home'?'active':''}" href="index.html">Home</a>
        <a class="${active==='company'?'active':''}" href="company.html">Company</a>
        <a class="${active==='products'?'active':''}" href="products.html">Products</a>
        <a class="${active==='technology'?'active':''}" href="technology.html">Technology</a>
        <a class="${active==='contact'?'active':''}" href="contact.html">Contact</a>
        <a class="nav-cta" href="contact.html">Get in touch</a>
      </nav>

      <button class="menu-btn" aria-label="Open menu">☰</button>
    </div>
  </header>`;
}

function footer(){
  return `<footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a class="brand" href="index.html">
            <img class="brand-logo footer-brand-logo" src="assets/mveli-logo-reversed-approved.png?v=5" alt="Mveli Technologies Limited">
          </a>
          <p style="max-width:320px;color:#9eacc0">Building digital infrastructure for participation, movement and connected experiences.</p>
        </div>

        <div>
          <h4>Company</h4>
          <a href="company.html">About Mveli</a>
          <a href="products.html">Products</a>
          <a href="technology.html">Technology</a>
        </div>

        <div>
          <h4>Contact</h4>
          <a href="mailto:hello@mveli.ng">hello@mveli.ng</a>
          <a href="mailto:legal@mveli.ng">legal@mveli.ng</a>
          <a href="https://mveli.ng">mveli.ng</a>
          <span style="font-size:14px;color:#b8c4d6">Abuja, Nigeria</span>
        </div>

        <div>
          <h4>Legal</h4>
          <a href="privacy.html">Privacy Policy</a>
          <a href="terms.html">Terms of Use</a>
        </div>
      </div>

      <div class="footer-bottom">
        <span>© 2026 MVELI TECHNOLOGIES LIMITED. All rights reserved.</span>
        <span>RC 9807007</span>
      </div>
    </div>
  </footer>`;
}
