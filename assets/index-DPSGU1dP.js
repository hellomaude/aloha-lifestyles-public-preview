(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=[{name:`Made Goods`,description:`Distinctive furniture, mirrors, lighting, décor and outdoor pieces in extraordinary materials and finishes.`,url:`https://madegoods.com/`},{name:`Pigeon & Poodle`,description:`Luxury bath, desk and home accessories, thoughtfully crafted from distinctive materials.`,url:`https://pigeonandpoodle.com/`},{name:`Blue Pheasant`,description:`Handcrafted dinnerware, flatware, glassware, placemats, accents and linens for layered tables.`,url:`https://bluepheasant.com/`},{name:`Zenith Rugs`,description:`Award-winning custom hospitality rugs in hand-tufted, hand-knotted, flatweave, PET and outdoor constructions.`,url:`https://zenithrugs.com/`},{name:`In2Green`,description:`Made-in-USA sustainable throws and pillows for hospitality, with custom designs and small minimums.`,url:`https://www.in2green.com/`},{name:`Tiger Leather`,description:`Luxury leather in vibrant colors, fashionable textures and high-performance finishes for hospitality and contract interiors.`,url:`https://tigerleather.com/`},{name:`Composition Hospitality`,description:`Fine custom furnishings for hospitality interiors and exterior spaces, including casegoods, upholstery and metal furniture.`,url:`https://www.compositionhospitality.com/`},{name:`Keystone & Co.`,description:`Custom hospitality furniture for interior and exterior spaces, including seating, casegoods, lounge and architectural elements.`,url:`https://www.keystoneandco.com/`},{name:`Intellishade`,description:`Customizable, American-made pergola systems for residential and commercial outdoor spaces.`,url:`https://intellishadenext.com/`},{name:`Outdoor Office Next`,description:`Custom backyard offices, fully installed or DIY, with thoughtful design and start-to-finish support.`,url:`https://outdoorofficenext.com/`}];e.map(e=>e.name);var t=document.querySelector(`#app`);if(!t)throw Error(`Missing #app`);var n=e=>`./${e.replace(/^\//,``)}`,r=e=>n(`/assets/photos/${e}`),i=[{src:`hospitality-waterfront.webp`,alt:`Waterfront hospitality property with pool, palms and ocean at dusk`,label:`Hospitality · Shade systems`},{src:`outdoor-living-pool.webp`,alt:`Outdoor poolside seating vignette with greenery and woven lounge furniture`,label:`Outdoor living · Furniture`},{src:`coastal-suite-rugs.webp`,alt:`Coastal suite interior with ocean view, rugs, dining and lounge furniture`,label:`Residential · Rugs and furnishings`},{src:`tabletop-blue-pheasant.webp`,alt:`Hospitality tabletop setting with layered glassware and dinnerware`,label:`Tabletop · Accessories`}],a={"Made Goods":`outdoor-living-pool.webp`,"Pigeon & Poodle":`accessories-pigeon-poodle.webp`,"Blue Pheasant":`tabletop-blue-pheasant.webp`,"Zenith Rugs":`coastal-suite-rugs.webp`,In2Green:`textile-in2green.webp`,"Tiger Leather":`restaurant-leather.webp`,"Composition Hospitality":`coastal-suite-rugs.webp`,"Keystone & Co.":`outdoor-living-pool.webp`,Intellishade:`hospitality-waterfront.webp`,"Outdoor Office Next":`outdoor-office.webp`},o=i.map((e,t)=>`
      <figure class="hero-photo hero-photo--${t+1}">
        <img src="${r(e.src)}" alt="${e.alt}" />
        <figcaption>${e.label}</figcaption>
      </figure>
    `).join(``),s=e.map((e,t)=>`
      <li class="line-card" style="--line-index: ${t+1}">
        <a class="line-card__link" href="${e.url}" target="_blank" rel="noreferrer">
          <span class="line-card__number">${String(t+1).padStart(2,`0`)}</span>
          <span class="line-card__name">${e.name}</span>
          <span class="line-card__arrow" aria-hidden="true">↗</span>
        </a>
        <div class="line-card__image" aria-hidden="true">
          <img src="${r(a[e.name]??`outdoor-living-pool.webp`)}" alt="" />
        </div>
        <p>${e.description}</p>
      </li>
    `).join(``);t.innerHTML=`
  <header class="site-nav" aria-label="Primary">
    <a href="#top" class="nav-mark">Aloha Lifestyles</a>
    <nav>
      <a href="#work">Photos</a>
      <a href="#lines">Lines</a>
      <a href="#contact">Text Kim</a>
    </nav>
  </header>

  <main id="top">
    <section class="hero hero--photos" aria-labelledby="hero-heading">
      <div class="hero__wash" aria-hidden="true"></div>
      <div class="hero__copy reveal">
        <p class="eyebrow eyebrow--light">Hawaiʻi luxury design representation</p>
        <h1 id="hero-heading">Aloha Lifestyles</h1>
        <p>Project-ready furnishings, textiles, tabletop, shade and outdoor lines for hospitality, commercial and residential work across the islands.</p>
        <div class="hero__actions">
          <a class="button button--primary" href="sms:+18083130562">Text Kim</a>
          <a class="button button--ghost" href="#work">View project photos</a>
        </div>
      </div>
      <div class="hero__gallery" aria-label="Aloha Lifestyles represented project photography">
        ${o}
      </div>
      <a href="#intro" class="scroll-cue" aria-label="Scroll to introduction">Scroll</a>
    </section>

    <section class="section section--intro reveal" id="intro" aria-labelledby="intro-heading">
      <p class="eyebrow">HOSPITALITY · COMMERCIAL · RESIDENTIAL</p>
      <h2 id="intro-heading">Photos first. Products in context. One local point of contact.</h2>
      <div class="intro-copy">
        <p>Kimberly Salter Jacobson represents lines that show best through finished spaces, material moments and real project applications — not a stacked logo treatment.</p>
        <p>The site now leads with photography from the represented collections so designers can quickly understand the look, the categories and where Aloha Lifestyles fits in a project.</p>
      </div>
    </section>

    <section class="photo-story" id="work" aria-labelledby="work-heading">
      <div class="photo-story__heading reveal">
        <p class="section-kicker">Project photos</p>
        <h2 id="work-heading">Hospitality, outdoor living, tabletop and materials shown like a working portfolio.</h2>
      </div>
      <div class="photo-mosaic">
        <figure class="photo-tile photo-tile--wide reveal"><img src="${r(`hospitality-waterfront.webp`)}" alt="Waterfront hospitality property with shade systems and pool deck" /><figcaption>Hospitality shade and outdoor environments</figcaption></figure>
        <figure class="photo-tile reveal"><img src="${r(`restaurant-leather.webp`)}" alt="Restaurant interior with upholstered seating and warm leather finishes" /><figcaption>Commercial textiles, leather and upholstery</figcaption></figure>
        <figure class="photo-tile reveal"><img src="${r(`tabletop-blue-pheasant.webp`)}" alt="Layered tabletop and glassware for hospitality settings" /><figcaption>Tabletop, serveware and accessories</figcaption></figure>
        <figure class="photo-tile reveal"><img src="${r(`outdoor-office.webp`)}" alt="Freestanding outdoor office structure in a landscaped setting" /><figcaption>Outdoor work and guest structures</figcaption></figure>
      </div>
    </section>

    <section class="section section--lines" id="lines" aria-labelledby="lines-heading">
      <div class="section-kicker">The lines</div>
      <h2 id="lines-heading">Ten represented collections, now paired with visual context.</h2>
      <ol class="line-grid">
        ${s}
      </ol>
    </section>

    <section class="markets" id="markets" aria-labelledby="markets-heading">
      <div class="markets__inner reveal">
        <div>
          <p class="section-kicker">Markets</p>
          <h2 id="markets-heading">Quiet support for considered spaces.</h2>
        </div>
        <ul class="market-list" aria-label="Aloha Lifestyles markets">
          <li>Hospitality</li>
          <li>Commercial</li>
          <li>Residential</li>
        </ul>
      </div>
    </section>

    <section class="contact" id="contact" aria-labelledby="contact-heading">
      <p class="section-kicker">Contact</p>
      <h2 id="contact-heading">Questions? Text Kim.</h2>
      <address>
        <span>Kimberly Salter Jacobson</span>
        <a href="sms:+18083130562">Text 808.313.0562</a>
        <a href="tel:+18083130562">Call 808.313.0562</a>
        <a href="https://alohalifestyles.com/">alohalifestyles.com</a>
        <a href="https://instagram.com/aloha.lifestyles" target="_blank" rel="noreferrer">@aloha.lifestyles</a>
      </address>
    </section>
  </main>

  <footer>
    <span>Aloha Lifestyles</span>
    <span>Hawaiʻi luxury design representation</span>
  </footer>
`;var c=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;if(c&&(document.documentElement.dataset.motion=`still`),c)document.querySelectorAll(`.reveal, .line-card`).forEach(e=>e.classList.add(`is-visible`));else{let e=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting&&e.target.classList.add(`is-visible`)})},{threshold:.16});document.querySelectorAll(`.reveal, .line-card`).forEach(t=>e.observe(t))}