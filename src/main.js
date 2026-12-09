import './style.css'

const app = document.querySelector('#app')

app.innerHTML = `
  <div class="scroll-progress" id="scrollProgress" aria-hidden="true"></div>

  <div class="topbar">
    <div class="container topbar__inner">
      <span class="topbar__gstin" title="GSTIN 06BJJPL6519G2Z2">
        <span class="topbar__gstin-full">GSTIN: 06BJJPL6519G2Z2</span>
        <span class="topbar__gstin-short">GSTIN · 06BJJPL…</span>
      </span>
      <span class="topbar__bless">!! जय श्री श्याम !!</span>
      <a href="tel:+917419231588">M. 7419231588</a>
    </div>
  </div>
  <div class="nav-backdrop" id="navBackdrop" hidden></div>

  <header class="header" id="header">
    <div class="container header__inner">
      <a class="logo" href="#home" aria-label="Global Solar Hub home">
        <span class="logo__mark" aria-hidden="true">
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="logoBg" x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
                <stop stop-color="#14A855"/><stop offset="1" stop-color="#06532A"/>
              </linearGradient>
              <linearGradient id="logoSun" x1="40" y1="8" x2="56" y2="28" gradientUnits="userSpaceOnUse">
                <stop stop-color="#FFE28A"/><stop offset="1" stop-color="#F0B429"/>
              </linearGradient>
              <linearGradient id="logoPanel" x1="16" y1="38" x2="40" y2="54" gradientUnits="userSpaceOnUse">
                <stop stop-color="#7DD3FC"/><stop offset="1" stop-color="#0284C7"/>
              </linearGradient>
            </defs>
            <rect width="64" height="64" rx="16" fill="url(#logoBg)"/>
            <circle cx="27" cy="33" r="17" fill="rgba(232,245,238,0.12)" stroke="#F4FFF8" stroke-width="2"/>
            <ellipse cx="27" cy="33" rx="7.5" ry="17" stroke="#F4FFF8" stroke-width="1.5" opacity=".95"/>
            <path d="M11 33h32" stroke="#F4FFF8" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M12.8 25.2h28.4M12.8 40.8h28.4" stroke="#F4FFF8" stroke-width="1.25" stroke-linecap="round" opacity=".8"/>
            <circle cx="46" cy="18" r="7.5" fill="url(#logoSun)"/>
            <g stroke="#FFD764" stroke-width="2" stroke-linecap="round">
              <path d="M46 6.5v2.8M46 26.7v2.8M34.5 18h2.8M54.7 18h2.8"/>
              <path d="M37.8 9.8l2 2M52.2 24.2l2 2M52.2 9.8l-2 2M37.8 24.2l2-2"/>
            </g>
            <g transform="translate(17 41)">
              <rect width="9" height="7" rx="1.2" fill="url(#logoPanel)"/>
              <rect x="10.5" width="9" height="7" rx="1.2" fill="url(#logoPanel)" opacity=".9"/>
              <rect x="21" width="9" height="7" rx="1.2" fill="url(#logoPanel)" opacity=".8"/>
              <path d="M0 3.5h30M4.5 0v7M15 0v7M25.5 0v7" stroke="rgba(255,255,255,0.45)" stroke-width="1"/>
            </g>
          </svg>
        </span>
        <span class="logo__text">
          <strong>GLOBAL SOLAR HUB</strong>
          <small>Govt. Authorised State Vendor</small>
        </span>
      </a>
      <nav class="nav" id="nav" aria-label="Primary">
        <a href="#solutions">Solutions</a>
        <a href="#subsidy">Subsidy</a>
        <a href="#why">Why Us</a>
        <a href="#about">About</a>
        <a href="#leadership">Leadership</a>
        <a href="#faq">FAQ</a>
        <a href="#contact">Contact</a>
      </nav>
      <div class="header__actions">
        <a class="btn btn--ghost" href="https://wa.me/917419231588" target="_blank" rel="noopener">WhatsApp</a>
        <a class="btn btn--wa-icon" href="https://wa.me/917419231588" target="_blank" rel="noopener" aria-label="WhatsApp">
          <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16.1 3C9.4 3 4 8.4 4 15.1c0 2.1.6 4.2 1.6 6L4 29l8.1-1.6c1.7.9 3.7 1.4 5.7 1.4 6.7 0 12.1-5.4 12.1-12.1S22.8 3 16.1 3zm0 22.1c-1.8 0-3.5-.5-5-1.3l-.4-.2-4.8 1 1-4.7-.2-.4c-1-1.6-1.5-3.4-1.5-5.3 0-5.5 4.5-10 10-10s10 4.5 10 10-4.5 10.9-9.1 10.9zm5.5-7.5c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.1-.2.2-.3.2-.6.1-1.6-.8-2.7-1.4-3.7-3.2-.3-.5.3-.4.8-1.4.1-.2 0-.4 0-.5-.1-.2-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3 1.7.7 2.1.7 2.9.6.9-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4 0-.2-.2-.3-.5-.4z"/></svg>
        </a>
        <a class="btn btn--primary btn--shine" href="tel:+917419231588">Call Now</a>
        <button class="nav-toggle" id="navToggle" aria-label="Open menu" aria-expanded="false">
          <span></span><span></span>
        </button>
      </div>
    </div>
  </header>

  <main>
    <section class="hero" id="home">
      <div class="hero__media" aria-hidden="true">
        <picture>
          <source media="(max-width: 640px)" srcset="/images/banner.jpg" />
          <img src="/images/storefront-1.jpg" alt="" class="hero__img" id="heroImg" />
        </picture>
        <div class="hero__shade"></div>
        <div class="hero__glow"></div>
        <div class="hero__rays"></div>
        <div class="hero__particles">
          <span></span><span></span><span></span><span></span><span></span><span></span>
        </div>
      </div>
      <div class="container hero__content">
        <p class="hero__badge"><span class="pulse-dot"></span> Govt. Authorised State Vendor · Hansi &amp; Julana</p>
        <p class="hero__brand">GLOBAL SOLAR HUB</p>
        <h1>Smart solar for every rooftop in Hansi</h1>
        <p class="hero__lead">
          PM सूर्य घर मुफ्त बिजली योजना · On-grid, off-grid &amp; hybrid systems at wholesale rates.
        </p>
        <div class="hero__cta">
          <a class="btn btn--primary btn--lg btn--shine" href="tel:+917419231588">Get free site survey</a>
          <a class="btn btn--light btn--lg" href="#subsidy">View subsidy offers</a>
        </div>
        <ul class="hero__pills" aria-label="Highlights">
          <li>Govt. Authorised Vendor</li>
          <li>UDYAM Registered</li>
          <li>Hansi &amp; Julana, Haryana</li>
        </ul>
      </div>
      <a class="hero__scroll" href="#solutions" aria-label="Scroll to solutions">
        <span></span>
      </a>
    </section>

    <section class="trust-strip" aria-label="Key highlights">
      <div class="container trust-strip__grid" id="stats">
        <article class="stat reveal">
          <p class="stat__value"><span data-count="25" data-suffix="+">0</span></p>
          <p class="stat__label">Years panel warranty</p>
        </article>
        <article class="stat reveal reveal-delay-1">
          <p class="stat__value"><span data-count="80" data-suffix="%">0</span></p>
          <p class="stat__label">Bill savings potential</p>
        </article>
        <article class="stat reveal reveal-delay-2">
          <p class="stat__value"><span data-count="3" data-suffix="">0</span></p>
          <p class="stat__label">System types available</p>
        </article>
        <article class="stat reveal reveal-delay-3">
          <p class="stat__value"><span data-count="8" data-suffix="+">0</span></p>
          <p class="stat__label">Premium brands stocked</p>
        </article>
      </div>
    </section>

    <section class="solutions" id="solutions">
      <div class="container">
        <div class="section-head reveal">
          <p class="eyebrow">End-to-end solar</p>
          <h2>Solar solutions for every need</h2>
          <p>From residential rooftops to commercial projects — efficient, affordable, and subsidy-ready.</p>
        </div>
        <div class="solution-grid stagger">
          <article class="solution-card reveal">
            <div class="solution-card__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none"><path d="M4 20V10l8-6 8 6v10H4z" stroke="currentColor" stroke-width="1.8"/><path d="M10 20v-6h4v6" stroke="currentColor" stroke-width="1.8"/></svg>
            </div>
            <h3>Residential</h3>
            <p>Power your home with clean energy under PM Surya Ghar Muft Bijli Yojana.</p>
          </article>
          <article class="solution-card reveal">
            <div class="solution-card__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none"><rect x="3" y="8" width="18" height="12" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M7 8V6a5 5 0 0 1 10 0v2" stroke="currentColor" stroke-width="1.8"/></svg>
            </div>
            <h3>Commercial</h3>
            <p>Cut operating costs and boost ROI with reliable on-grid solar systems.</p>
          </article>
          <article class="solution-card reveal">
            <div class="solution-card__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none"><path d="M13 2 4 14h7l-1 8 10-14h-7l1-6z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>
            </div>
            <h3>On-Grid · Off-Grid · Hybrid</h3>
            <p>Choose the right setup for your load, backup needs, and roof space.</p>
          </article>
          <article class="solution-card reveal">
            <div class="solution-card__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><path d="M12 7v10M9.5 9.5c.6-1 1.5-1.5 2.5-1.5 1.4 0 2.5.8 2.5 2s-1.1 2-2.5 2c-1.4 0-2.5.8-2.5 2s1.1 2 2.5 2c1 0 1.9-.5 2.5-1.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
            </div>
            <h3>Govt. Subsidy</h3>
            <p>Complete paperwork support so you claim the maximum available subsidy.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="benefits">
      <div class="container benefits__grid">
        <div class="benefits__copy reveal">
          <p class="eyebrow">Switch to solar</p>
          <h2>Clean energy. Lower bills. Brighter tomorrow.</h2>
          <p>High-quality panels, professional installation, and long-term performance — with wholesale pricing from Global Solar Hub.</p>
          <ul class="check-list stagger">
            <li class="reveal">Up to 80% savings on electricity bills</li>
            <li class="reveal">25+ years panel performance warranty</li>
            <li class="reveal">Inverter &amp; battery available in-store</li>
            <li class="reveal">Expert guidance in simple language</li>
          </ul>
        </div>
        <div class="benefits__visual reveal reveal-delay-1">
          <div class="media-frame media-frame--photo">
            <img
              src="/images/storefront-2.jpg"
              alt="Global Solar Hub storefront in Hansi with shop banner"
              loading="lazy"
            />
          </div>
        </div>
      </div>
      <div class="container banner-strip reveal">
        <div class="media-frame media-frame--banner">
          <img
            src="/images/banner.jpg"
            alt="Global Solar Hub shop banner — PM Surya Ghar Muft Bijli Yojana, partner brands and subsidy offers"
            loading="lazy"
          />
        </div>
      </div>
    </section>

    <section class="subsidy" id="subsidy">
      <div class="container">
        <div class="section-head section-head--light reveal">
          <p class="eyebrow">PM सूर्य घर मुफ्त बिजली योजना</p>
          <h2>Save more with government subsidy</h2>
          <p>Authorised state vendor support for residential rooftop solar in Haryana.</p>
        </div>
        <div class="subsidy-grid">
          <article class="subsidy-card reveal">
            <div class="subsidy-card__glow" aria-hidden="true"></div>
            <p class="subsidy-card__size">2 kW Solar</p>
            <p class="subsidy-card__amount">₹1,10,000<span>*</span></p>
            <p class="subsidy-card__note">तक सब्सिडी</p>
          </article>
          <article class="subsidy-card reveal reveal-delay-1">
            <div class="subsidy-card__glow" aria-hidden="true"></div>
            <p class="subsidy-card__size">3 kW – 10 kW</p>
            <p class="subsidy-card__amount">₹78,000<span>*</span></p>
            <p class="subsidy-card__note">तक सब्सिडी</p>
          </article>
        </div>
        <p class="subsidy-disclaimer reveal">*Subsidy as per applicable government scheme norms. Final amount depends on eligibility and approval.</p>
        <div class="subsidy-cta reveal">
          <a class="btn btn--sun btn--lg btn--shine" href="tel:+917419231588">Check your subsidy eligibility</a>
        </div>
      </div>
    </section>

    <section class="process" id="why">
      <div class="container">
        <div class="section-head reveal">
          <p class="eyebrow">Why Global Solar Hub</p>
          <h2>Hassle-free solar, start to finish</h2>
          <p>Consultation, paperwork, installation, and after-sales — handled for you.</p>
        </div>
        <div class="process-grid stagger">
          <article class="process-card reveal"><span>01</span><h3>Authorised Govt. Vendor</h3><p>Smooth subsidy process under PM Surya Ghar Muft Bijli Yojana.</p></article>
          <article class="process-card reveal"><span>02</span><h3>Wholesale Rates</h3><p>सोलर ही सोलर, होलसेल रेटो पर — premium brands at fair prices.</p></article>
          <article class="process-card reveal"><span>03</span><h3>Subsidy &amp; Paperwork</h3><p>We manage documentation and approvals so you don’t run around.</p></article>
          <article class="process-card reveal"><span>04</span><h3>Professional Install</h3><p>Neat, safe mounting and wiring by trained technicians.</p></article>
          <article class="process-card reveal"><span>05</span><h3>Tier-1 Brands</h3><p>Waaree, Tata, Adani, UTL, Luminous, Havells, Oswal, Smarten.</p></article>
          <article class="process-card reveal"><span>06</span><h3>After-Sales Support</h3><p>Local Hansi &amp; Julana teams for guidance, maintenance tips, and service.</p></article>
        </div>
      </div>
    </section>

    <section class="brands">
      <div class="container">
        <div class="section-head reveal">
          <p class="eyebrow">Trusted products</p>
          <h2>Our top brands</h2>
        </div>
      </div>
      <div class="brand-marquee" aria-label="Partner brands">
        <div class="brand-marquee__track">
          <div class="brand-row">
            <span>WAAREE</span><span>TATA</span><span>adani</span><span>UTL</span><span>LUMINOUS</span><span>HAVELLS</span><span>OSWAL</span><span>Smarten</span>
          </div>
          <div class="brand-row" aria-hidden="true">
            <span>WAAREE</span><span>TATA</span><span>adani</span><span>UTL</span><span>LUMINOUS</span><span>HAVELLS</span><span>OSWAL</span><span>Smarten</span>
          </div>
        </div>
      </div>
    </section>

    <section class="about" id="about">
      <div class="container">
        <div class="about__grid">
          <div class="about__copy reveal">
            <p class="eyebrow">About us</p>
            <h2>Powering Hansi &amp; Julana with clean, affordable solar</h2>
            <p>
              Global Solar Hub is a proprietorship led by <strong>Lovkesh Sain</strong> and Co-Founder <strong>Deepak Sain</strong>,
              based near Gas Agency Road, Amar Market, Hansi (Hisar), Haryana — with a franchise presence in
              <strong>Julana, Jind</strong>.
              We are GST registered and Udyam Micro enterprise, focused on making rooftop solar simple for every household and shop.
            </p>
          </div>
          <figure class="about__visual reveal reveal-delay-1 media-frame">
            <img src="/images/office-1.jpg" alt="Global Solar Hub consultation office in Hansi" loading="lazy" />
          </figure>
        </div>
        <ul class="meta-list reveal">
          <li><strong>Trade name</strong> GLOBAL SOLAR HUB</li>
          <li><strong>Proprietor</strong> Lovkesh</li>
          <li><strong>GSTIN</strong> 06BJJPL6519G2Z2</li>
          <li><strong>Udyam</strong> UDYAM-HR-06-0098409</li>
          <li class="meta-list__wide"><strong>Head office</strong> Near Gas Agency Road, Amar Market, Mochi Mohalla, Hansi, Hisar, Haryana 125033</li>
          <li class="meta-list__wide"><strong>Franchise</strong> Julana, Jind, Haryana</li>
        </ul>
      </div>
    </section>

    <section class="leadership" id="leadership">
      <div class="container">
        <div class="section-head reveal">
          <p class="eyebrow">Our leadership</p>
          <h2>Founders behind Global Solar Hub</h2>
          <p>Guiding every installation with honesty, local service, and customer-first values.</p>
        </div>
        <div class="leadership-grid">
          <article class="leader-card reveal">
            <div class="leader-card__photo">
              <img src="/images/lovkesh-sain.jpg" alt="Lovkesh Sain, Founder and Managing Director" loading="lazy" />
            </div>
            <div class="leader-card__body">
              <p class="leader-card__role">Founder &amp; Managing Director</p>
              <h3>Lovkesh Sain</h3>
              <p>
                Leading Global Solar Hub with a focus on quality solar systems, transparent pricing,
                and complete support under PM सूर्य घर मुफ्त बिजली योजना.
              </p>
            </div>
          </article>
          <article class="leader-card reveal reveal-delay-1">
            <div class="leader-card__photo">
              <img src="/images/deepak-sain.jpg" alt="Deepak Sain, Co-Founder" loading="lazy" />
            </div>
            <div class="leader-card__body">
              <p class="leader-card__role">Co-Founder</p>
              <h3>Deepak Sain</h3>
              <p>
                Supporting operations, customer guidance, and day-to-day delivery so families across Hansi and Julana
                get a smooth solar journey from survey to installation.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="message">
      <div class="container message__inner reveal">
        <blockquote>
          <p>
            Our vision is to make renewable energy accessible and affordable for every family in Hansi, Julana, and nearby areas.
            Quality products, honest pricing, and clear guidance — that is how we build lasting trust with our customers.
          </p>
          <footer>— Lovkesh Sain, Founder &amp; Managing Director</footer>
        </blockquote>
      </div>
    </section>

    <section class="office" id="office">
      <div class="container">
        <div class="section-head reveal">
          <p class="eyebrow">Visit us</p>
          <h2>Our locations</h2>
          <p>Head office in Hansi and franchise support in Julana — walk in for a free assessment, products, and subsidy guidance.</p>
        </div>
        <div class="locations-grid">
          <article class="location-card reveal">
            <p class="location-card__tag">Head office</p>
            <h3>Hansi, Hisar</h3>
            <p>Near Gas Agency Road, Amar Market, Mochi Mohalla, Hansi, Hisar, Haryana 125033</p>
            <p class="location-card__note">Consultation office · panels, inverters &amp; batteries</p>
          </article>
          <article class="location-card reveal reveal-delay-1">
            <p class="location-card__tag">Franchise</p>
            <h3>Julana, Jind</h3>
            <p>Global Solar Hub franchise serving Julana and nearby areas in Jind district, Haryana.</p>
            <p class="location-card__note">Local sales · survey &amp; installation support</p>
          </article>
        </div>
        <div class="office-gallery">
          <figure class="office-gallery__main reveal media-frame">
            <img src="/images/office-1.jpg" alt="Global Solar Hub consultation office with glass desk and client seating" />
          </figure>
          <figure class="office-gallery__side reveal reveal-delay-1 media-frame">
            <img src="/images/office-2.jpg" alt="Modern Global Solar Hub office interior" />
          </figure>
          <figure class="office-gallery__side reveal reveal-delay-2 media-frame">
            <img src="/images/storefront-2.jpg" alt="Global Solar Hub storefront in Hansi" />
          </figure>
        </div>
      </div>
    </section>

    <section class="faq" id="faq">
      <div class="container faq__layout">
        <aside class="faq__aside reveal">
          <div class="section-head">
            <p class="eyebrow">FAQ</p>
            <h2>Frequently asked questions</h2>
            <p>Quick answers about rooftop solar, subsidy, and installation in Hansi &amp; Julana.</p>
          </div>
          <div class="faq-help">
            <p class="faq-help__title">Still have a question?</p>
            <p>Talk to our team for a free site survey and subsidy guidance.</p>
            <div class="faq-help__actions">
              <a class="btn btn--primary" href="tel:+917419231588">Call 7419231588</a>
              <a class="btn btn--ghost" href="https://wa.me/917419231588" target="_blank" rel="noopener">WhatsApp</a>
            </div>
          </div>
        </aside>
        <div class="faq-list reveal reveal-delay-1" id="faqList">
          <details open>
            <summary>What is a solar power system?</summary>
            <p>A solar power system uses panels to convert sunlight into electricity for your home or business, cutting bills while using clean renewable energy.</p>
          </details>
          <details>
            <summary>Can solar really reduce my electricity bill to zero?</summary>
            <p>With the right system size and net metering, many homes see bills drop sharply — often close to ₹0 depending on usage and generation.</p>
          </details>
          <details>
            <summary>How much roof space do I need?</summary>
            <p>Typically about 100 sq. ft. per 1 kW. Exact space depends on panel type and mounting structure — we confirm during a free site survey.</p>
          </details>
          <details>
            <summary>Is government subsidy available?</summary>
            <p>Yes. Under PM सूर्य घर मुफ्त बिजली योजना, residential rooftop solar can get subsidy support. We help with eligibility and paperwork.</p>
          </details>
          <details>
            <summary>How long does installation take?</summary>
            <p>Most residential systems are installed within 1–3 days after approvals and material readiness, depending on size and site conditions.</p>
          </details>
          <details>
            <summary>Do you sell inverters and batteries?</summary>
            <p>Yes — inverter and battery solutions are available at our Hansi store, including trusted brands like Luminous and others we stock.</p>
          </details>
        </div>
      </div>
    </section>

    <section class="contact" id="contact">
      <div class="container contact__grid">
        <div class="contact__copy reveal">
          <p class="eyebrow">Get in touch</p>
          <h2>Talk to our solar experts today</h2>
          <p>Call, WhatsApp, or visit Hansi / Julana — Mon–Sat, daytime hours.</p>
          <ul class="contact-details">
            <li>
              <span>Phone</span>
              <a href="tel:+917419231588">7419231588</a>
            </li>
            <li>
              <span>Email</span>
              <a href="mailto:officialglobalsolarhub@gmail.com">officialglobalsolarhub@gmail.com</a>
            </li>
            <li>
              <span>Head office</span>
              <address>Global Solar Hub, Near Gas Agency Road, Amar Market, Mochi Mohalla, Hansi, Hisar, Haryana 125033</address>
            </li>
            <li>
              <span>Franchise</span>
              <address>Global Solar Hub Franchise, Julana, Jind, Haryana</address>
            </li>
            <li>
              <span>Social</span>
              <div class="social-links">
                <a href="https://instagram.com/globalsolarhub" target="_blank" rel="noopener">Instagram @globalsolarhub</a>
                <a href="https://www.facebook.com/search/top?q=GLOBAL%20SOLAR%20HUB" target="_blank" rel="noopener">Facebook · GLOBAL SOLAR HUB</a>
              </div>
            </li>
          </ul>
        </div>
        <form class="contact-form reveal reveal-delay-1" id="leadForm">
          <h3>Request a callback</h3>
          <label>
            Name
            <input type="text" name="name" required placeholder="Your name" autocomplete="name" />
          </label>
          <label>
            Phone
            <input type="tel" name="phone" required placeholder="10-digit mobile" autocomplete="tel" pattern="[0-9]{10}" />
          </label>
          <label>
            Interested in
            <select name="interest">
              <option>2 kW rooftop (subsidy)</option>
              <option>3–10 kW rooftop</option>
              <option>Off-grid / Hybrid</option>
              <option>Inverter / Battery</option>
              <option>Commercial solar</option>
            </select>
          </label>
          <label>
            Message
            <textarea name="message" rows="3" placeholder="Roof size, monthly bill, or any question"></textarea>
          </label>
          <button type="submit" class="btn btn--primary btn--lg btn--block">Send on WhatsApp</button>
          <p class="form-note">Opens WhatsApp with your details to +91 7419231588.</p>
        </form>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="container footer__inner">
      <div class="footer__brand">
        <div class="footer__brand-row">
          <span class="logo__mark logo__mark--sm" aria-hidden="true">
            <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="fBg" x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
                  <stop stop-color="#14A855"/><stop offset="1" stop-color="#06532A"/>
                </linearGradient>
                <linearGradient id="fSun" x1="40" y1="8" x2="56" y2="28" gradientUnits="userSpaceOnUse">
                  <stop stop-color="#FFE28A"/><stop offset="1" stop-color="#F0B429"/>
                </linearGradient>
                <linearGradient id="fPanel" x1="16" y1="38" x2="40" y2="54" gradientUnits="userSpaceOnUse">
                  <stop stop-color="#7DD3FC"/><stop offset="1" stop-color="#0284C7"/>
                </linearGradient>
              </defs>
              <rect width="64" height="64" rx="16" fill="url(#fBg)"/>
              <circle cx="27" cy="33" r="17" fill="rgba(232,245,238,0.12)" stroke="#F4FFF8" stroke-width="2"/>
              <ellipse cx="27" cy="33" rx="7.5" ry="17" stroke="#F4FFF8" stroke-width="1.5" opacity=".95"/>
              <path d="M11 33h32" stroke="#F4FFF8" stroke-width="1.5" stroke-linecap="round"/>
              <path d="M12.8 25.2h28.4M12.8 40.8h28.4" stroke="#F4FFF8" stroke-width="1.25" stroke-linecap="round" opacity=".8"/>
              <circle cx="46" cy="18" r="7.5" fill="url(#fSun)"/>
              <g stroke="#FFD764" stroke-width="2" stroke-linecap="round">
                <path d="M46 6.5v2.8M46 26.7v2.8M34.5 18h2.8M54.7 18h2.8"/>
                <path d="M37.8 9.8l2 2M52.2 24.2l2 2M52.2 9.8l-2 2M37.8 24.2l2-2"/>
              </g>
              <g transform="translate(17 41)">
                <rect width="9" height="7" rx="1.2" fill="url(#fPanel)"/>
                <rect x="10.5" width="9" height="7" rx="1.2" fill="url(#fPanel)" opacity=".9"/>
                <rect x="21" width="9" height="7" rx="1.2" fill="url(#fPanel)" opacity=".8"/>
                <path d="M0 3.5h30M4.5 0v7M15 0v7M25.5 0v7" stroke="rgba(255,255,255,0.45)" stroke-width="1"/>
              </g>
            </svg>
          </span>
          <strong>GLOBAL SOLAR HUB</strong>
        </div>
        <p>Govt. Authorised State Vendor · Hansi &amp; Julana, Haryana</p>
      </div>
      <div class="footer__meta">
        <span>GSTIN 06BJJPL6519G2Z2</span>
        <span>UDYAM-HR-06-0098409</span>
      </div>
      <p class="footer__copy">© ${new Date().getFullYear()} Global Solar Hub. All rights reserved.</p>
    </div>
  </footer>

  <a class="float-wa" href="https://wa.me/917419231588" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
    <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16.1 3C9.4 3 4 8.4 4 15.1c0 2.1.6 4.2 1.6 6L4 29l8.1-1.6c1.7.9 3.7 1.4 5.7 1.4 6.7 0 12.1-5.4 12.1-12.1S22.8 3 16.1 3zm0 22.1c-1.8 0-3.5-.5-5-1.3l-.4-.2-4.8 1 1-4.7-.2-.4c-1-1.6-1.5-3.4-1.5-5.3 0-5.5 4.5-10 10-10s10 4.5 10 10-4.5 10.9-9.1 10.9zm5.5-7.5c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.1-.2.2-.3.2-.6.1-1.6-.8-2.7-1.4-3.7-3.2-.3-.5.3-.4.8-1.4.1-.2 0-.4 0-.5-.1-.2-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3 1.7.7 2.1.7 2.9.6.9-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4 0-.2-.2-.3-.5-.4z"/></svg>
  </a>
`

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const header = document.getElementById('header')
const progress = document.getElementById('scrollProgress')
const heroImg = document.getElementById('heroImg')
const nav = document.getElementById('nav')
const navToggle = document.getElementById('navToggle')
const navLinks = [...nav.querySelectorAll('a')]
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean)

const updateScrollUI = () => {
  const y = window.scrollY
  header.classList.toggle('is-scrolled', y > 24)
  const doc = document.documentElement
  const max = doc.scrollHeight - window.innerHeight
  const pct = max > 0 ? (y / max) * 100 : 0
  progress.style.transform = `scaleX(${pct / 100})`

  const isNarrow = window.matchMedia('(max-width: 640px)').matches
  if (!reduceMotion && heroImg && !isNarrow) {
    heroImg.style.transform = `scale(${1.04 + Math.min(y, 420) / 4200}) translate3d(0, ${y * 0.12}px, 0)`
  } else if (heroImg && isNarrow) {
    heroImg.style.transform = ''
  }

  let current = sections[0]
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= 140) current = section
  }
  navLinks.forEach((link) => {
    link.classList.toggle('is-active', link.getAttribute('href') === `#${current.id}`)
  })
}

updateScrollUI()
window.addEventListener('scroll', updateScrollUI, { passive: true })

const navBackdrop = document.getElementById('navBackdrop')
const setNavOpen = (open) => {
  nav.classList.toggle('is-open', open)
  navToggle.setAttribute('aria-expanded', String(open))
  navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
  document.body.classList.toggle('nav-open', open)
  if (navBackdrop) {
    navBackdrop.hidden = !open
    navBackdrop.classList.toggle('is-visible', open)
  }
}

navToggle.addEventListener('click', () => {
  setNavOpen(!nav.classList.contains('is-open'))
})
navBackdrop?.addEventListener('click', () => setNavOpen(false))
navLinks.forEach((link) => {
  link.addEventListener('click', () => setNavOpen(false))
})

/* Stagger children delays */
document.querySelectorAll('.stagger').forEach((group) => {
  [...group.children].forEach((child, i) => {
    child.style.setProperty('--stagger', `${i * 90}ms`)
  })
})

/* Scroll reveal — earlier trigger on mobile so cards don’t stay faded */
const reveals = document.querySelectorAll('.reveal')
const isMobile = window.matchMedia('(max-width: 640px)').matches
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return
      entry.target.classList.add('is-visible')
      io.unobserve(entry.target)
    })
  },
  {
    threshold: isMobile ? 0.05 : 0.12,
    rootMargin: isMobile ? '0px 0px 10% 0px' : '0px 0px -40px 0px',
  }
)
reveals.forEach((el) => io.observe(el))

/* Show near-viewport reveals immediately on load (mobile) */
if (isMobile) {
  reveals.forEach((el) => {
    const top = el.getBoundingClientRect().top
    if (top < window.innerHeight * 1.15) el.classList.add('is-visible')
  })
}

/* Animated counters */
const animateCount = (el) => {
  const target = Number(el.dataset.count || 0)
  const suffix = el.dataset.suffix || ''
  const duration = 1400
  const start = performance.now()
  const tick = (now) => {
    const t = Math.min(1, (now - start) / duration)
    const eased = 1 - Math.pow(1 - t, 3)
    el.textContent = `${Math.round(target * eased)}${suffix}`
    if (t < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}

const counterIo = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return
      entry.target.querySelectorAll('[data-count]').forEach(animateCount)
      counterIo.unobserve(entry.target)
    })
  },
  { threshold: 0.4 }
)
const stats = document.getElementById('stats')
if (stats) counterIo.observe(stats)

/* Lead form → WhatsApp */
const form = document.getElementById('leadForm')
form.addEventListener('submit', (e) => {
  e.preventDefault()
  const data = new FormData(form)
  const name = data.get('name')
  const phone = data.get('phone')
  const interest = data.get('interest')
  const message = data.get('message') || '—'
  const text = `Namaste Global Solar Hub,%0A%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AInterest: ${encodeURIComponent(interest)}%0AMessage: ${encodeURIComponent(message)}`
  window.open(`https://wa.me/917419231588?text=${text}`, '_blank', 'noopener')
})
