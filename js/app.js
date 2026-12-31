if (!CanvasRenderingContext2D.prototype.roundRect) {
  CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
    r = Math.min(typeof r == "number" ? r : (r && r[0]) || 0, w / 2, h / 2);
    this.moveTo(x + r, y);
    this.arcTo(x + w, y, x + w, y + h, r);
    this.arcTo(x + w, y + h, x, y + h, r);
    this.arcTo(x, y + h, x, y, r);
    this.arcTo(x, y, x + w, y, r);
    this.closePath();
  };
}

const IMG = {
  logo: "assets/images/logo.png",
  k00: "assets/images/k00.jpg",
  k01: "assets/images/k01.jpg",
  k02: "assets/images/k02.jpg",
  k03: "assets/images/k03.jpg",
  k04: "assets/images/k04.jpg",
  k05: "assets/images/k05.jpg",
  k06: "assets/images/k06.jpg",
  k07: "assets/images/k07.jpg",
  k08: "assets/images/k08.jpg",
  k09: "assets/images/k09.jpg",
  k10: "assets/images/k10.jpg",
  k11: "assets/images/k11.jpg",
  k12: "assets/images/k12.jpg",
  k13: "assets/images/k13.jpg",
  k14: "assets/images/k14.jpg",
  k15: "assets/images/k15.jpg",
  k16: "assets/images/k16.jpg",
  k17: "assets/images/k17.jpg",
  k18: "assets/images/k18.jpg",
  k19: "assets/images/k19.jpg",
  k20: "assets/images/k20.jpg",
  k21: "assets/images/k21.jpg",
  k22: "assets/images/k22.jpg",
  k23: "assets/images/k23.jpg",
  k24: "assets/images/k24.jpg",
  k25: "assets/images/k25.jpg",
  k26: "assets/images/k26.jpg",
  k27: "assets/images/k27.jpg",
  k28: "assets/images/k28.jpg",
  k29: "assets/images/k29.jpg",
  k30: "assets/images/k30.jpg",
  k31: "assets/images/k31.jpg",
  k32: "assets/images/k32.jpg",
  k33: "assets/images/k33.jpg",
  k34: "assets/images/k34.jpg",
  k35: "assets/images/k35.jpg",
  k36: "assets/images/k36.jpg",
  k37: "assets/images/k37.jpg",
  k38: "assets/images/k38.jpg",
  k39: "assets/images/k39.jpg",
  k40: "assets/images/k40.jpg",
  k41: "assets/images/k41.jpg"
};

const PH = "919650266532";

/* Default store config (editable live from #admin) */
const DEFAULT_STORE = {
  promo: "Taking fresh orders for Birthdays, Anniversaries & Festivals · 100% Eggless & Jain-Made · Order 2–3 days ahead",
  instagram: "",
  city: "",
  fssai: "",
  sheetsUrl: "https://script.google.com/macros/s/AKfycbwA9F9btCk9_FXiZ13miV3EfLW1tmaRN5BkcHFg4ajyor4JQDPnP9kwOwvgkETSw-f3dQ/exec",
  pin: "0504",
  prices: {
    choc: "", geode: "", cartoon: "", photo: "", truffle: "", rasmalai: "",
    vanilla: "", straw: "", butter: "", fruit: "", mawa: "", cup: "", muffin: "", bento: ""
  }
};

function loadStore() {
  try {
    const saved = JSON.parse(localStorage.getItem("bws_store_v1") || "{}");
    return {
      ...DEFAULT_STORE,
      ...saved,
      sheetsUrl: saved.sheetsUrl || DEFAULT_STORE.sheetsUrl,
      prices: { ...DEFAULT_STORE.prices, ...(saved.prices || {}) }
    };
  } catch (e) {
    return { ...DEFAULT_STORE, prices: { ...DEFAULT_STORE.prices } };
  }
}

let STORE = loadStore();
function saveStore(next) {
  STORE = next;
  try { localStorage.setItem("bws_store_v1", JSON.stringify(STORE)); } catch (e) {}
  renderPromo();
}

function loadOrders() {
  try { return JSON.parse(localStorage.getItem("bws_orders_v1") || "[]"); } catch (e) { return []; }
}

function saveOrdersList(list) {
  try { localStorage.setItem("bws_orders_v1", JSON.stringify(list)); } catch (e) {}
}

function recordOrder(d) {
  const list = loadOrders();
  const entry = { ...d, status: d.status || "New", createdAt: new Date().toISOString() };
  list.unshift(entry);
  saveOrdersList(list);
  if (STORE.sheetsUrl) {
    try {
      fetch(STORE.sheetsUrl, {
        method: "POST",
        mode: "no-cors",
        keepalive: true,
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(entry)
      }).catch(() => {});
    } catch (e) {}
  }
}

function renderPromo() {
  const bar = $("#promo-bar");
  if (bar) bar.textContent = STORE.promo ? STORE.promo : "";
}

const CK = [
  ["choc", "Chocolate Cake", "Classic", "Moist chocolate sponge layered with silky ganache and cocoa frosting.", "Rich, moist chocolate sponge layered with silky ganache and cocoa frosting.", "Birthdays, anniversaries, and chocolate lovers", ["Half kg", "1 kg", "1.5 kg", "2 kg+"]],
  ["geode", "Geode Cake", "Designer", "Tiered celebration cake with rock-candy crystal formations and gold accents.", "Artisanal tiered cakes featuring crystallised rock-candy formations and edible gold accents.", "Milestone birthdays, engagements, and receptions", ["1 kg", "1.5 kg", "2 kg+"]],
  ["cartoon", "Cartoon Cake", "Designer", "2D comic-style cake finished with bold piping outlines and custom colours.", "Playful 2D comic-book style cakes decorated with bold black piping outlines and vibrant frosting.", "Kids’ birthdays and themed parties", ["1 kg", "1.5 kg", "2 kg+"]],
  ["photo", "Photo Cake", "Designer", "Custom celebration cake topped with a high-resolution edible sugar-sheet print.", "Custom celebration cakes topped with high-resolution edible sugar-sheet prints.", "Anniversaries, family milestones, and surprise gifts", ["Half kg", "1 kg", "1.5 kg", "2 kg+"]],
  ["truffle", "Truffle Cake", "Classic", "Dark chocolate sponge finished in a smooth, glossy chocolate truffle glaze.", "Decadent dark chocolate sponge drenched in glossy, velvety chocolate truffle glaze.", "Date nights, dinner parties, and dark chocolate fans", ["Half kg", "1 kg", "1.5 kg", "2 kg+"]],
  ["rasmalai", "Rasmalai Cake", "Fusion", "Saffron-cardamom milk-soaked sponge topped with rasmalai and pistachios.", "Fusion Indian mithai cake soaked in saffron-cardamom milk and topped with rasmalai and pistachios.", "Festivals, family functions, and Indian sweet lovers", ["Half kg", "1 kg", "1.5 kg", "2 kg+"]],
  ["vanilla", "Vanilla Cake", "Classic", "Light vanilla bean sponge finished with smooth whipped buttercream.", "Classic light and fluffy vanilla bean sponge finished with smooth buttercream.", "All-age gatherings and classic celebrations", ["Half kg", "1 kg", "1.5 kg", "2 kg+"]],
  ["straw", "Strawberry Cake", "Classic", "Berry-infused sponge layered with homemade strawberry compote and cream.", "Fresh berry-infused sponge layered with strawberry compote and whipped cream.", "Summer birthdays and light, fruity desserts", ["Half kg", "1 kg", "1.5 kg", "2 kg+"]],
  ["butter", "Butterscotch Cake", "Classic", "Caramelised sponge with crunchy praline bits and butterscotch drizzle.", "Caramelised sponge studded with crunchy praline bits and golden butterscotch drizzle.", "Birthdays and family dinners", ["Half kg", "1 kg", "1.5 kg", "2 kg+"]],
  ["fruit", "Fruit Cake", "Classic", "Whipped-cream sponge topped with fresh seasonal kiwi, berries, and mangoes.", "Light whipped-cream sponge generously crowned with fresh seasonal kiwi, berries and mangoes.", "Daytime celebrations and light dessert tables", ["Half kg", "1 kg", "1.5 kg", "2 kg+"]],
  ["mawa", "Mawa Dry Cake", "Fusion", "Dense Indian tea-time cake baked with khoya, cardamom, and slivered nuts.", "Traditional dense Indian tea-time cake baked with rich khoya (mawa), cardamom and slivered nuts.", "Chai time, gifting, and festive hampers", ["Half kg", "1 kg"]],
  ["cup", "Cupcakes", "Small treats", "Portioned mini cakes piped with pastel buttercream and custom toppers.", "Individual portioned mini cakes piped with swirls of pastel buttercream and festive toppings.", "Parties, return gifts, and office treats", ["Box of 6", "Box of 12", "Box of 24"]],
  ["muffin", "Muffins", "Small treats", "Domed baked muffins loaded with chocolate chips, berries, or streusel.", "Dome-topped baked treats loaded with chocolate chips, blueberries and streusel crumbs.", "Tiffin boxes, brunch, and snack time", ["Box of 4", "Box of 6", "Box of 12"]],
  ["bento", "Bento Cakes", "Small treats", "4-inch minimalist lunchbox cakes packed in clamshell boxes with custom text.", "Minimalist 4-inch Korean lunchbox cakes neatly packed in clamshell boxes with pastel piping.", "Small gifts, anniversaries, and surprise notes", ["Single box", "Set of 2", "Set of 4"]]
].map((c, i) => ({
  id: c[0],
  n: c[1],
  t: c[2],
  l: c[3],
  d: c[4],
  b: c[5],
  s: c[6],
  i,
  k: [0, 1, 2].map(j => "k" + String(i * 3 + j).padStart(2, "0"))
}));

const AR = {
  k00: 0.9928, k01: 0.9891, k02: 0.9928, k03: 0.9013, k04: 0.898, k05: 0.9013,
  k06: 0.7919, k07: 0.789, k08: 0.7919, k09: 1.0147, k10: 1.0, k11: 1.0037,
  k12: 1.0, k13: 1.0073, k14: 1.0, k15: 0.9928, k16: 0.9891, k17: 1.0036,
  k18: 0.8431, k19: 0.84, k20: 0.8431, k21: 0.7988, k22: 0.7959, k23: 0.7988,
  k24: 1.0037, k25: 1.0, k26: 1.011, k27: 1.0262, k28: 1.0225, k29: 1.0262,
  k30: 0.8, k31: 0.7913, k32: 0.8029, k33: 1.0, k34: 0.9891, k35: 1.0,
  k36: 1.1745, k37: 1.1617, k38: 1.166, k39: 1.0073, k40: 0.9964, k41: 1.0073
};

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const wa = t => "https://wa.me/" + PH + "?text=" + encodeURIComponent(t);
const pr = c => STORE.prices[c.id] ? "From " + STORE.prices[c.id] : "Ask for quote";
const W = (t, l) => `<a class="btn btn-wa ${l || ""}" data-wa="${t}">Order on WhatsApp</a>`;
const im = (k, a, x = "") => `<img data-k="${k}" alt="${a}" loading="lazy" ${x}>`;
const fr = (c, j) => `<button class="fr" data-c="${c.i}" data-j="${j}" aria-label="Enlarge ${c.n} design ${j + 1}">${im(c.k[j], c.n + ", design " + (j + 1))}</button>`;

const tile = c => `<a class="tile" href="#c-${c.id}">
  <div class="tile-img">${im(c.k[0], c.n + " by Bake With Shruti")}</div>
  <div class="tx">
    <div class="tile-top"><span class="badge">${c.t}</span><span class="pr">${pr(c)}</span></div>
    <h3>${c.n}</h3>
    <p class="ln">${c.l}</p>
    <div class="tile-foot"><span>${c.s[0]} – ${c.s[c.s.length - 1]}</span><span>3 designs &rarr;</span></div>
  </div>
</a>`;

const band = (h, p, t) => `<div class="band"><div class="wrap"><h2>${h}</h2><p>${p}</p><div class="cta" style="justify-content:center">${W(t)}</div></div></div>`;
const head = (h, p, action = "") => `<div class="head"><div class="head-copy"><h2>${h}</h2>${p ? `<p>${p}</p>` : ""}</div>${action}</div>`;

const T = {
  home: () => `<section class="hero">
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <p class="eyebrow">100% Eggless &middot; Jain Family Kitchen</p>
        <h1>Eggless celebration cakes, <em>baked to order.</em></h1>
        <p class="lead">Homemade by Shruti Jain without eggs, onion, garlic, or gelatin. Fourteen signature cakes and custom designs, baked fresh for pickup.</p>
        <div class="cta">
          ${W("Hi Bake With Shruti! I’d like to order a cake.")}
          <a class="btn btn-ghost" href="#cakes">Browse the menu</a>
        </div>
        <div class="hero-meta">
          <span>Order 2–3 days ahead</span>
          <span>Custom flavours &amp; themes</span>
          <span>Pickup only</span>
        </div>
      </div>
      <div class="hero-collage">
        <figure class="hc-main">${im("k00", "Eggless Chocolate Cake by Bake With Shruti", 'loading="eager"')}<figcaption class="hc-tag">100% Eggless &middot; Made to Order</figcaption></figure>
        <figure>${im("k03", "Crystal Geode Cake by Bake With Shruti", 'loading="eager"')}</figure>
        <figure>${im("k24", "Butterscotch Praline Cake by Bake With Shruti", 'loading="eager"')}</figure>
      </div>
    </div>
  </section>

  <section class="section alt">
    <div class="wrap">
      ${head("Signature Menu", "Fourteen eggless cakes and small treats, each with three design references.", '<a class="btn btn-ghost btn-sm" href="#cakes">Full catalogue &rarr;</a>')}
      <div class="filter-bar">
        <div class="chips" id="home-cc"></div>
        <input class="srch" id="home-cs" type="search" placeholder="Search cakes or flavours..." aria-label="Search cakes">
      </div>
      <div class="grid" id="home-grid"></div>
    </div>
  </section>

  <section class="section">
    <div class="wrap split">
      <div class="split-img">${im("k24", "Butterscotch cake on a stand")}</div>
      <div>
        <p class="eyebrow">Kitchen Standards</p>
        <h2>Pure vegetarian, Jain-friendly baking.</h2>
        <p class="mut" style="margin-top:12px">Every order is baked in small batches inside a dedicated Jain family home kitchen—never pulled from a display shelf.</p>
        <ul class="check-list">
          <li>100% eggless, pure vegetarian ingredients</li>
          <li>Strictly no onion, no garlic, and no gelatin</li>
          <li>Freshly baked for your pickup date and time</li>
          <li>Customisable in Chocolate, Truffle, Vanilla, Rasmalai, Fruit, Red Velvet &amp; more</li>
        </ul>
        <div class="cta">
          <a class="btn btn-ghost" href="#jain">Our Jain-made promise</a>
          <a class="btn btn-ghost" href="#about">About Shruti</a>
        </div>
      </div>
    </div>
  </section>

  <section class="section alt">
    <div class="wrap">
      ${head("How ordering works", "Order 2–3 days ahead for signature cakes, and 4–5 days ahead for custom designs.")}
      <div class="steps">
        <div><h3>Pick a cake</h3><p>Choose from 14 signature cakes, or share a theme photo for a custom design.</p></div>
        <div><h3>Send details</h3><p>Message on WhatsApp or use the quick order card builder with your date and size.</p></div>
        <div><h3>Confirm &amp; pay</h3><p>Shruti confirms your flavour, best price, advance payment, and pickup slot.</p></div>
        <div><h3>Pickup fresh</h3><p>Collect your cake freshly baked for your celebration. Pickup only.</p></div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      ${head("Customer notes", "Feedback from families who ordered for birthdays, anniversaries, and festivals.")}
      <div class="three">
        <div><h3>“So soft &amp; truly eggless”</h3><p>Everyone at our family birthday loved the chocolate truffle cake—nobody could believe it was completely eggless and homemade.</p><span class="review-author">— Ananya M.</span></div>
        <div><h3>“Exact custom colours”</h3><p>Shruti matched the exact colours and theme we wanted for our anniversary geode cake, and it tasted just as good as it looked.</p><span class="review-author">— Rohan &amp; Priya K.</span></div>
        <div><h3>“Pure Jain kitchen we trust”</h3><p>Knowing every cake is baked fresh in a clean, pure vegetarian Jain kitchen gives our elders complete peace of mind.</p><span class="review-author">— Meenakshi S.</span></div>
      </div>
    </div>
  </section>

  <section class="section alt">
    <div class="wrap">
      ${head("Questions, answered")}${FAQ()}
      <div class="share-box">
        <div>
          <h3 style="margin-bottom:4px">Share Bake With Shruti</h3>
          <p class="mut" style="margin:0;font-size:.94rem">Planning a party or know someone celebrating soon? Share our 100% eggless menu on WhatsApp.</p>
        </div>
        <div class="cta" style="margin:0">
          <button class="btn btn-wa btn-sm" id="share-btn" type="button">Share Menu</button>
          <button class="btn btn-ghost btn-sm" id="copy-link-btn" type="button">Copy Link</button>
          ${STORE.instagram ? `<a class="btn btn-ghost btn-sm" href="${STORE.instagram.startsWith("http") ? STORE.instagram : "https://instagram.com/" + STORE.instagram.replace(/^@/, "")}" target="_blank" rel="noopener">Instagram</a>` : ""}
        </div>
      </div>
    </div>
  </section>

  ${band("Have a custom design in mind?", "Send a photo, theme, or flavour idea and Shruti will reply with a quote.", "Hi Bake With Shruti! I want a customised cake.")}`,

  cakes: () => `<section class="section">
    <div class="wrap">
      ${head("Our cakes", "Fourteen signature cakes with three design references each. Tap any photo to enlarge.")}
      <div class="filter-bar">
        <div class="chips" id="cc"></div>
        <input class="srch" id="cs" type="search" placeholder="Search cakes, e.g. chocolate, bento" aria-label="Search cakes">
      </div>
      <div id="cl"></div>
    </div>
  </section>${band("Don’t see your flavour?", "Customised cakes are available in any flavour.", "Hi Bake With Shruti! I want a customised cake.")}`,

  jain: () => `<section class="section">
    <div class="wrap split">
      <div>
        <p class="eyebrow">Jain-Made Promise</p>
        <h2>Clean, pure vegetarian baking.</h2>
        <p class="ln2">No eggs, no onion, no garlic, no gelatin.</p>
        <p>Bake With Shruti operates out of a Jain family home where cleanliness and mindful preparation are everyday habits. Every cake is baked in small batches to order and packed carefully.</p>
        <div class="cta">${W("Hi Shruti! I’d like to order a Jain-made cake.")}</div>
      </div>
      <div class="split-img">${im("k03", "Geode cake with crystals")}</div>
    </div>
  </section>
  <section class="section alt">
    <div class="wrap">${head("What Jain-made means here")}
      <div class="three">
        <div><h3>100% Eggless</h3><p>No eggs, ever. Soft sponge and rich texture come from careful technique.</p></div>
        <div><h3>No Onion, Garlic, or Gelatin</h3><p>Strictly pure vegetarian and Jain-friendly ingredients across every bake.</p></div>
        <div><h3>Small-Batch Hygiene</h3><p>Sanitised tools, clean surfaces, and fresh ingredients for every single order.</p></div>
        <div><h3>Baked to Order</h3><p>Nothing is pre-made or stored on a shelf—your cake is baked for your date.</p></div>
      </div>
    </div>
  </section>${band("Taste the difference homemade makes", "Tell us your occasion and we will suggest the right cake.", "Hi Bake With Shruti! Please suggest a cake for my occasion.")}`,

  about: () => `<section class="section">
    <div class="wrap split">
      <div>
        <p class="eyebrow">The Baker</p>
        <h2>About Shruti Jain &amp; Bake With Shruti</h2>
        <p class="ln2">Homemade celebration cakes, baked to order.</p>
        <p>Bake With Shruti is a home bakery run by Shruti Jain. Every order is baked in small batches in a home kitchen, with personal attention to flavour, hygiene, and custom design.</p>
        <p>From classic chocolate truffle and rasmalai fusion cakes to custom geode, cartoon, and photo cakes, everything is 100% eggless and made to match your celebration.</p>
        <div class="cta">${W("Hi Shruti! I found you through your website.")}<a class="btn btn-ghost" href="#cakes">See our cakes</a></div>
      </div>
      <div class="split-img">${im("k18", "Butterscotch cake with praline")}</div>
    </div>
  </section>`,

  custom: () => `<section class="section">
    <div class="wrap">
      ${head("Customised cakes", "Any flavour, any theme, any occasion.")}
      <div class="three">
        <div><h3>Photo cakes</h3><p>High-resolution edible sugar-sheet prints for milestones and surprises.</p></div>
        <div><h3>Cartoon cakes</h3><p>Bold 2D comic outlines and vibrant frosting in custom colours.</p></div>
        <div><h3>Geode cakes</h3><p>Crystallised rock-candy formations and edible gold accents.</p></div>
        <div><h3>Bento cakes</h3><p>4-inch minimalist lunchbox cakes with custom messages.</p></div>
        <div><h3>Theme parties</h3><p>Cakes matched to your party colours and decor.</p></div>
        <div><h3>Custom flavours</h3><p>Available in Chocolate, Truffle, Vanilla, Strawberry, Butterscotch, Rasmalai, Red Velvet &amp; more.</p></div>
      </div>
      <div style="margin-top:56px">${head("How customising works")}</div>
      <div class="steps">
        <div><h3>Share your idea</h3><p>Send a reference photo, theme, or colour palette on WhatsApp.</p></div>
        <div><h3>Pick flavour &amp; size</h3><p>Choose your preferred flavour and weight (half kg upwards).</p></div>
        <div><h3>Confirm &amp; pay</h3><p>We confirm the final design, price, and advance payment.</p></div>
        <div><h3>Pickup fresh</h3><p>Baked fresh for your date. Order 4–5 days ahead for custom designs.</p></div>
      </div>
      <div class="grid" style="margin-top:44px">${["photo", "cartoon", "geode", "bento"].map(id => tile(CK.find(c => c.id == id))).join("")}</div>
    </div>
  </section>${band("Let’s design your cake", "Tell us the occasion and we will do the rest.", "Hi Bake With Shruti! I want a customised cake.")}`,

  gallery: () => `<section class="section">
    <div class="wrap">
      ${head("Gallery", "Browse three designs for each of our 14 signature cakes. Tap any photo to enlarge.")}
      <div class="chips" style="margin-bottom:28px">${CK.map(c => `<button class="chip" aria-pressed="false" data-go="${c.id}">${c.n}</button>`).join("")}</div>
      ${CK.map(c => `<div class="sec" id="g-${c.id}"><div class="sh"><div><h3 style="font-size:1.75rem">${c.n}</h3><p class="mut" style="margin:4px 0 0">${c.l}</p></div><a class="btn btn-sm btn-ghost" href="#c-${c.id}">View ${c.n}</a></div><div class="rowp">${c.k.map((k, j) => fr(c, j)).join("")}</div></div>`).join("")}
    </div>
  </section>`,

  how: () => `<section class="section">
    <div class="wrap">
      ${head("How to order", "Simple, quick, and confirmed directly with Shruti on WhatsApp.")}
      <div class="steps">
        <div><h3>Browse &amp; choose</h3><p>Pick a cake and design reference from the menu.</p></div>
        <div><h3>Message us</h3><p>Use the WhatsApp button or the 1-minute order card form.</p></div>
        <div><h3>Confirm &amp; pay</h3><p>We confirm your quote, advance payment, and pickup slot.</p></div>
        <div><h3>Pickup</h3><p>Collect your freshly baked cake at the confirmed pickup location. Pickup only.</p></div>
      </div>
      <div class="cta">${W("Hi Bake With Shruti! I’d like to order a cake.")}<a class="btn btn-ghost" href="#order">Use the order form</a></div>
    </div>
  </section>
  <section class="section alt">
    <div class="wrap">${head("Good to know")}
      <div class="three">
        <div><h3>Lead time</h3><p>Order 2–3 days ahead for signature cakes, and 4–5 days ahead for custom geode, cartoon, or photo cakes.</p></div>
        <div><h3>Pickup &amp; flavours</h3><p>Pickup only (exact address shared on WhatsApp). Available in Chocolate, Truffle, Vanilla, Strawberry, Butterscotch, Rasmalai, Fruit, Mawa &amp; custom flavours.</p></div>
        <div><h3>Pricing &amp; Jain kitchen</h3><p>Pricing depends on flavour, weight, and design. Every bake is 100% eggless, pure veg, and free of onion, garlic, and gelatin.</p></div>
      </div>
    </div>
  </section>`,

  faq: () => `<section class="section"><div class="wrap">${head("Frequently asked questions")}${FAQ()}<div class="cta">${W("Hi Bake With Shruti! I have a question.")}</div></div></section>`,

  order: () => `<section class="section">
    <div class="wrap contact">
      <div>
        <p class="eyebrow">Direct Order</p>
        <h2>Place an order</h2>
        <p class="mut" style="margin-top:12px">Fill in the details to generate a Bake With Shruti order card, then send it to Shruti on WhatsApp. Nothing is sent until you press send.</p>
        <p><b>Phone &amp; WhatsApp</b><br><a href="tel:+919650266532">+91 96502 66532</a></p>
        <p><b>Baker</b><br>Shruti Jain</p>
        <p><b>Good to know</b><br>100% eggless &amp; Jain-made (no onion, garlic, or gelatin). Order 2–3 days ahead; pickup only.</p>
        <div class="cta">${W("Hi Bake With Shruti!")}</div>
      </div>
      <div class="osb" style="margin:0;max-width:none">
        <h3>Order in one minute</h3>
        <p class="mut">Fill in your cake details and we generate a ready-to-share order card image for WhatsApp.</p>
        <button class="btn btn-wa" id="ostart" type="button">Start my order</button>
      </div>
    </div>
  </section>`,

  admin: () => `<section class="section">
    <div class="wrap" id="admin-root"></div>
  </section>`
};

function FAQ() {
  return [
    ["Are all your cakes eggless and Jain-friendly?", "Yes. Every cake, cupcake, and muffin is 100% eggless, pure vegetarian, and made without onion, garlic, or gelatin in a Jain family kitchen."],
    ["Can I get a customised cake?", "Yes. We make customised cakes in any flavour (Chocolate, Truffle, Vanilla, Strawberry, Butterscotch, Rasmalai, Red Velvet, Fresh Fruit & more). Send us a photo, theme, or idea."],
    ["How early should I order?", "Please order 2–3 days ahead for signature cakes, and 4–5 days ahead for custom photo, cartoon, and geode cakes."],
    ["What sizes are available?", "Cakes come from half kg upwards. Cupcakes, muffins, and bento cakes come in boxes or sets."],
    ["How do I see prices?", "Pricing depends on flavour, size, and design. Message us on WhatsApp for your best price."],
    ["Is the kitchen hygienic?", "Yes. We follow proper hygiene in preparation, tools, and packaging."],
    ["Do you deliver?", "We currently offer pickup only. We confirm your pickup time and exact location when you order on WhatsApp."],
    ["How do I order?", "Tap Order on WhatsApp or use the order form to generate an order card."]
  ].map(q => `<details><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join("");
}

function detail(c) {
  const o = CK[(c.i + 1) % 14];
  const p = CK[(c.i + 13) % 14];
  const more = CK.filter(x => x.t == c.t && x != c).concat(CK.filter(x => x.t != c.t)).slice(0, 3);
  return `<div class="wrap">
    <p style="padding-top:28px"><a href="#cakes" style="text-decoration:none;font-weight:600;color:var(--muted)">&larr; All cakes</a></p>
    <div class="dh">
      ${fr(c, 0)}
      <div>
        <span class="badge">${c.t}</span>
        <h2 style="margin-top:8px">${c.n}</h2>
        <p class="ln2">${c.l}</p>
        <p class="mut">${c.d}</p>
        <ul class="facts">
          <li><b>Best for:</b> ${c.b}</li>
          <li><b>Sizes:</b> ${c.s.join(" · ")}</li>
          <li><b>Dietary:</b> 100% eggless, pure veg, no onion/garlic/gelatin</li>
          <li><b>Price:</b> ${pr(c)}</li>
        </ul>
        <div class="cta">${W("Hi Bake With Shruti! I’d like to order a " + c.n + ".")}<a class="btn btn-ghost" href="#order">Order form</a></div>
      </div>
    </div>
    <section class="section" style="padding-top:40px">${head(c.n + " designs", "Tap any photo to enlarge. We can recreate a design or customise it.")}<div class="rowp">${c.k.map((k, j) => fr(c, j)).join("")}</div></section>
    <section class="section alt" style="margin:0 -24px;padding:56px 24px"><div class="wrap">${head("Customise it", "Every " + c.n.toLowerCase() + " can be tailored to your event.")}<div class="three"><div><h3>Any flavour</h3><p>Choose your favourite sponge and filling.</p></div><div><h3>Any message</h3><p>Add a name, date, or custom topper.</p></div><div><h3>Any theme</h3><p>Share a reference photo and we will match the look.</p></div></div></div></section>
    <section class="section">${head("You may also like")}<div class="grid">${more.map(tile).join("")}</div><div class="pn"><a class="btn btn-ghost btn-sm" href="#c-${p.id}">&larr; ${p.n}</a><a class="btn btn-ghost btn-sm" href="#c-${o.id}">${o.n} &rarr;</a></div></section>
  </div>${band("Ready to order your " + c.n.toLowerCase() + "?", "Message Shruti on WhatsApp for your quote and pickup slot.", "Hi Bake With Shruti! I’d like to order a " + c.n + ".")}`;
}

const NAV = [
  ["home", "Home"],
  ["cakes", "Menu"],
  ["custom", "Custom"],
  ["gallery", "Gallery"],
  ["jain", "Jain-made"],
  ["how", "How to order"],
  ["faq", "FAQ"]
];

$("#desktop-nav").innerHTML = NAV.map(n => `<a href="#${n[0]}">${n[1]}</a>`).join("");
$("#nv").innerHTML = NAV.map(n => `<a href="#${n[0]}">${n[1]}</a>`).join("") + `<a href="#about">About Shruti</a><a class="go" href="#order">Order now</a>`;
$("#f1").innerHTML = "<h4>Explore</h4>" + NAV.map(n => `<a href="#${n[0]}">${n[1]}</a>`).join("") + '<a href="#about">About Shruti</a><a href="#order">Order now</a>';
$("#f2").innerHTML = "<h4>Signature Cakes</h4>" + CK.slice(0, 8).map(c => `<a href="#c-${c.id}">${c.n}</a>`).join("");

let lbList = [];
let lbI = 0;
let lastFocus = null;

function lb(i) {
  if (!$("#lb").classList.contains("on")) lastFocus = document.activeElement;
  lbI = (i + lbList.length) % lbList.length;
  const x = lbList[lbI];
  $("#lbi").src = IMG[x.k];
  $("#lbi").alt = x.a;
  $("#lbc").textContent = x.a;
  $("#lb").classList.add("on");
  $("#lb .x").focus();
}

function closeLb() {
  $("#lb").classList.remove("on");
  if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  lastFocus = null;
}

const IO = "IntersectionObserver" in window
  ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("in");
      IO.unobserve(e.target);
    }
  }), { threshold: 0.08, rootMargin: "0px 0px -30px 0px" })
  : null;

function reveal() {
  $$(".tile, .three > div, .steps > div, .split > *, .share-box, details").forEach(el => {
    if (el.classList.contains("reveal")) return;
    el.classList.add("reveal");
    IO ? IO.observe(el) : el.classList.add("in");
  });
}

addEventListener("scroll", () => {
  const nb = $("#navbar");
  if (nb) nb.classList.toggle("scrolled", scrollY > 12);
}, { passive: true });

function hydrate() {
  reveal();
  $$("img[data-k]").forEach(e => {
    if (!e.src || e.dataset.d != e.dataset.k) {
      e.src = IMG[e.dataset.k];
      e.dataset.d = e.dataset.k;
    }
  });
  $$("[data-wa]").forEach(a => {
    a.href = wa(a.dataset.wa);
    a.target = "_blank";
    a.rel = "noopener";
  });
}

function bindFilterGrid(chipsSel, searchSel, listSel, renderItem) {
  let cur = "All";
  const cats = ["All", ...new Set(CK.map(c => c.t))];
  const render = () => {
    const q = ($(searchSel).value || "").toLowerCase();
    $(chipsSel).innerHTML = cats.map(k => `<button class="chip" aria-pressed="${k == cur}" data-k2="${k}">${k}</button>`).join("");
    $(listSel).innerHTML = CK.filter(c =>
      (cur == "All" || c.t == cur) &&
      (!q || (c.n + " " + c.d + " " + c.t).toLowerCase().includes(q))
    ).map(renderItem).join("");
    hydrate();
  };
  $(chipsSel).onclick = e => {
    if (e.target.dataset.k2) {
      cur = e.target.dataset.k2;
      render();
    }
  };
  $(searchSel).oninput = render;
  render();
}

function route() {
  let h = location.hash.slice(1) || "home";
  const cid = h.startsWith("c-") ? CK.find(c => "c-" + c.id == h) : null;
  if (!cid && !T[h]) h = "home";
  const app = $("#app");
  app.innerHTML = `<div class="page on">${cid ? detail(cid) : T[h]()}</div>`;

  if (h == "home") {
    bindFilterGrid("#home-cc", "#home-cs", "#home-grid", tile);
    const sb = $("#share-btn");
    const cb = $("#copy-link-btn");
    if (sb) {
      sb.onclick = async () => {
        const shareUrl = location.href.split("#")[0];
        const text = `Check out Bake With Shruti — homemade, 100% eggless & Jain-made celebration cakes by Shruti Jain! 🎂\n${shareUrl}`;
        try {
          if (navigator.share) {
            await navigator.share({ title: "Bake With Shruti", text, url: shareUrl });
            return;
          }
        } catch (e) {}
        window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank", "noopener");
      };
    }
    if (cb) {
      cb.onclick = async () => {
        const shareUrl = location.href.split("#")[0];
        try {
          await navigator.clipboard.writeText(shareUrl);
          cb.textContent = "Copied!";
          setTimeout(() => cb.textContent = "Copy Link", 2000);
        } catch (e) {
          cb.textContent = shareUrl;
        }
      };
    }
  }

  if (h == "admin") {
    renderAdmin();
  }

  if (h == "cakes") {
    bindFilterGrid("#cc", "#cs", "#cl", c => `<div class="row">
      <div>
        <span class="badge">${c.t}</span>
        <h3 style="font-size:1.8rem;margin:8px 0 6px">${c.n}</h3>
        <p class="mut">${c.d}</p>
        <p class="pr">${pr(c)}</p>
        <div class="cta"><a class="btn btn-sm" href="#c-${c.id}">View designs</a>${W("Hi Bake With Shruti! I’d like to order a " + c.n + ".", "btn-sm")}</div>
      </div>
      <div class="rowp">${c.k.map((k, j) => fr(c, j)).join("")}</div>
    </div>`);
  }

  if (h == "gallery") {
    $("#app").onclick = e => {
      const b = e.target.closest("[data-go]");
      if (b) document.getElementById("g-" + b.dataset.go).scrollIntoView({ behavior: "smooth" });
    };
  }

  if (h == "order") {
    $("#ostart").onclick = () => openOrder();
  }

  $$("#desktop-nav a, #nv a").forEach(a =>
    a.classList.toggle("on", a.getAttribute("href") == "#" + h || (cid && a.getAttribute("href") == "#cakes"))
  );
  $("#dr").classList.remove("open");
  $("#mb").setAttribute("aria-expanded", "false");
  hydrate();
  scrollTo(0, 0);
}

document.addEventListener("click", e => {
  const b = e.target.closest(".fr[data-c]");
  if (b) {
    const c = CK[+b.dataset.c];
    lbList = c.k.map((k, j) => ({ k, a: c.n + ", design " + (j + 1) }));
    lb(+b.dataset.j);
  }
});

$("#lb").onclick = e => {
  if (e.target.classList.contains("pv")) lb(lbI - 1);
  else if (e.target.classList.contains("nx")) lb(lbI + 1);
  else if (e.target.id != "lbi") closeLb();
};

document.onkeydown = e => {
  if (!$("#lb").classList.contains("on")) return;
  if (e.key == "Escape") closeLb();
  if (e.key == "ArrowLeft") lb(lbI - 1);
  if (e.key == "ArrowRight") lb(lbI + 1);
  if (e.key == "Tab") {
    const btns = [$("#lb .x"), $("#lb .pv"), $("#lb .nx")];
    const idx = btns.indexOf(document.activeElement);
    e.preventDefault();
    if (e.shiftKey) btns[(idx <= 0 ? btns.length : idx) - 1].focus();
    else btns[(idx + 1) % btns.length].focus();
  }
};

addEventListener("hashchange", route);
$("#mb").onclick = () => {
  $("#dr").classList.add("open");
  $("#mb").setAttribute("aria-expanded", "true");
};
$("#dx").onclick = () => {
  $("#dr").classList.remove("open");
  $("#mb").setAttribute("aria-expanded", "false");
};
$("#dr").onclick = e => {
  if (e.target.id == "dr" || e.target.closest("#nv a")) {
    $("#dr").classList.remove("open");
    $("#mb").setAttribute("aria-expanded", "false");
  }
};

const SZ = ["Half kg", "1 kg", "1.5 kg", "2 kg or more", "Not sure yet"];
let LAST = null;

function sizes(id) {
  const c = CK.find(x => x.id == id);
  return (c ? c.s.concat(["Not sure yet"]) : SZ).map(s => `<option>${s}</option>`).join("");
}

function openOrder(id) {
  const c = CK.find(x => x.id == id);
  $("#oc").innerHTML = `<h2>Place your order</h2><p class="mut">Fill in the details. We create a Bake With Shruti order card for you to send to Shruti on WhatsApp.</p>
<form id="osf"><div class="two"><label>Your name<input id="on" required autocomplete="name"></label><label>Your phone<input id="op" type="tel" required autocomplete="tel" inputmode="tel" pattern="[0-9+ ()\\-]{10,16}" title="Enter a valid phone number"></label></div>
<div class="two"><label>Cake<select id="oca">${CK.map(x => `<option value="${x.id}" ${c && c.id == x.id ? "selected" : ""}>${x.n}</option>`).join("")}<option value="custom" ${c ? "" : "selected"}>Custom design</option></select></label><label>Size<select id="osz">${sizes(c && c.id)}</select></label></div>
<div class="two"><label>Date needed<input id="od" type="date"></label><label>Service<input id="ody" value="Pickup only" readonly></label></div>
<input id="oad" type="hidden" value=""><p class="tip" style="margin:0">Pickup only. Shruti confirms your pickup time and place on WhatsApp.</p>
<label>Occasion<select id="oo"><option>Birthday</option><option>Anniversary</option><option>Wedding / Engagement</option><option>Baby shower</option><option>Festival</option><option>Gift</option><option>Other</option></select></label><label>Flavour, theme or message on the cake<textarea id="ono" rows="3"></textarea></label><div class="qs">${["Happy Birthday", "Happy Anniversary", "Congratulations", "Less sweet", "Add name on cake"].map(q => `<button type="button" class="qc">${q}</button>`).join("")}</div>
<button class="btn btn-wa" type="submit">Create my order card</button></form>
<p class="tip"><a href="${wa("Hi Bake With Shruti!")}" target="_blank" rel="noopener">Prefer to just chat? Open WhatsApp</a></p>`;

  $("#od").min = new Date().toISOString().slice(0, 10);
  try {
    const s = JSON.parse(localStorage.getItem("jb") || "{}");
    $("#on").value = s.n || "";
    $("#op").value = s.p || "";
  } catch (e) {}

  $$(".qc").forEach(b => b.onclick = () => {
    const q = $("#ono");
    q.value = (q.value ? q.value + ", " : "") + b.textContent;
  });

  $("#oca").onchange = e => $("#osz").innerHTML = sizes(e.target.value);

  $("#osf").onsubmit = async e => {
    e.preventDefault();
    const v = $("#oca").value;
    const cc = CK.find(x => x.id == v);
    const d = {
      name: $("#on").value.trim(),
      phone: $("#op").value.trim(),
      cake: cc ? cc.n : "Custom design",
      cid: cc ? cc.id : "photo",
      size: $("#osz").value,
      date: $("#od").value,
      ship: $("#ody").value,
      addr: $("#oad").value.trim(),
      note: $("#ono").value.trim(),
      occ: $("#oo").value,
      id: "JB-" + (new Date().toISOString().slice(5, 10).replace("-", "")) + "-" + Math.floor(1000 + Math.random() * 9000)
    };
    try { localStorage.setItem("jb", JSON.stringify({ n: d.name, p: d.phone })); } catch (e) {}
    recordOrder(d);
    $("#oc").innerHTML = "<h2>Creating your order card…</h2>";
    try {
      await card(d);
    } catch (er) {
      $("#oc").innerHTML = "<h2>Something went wrong</h2><p>Please try again, or chat on WhatsApp.</p><a class='btn btn-wa' href='" + wa("Hi Bake With Shruti! I’d like to order a " + d.cake + ".") + "' target='_blank' rel='noopener'>Open WhatsApp</a>";
    }
  };

  $("#os").classList.add("on");
  $("#os").scrollTop = 0;
  $("#on").focus();
}

const intl = p => {
  p = (p || "").replace(/\D/g, "");
  return p.length == 10 ? "91" + p : p;
};

function msg(d) {
  return `🧁 NEW ORDER ${d.id}\nOccasion: ${d.occ || "-"}\nCake: ${d.cake}\nSize: ${d.size}\nDate needed: ${d.date || "flexible"}\nName: ${d.name}\nPhone: ${d.phone}\nService: Pickup only\nDetails: ${d.note || "-"}\nChat with customer: https://wa.me/${intl(d.phone)}\n(Order card photo attached)`;
}

const li = s => new Promise((r, j) => {
  const i = new Image();
  i.onload = () => r(i);
  i.onerror = j;
  i.src = s;
});

function wrap(x, s, w, max) {
  const ws = s.split(/\s+/);
  const L = [];
  let l = "";
  for (const w2 of ws) {
    const n = l ? l + " " + w2 : w2;
    if (x.measureText(n).width > w && l) {
      L.push(l);
      l = w2;
    } else {
      l = n;
    }
  }
  if (l) L.push(l);
  if (L.length > max) {
    L.length = max;
    L[max - 1] = L[max - 1].replace(/.{0,2}$/, "…");
  }
  return L;
}

async function card(d) {
  try {
    await document.fonts.load('600 50px "Cormorant Garamond"');
    await document.fonts.load('700 30px "Plus Jakarta Sans"');
  } catch (e) {}

  const W = 1080;
  const H = 1770;
  const cv = document.createElement("canvas");
  cv.width = W;
  cv.height = H;
  const x = cv.getContext("2d");

  const F = (w, s) => `${w} ${s}px "Plus Jakarta Sans",system-ui,sans-serif`;
  const S = (w, s, i) => `${i ? "italic " : ""}${w} ${s}px "Cormorant Garamond",Georgia,serif`;
  const rr = (a, b, w, h, r) => { x.beginPath(); x.roundRect(a, b, w, h, r); };
  const ls = v => { try { x.letterSpacing = v; } catch (e) {} };

  x.fillStyle = "#FAF9F6";
  x.fillRect(0, 0, W, H);

  x.lineWidth = 2;
  x.strokeStyle = "#E6E0D8";
  rr(40, 40, W - 80, H - 80, 28);
  x.stroke();

  const lg = await li(IMG.logo);
  const lw = 280;
  const lh = lw * lg.height / lg.width;
  x.drawImage(lg, (W - lw) / 2, 76, lw, lh);
  let y = 76 + lh + 20;

  x.textBaseline = "middle";
  x.textAlign = "center";
  x.fillStyle = "#8B2635";
  x.font = F(700, 20);
  ls("4px");
  x.fillText("HOMEMADE  ·  100% EGGLESS  ·  JAIN-MADE", W / 2, y + 10);
  ls("0px");

  y += 48;
  x.fillStyle = "#1C1917";
  rr(90, y, 900, 104, 20);
  x.fill();

  x.textAlign = "left";
  x.fillStyle = "#E88D9A";
  x.font = F(700, 17);
  ls("3px");
  x.fillText("ORDER CARD", 136, y + 32);
  ls("0px");
  x.fillStyle = "#FAF9F6";
  x.font = S(600, 48);
  x.fillText("New Order", 136, y + 70);

  x.font = F(700, 28);
  const idw = x.measureText("#" + d.id).width + 48;
  x.fillStyle = "#FFFFFF";
  rr(950 - idw, y + 24, idw, 56, 28);
  x.fill();
  x.fillStyle = "#1C1917";
  x.textAlign = "center";
  x.fillText("#" + d.id, 950 - idw / 2, y + 53);
  x.textAlign = "left";

  y += 104 + 44;
  const cc = CK.find(k => k.id == d.cid);
  const ph = await li(IMG[cc.k[0]]);

  x.save();
  rr(90, y, 470, 470, 20);
  x.clip();
  const sc = Math.max(470 / ph.width, 470 / ph.height);
  const pw = ph.width * sc;
  const pH = ph.height * sc;
  x.drawImage(ph, 90 + (470 - pw) / 2, y + (470 - pH) / 2, pw, pH);
  x.restore();

  x.fillStyle = "#8B2635";
  rr(110, y + 392, 220, 56, 28);
  x.fill();
  x.fillStyle = "#FFFFFF";
  x.font = F(700, 22);
  ls("2px");
  x.textAlign = "center";
  x.fillText("PICKUP ONLY", 220, y + 420);
  ls("0px");
  x.textAlign = "left";

  x.textBaseline = "top";
  let ry = y + 8;
  x.fillStyle = "#8B2635";
  x.font = F(700, 18);
  ls("3px");
  x.fillText("YOUR CAKE", 604, ry);
  ls("0px");
  ry += 34;
  x.fillStyle = "#1C1917";
  x.font = S(600, 58);
  for (const l of wrap(x, d.cake, 386, 2)) {
    x.fillText(l, 604, ry);
    ry += 64;
  }
  x.fillStyle = "#6B6560";
  x.font = F(400, 23);
  ry += 6;
  for (const l of wrap(x, cc.l, 386, 3)) {
    x.fillText(l, 604, ry);
    ry += 32;
  }

  const chip = (k, v, yy) => {
    x.fillStyle = "#FFFFFF";
    rr(604, yy, 386, 92, 14);
    x.fill();
    x.lineWidth = 2;
    x.strokeStyle = "#E6E0D8";
    rr(604, yy, 386, 92, 14);
    x.stroke();
    x.fillStyle = "#6B6560";
    x.font = F(700, 16);
    ls("2px");
    x.fillText(k, 632, yy + 18);
    ls("0px");
    x.fillStyle = "#1C1917";
    x.font = F(700, 30);
    x.fillText(v, 632, yy + 44);
  };

  chip("SIZE", d.size, y + 470 - 204);
  chip("DATE NEEDED", d.date ? new Date(d.date + "T00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "Flexible", y + 470 - 100);

  y += 470 + 44;
  x.fillStyle = "#FFFFFF";
  rr(90, y, 900, 410, 20);
  x.fill();
  x.lineWidth = 2;
  x.strokeStyle = "#E6E0D8";
  rr(90, y, 900, 410, 20);
  x.stroke();

  const fld = (k, v, xx, yy, w) => {
    x.fillStyle = "#8B2635";
    x.font = F(700, 16);
    ls("2px");
    x.fillText(k.toUpperCase(), xx, yy);
    ls("0px");
    x.fillStyle = "#1C1917";
    x.font = F(700, 30);
    const L = wrap(x, v || "-", w, 1);
    x.fillText(L[0], xx, yy + 28);
  };

  fld("Customer", d.name, 128, y + 32, 390);
  fld("Phone", d.phone, 570, y + 32, 390);
  fld("Service", "Pickup only", 128, y + 132, 390);
  fld("Occasion", d.occ || "Celebration", 570, y + 132, 390);

  x.fillStyle = "#E6E0D8";
  x.fillRect(128, y + 226, 824, 2);
  x.fillStyle = "#8B2635";
  x.font = F(700, 16);
  ls("2px");
  x.fillText("FLAVOUR, THEME OR MESSAGE", 128, y + 250);
  ls("0px");
  x.fillStyle = "#1C1917";
  x.font = F(500, 28);
  let ny = y + 286;
  for (const l of wrap(x, d.note || "No special instructions", 820, 3)) {
    x.fillText(l, 128, ny);
    ny += 40;
  }

  y += 410 + 36;
  x.fillStyle = "#1C1917";
  rr(90, y, 900, 124, 20);
  x.fill();

  x.textBaseline = "middle";
  x.textAlign = "center";
  x.fillStyle = "#FAF9F6";
  x.font = F(700, 30);
  x.fillText("FOR SHRUTI JAIN  ·  +91 96502 66532", 540, y + 44);
  x.fillStyle = "#A8A098";
  x.font = F(500, 22);
  x.fillText("Bake With Shruti  ·  Bake · Share · Smile", 540, y + 86);
  x.fillStyle = "#6B6560";
  x.font = F(600, 18);
  x.fillText("Placed " + new Date().toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }), 540, y + 124 + 34);

  const blob = await new Promise(r => cv.toBlob(r, "image/png"));
  LAST = {
    d,
    blob,
    url: cv.toDataURL("image/png"),
    file: new File([blob], "bake-with-shruti-order-" + d.id + ".png", { type: "image/png" })
  };
  showCard();
  autoSend();
}

async function autoSend() {
  const { d, file } = LAST;
  try {
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], text: msg(d), title: "Bake With Shruti order " + d.id });
    }
  } catch (e) {}
}

function showCard() {
  const { d, url } = LAST;
  $("#oc").innerHTML = `<span class="pill">Order ${d.id}</span><h2 style="margin-top:10px">Your order card is ready</h2><img class="oi" alt="Your Bake With Shruti order card" src="${url}">
<div class="cta"><button class="btn btn-wa" id="osd">Send card to Shruti on WhatsApp</button><button class="btn btn-ghost" id="oss">Save card</button><a class="btn btn-ghost" id="och" target="_blank" rel="noopener" href="${wa(msg(d))}">Open chat with Shruti</a></div>
<p class="tip" id="ot">On phones, your share menu opens automatically: choose <b>WhatsApp</b>, pick <b>Shruti Jain</b> and send. On desktop, save the card and attach it in the WhatsApp chat.</p>`;

  $("#osd").onclick = async () => {
    const { d, file } = LAST;
    try {
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], text: msg(d), title: "Bake With Shruti order " + d.id });
        return;
      }
      throw 0;
    } catch (e) {
      if (e && e.name == "AbortError") return;
      $("#ot").innerHTML = "Sharing isn’t available here. Tap <b>Save card</b>, then <b>Open chat with Shruti</b> and attach the card.";
    }
  };

  $("#oss").onclick = () => {
    try {
      const a = document.createElement("a");
      a.href = LAST.url;
      a.download = LAST.file.name;
      a.click();
    } catch (e) {
      $("#ot").textContent = "Press and hold (or right-click) the card image to save it, then attach it in the chat.";
    }
  };
}

function renderAdmin(skipSync) {
  const root = $("#admin-root");
  if (!root) return;
  if (sessionStorage.getItem("bws_admin_ok") !== "1") {
    root.innerHTML = `<div class="osb" style="margin:20px auto;max-width:440px">
      <p class="eyebrow">Owner Dashboard</p>
      <h2>Bake With Shruti Manager</h2>
      <p class="mut">Enter your manager PIN to manage orders, menu prices, promo banner, and Google Sheets sync.</p>
      <form id="pin-form">
        <label>PIN<input id="pin-in" type="password" inputmode="numeric" required placeholder="••••"></label>
        <button class="btn" type="submit">Unlock Manager</button>
      </form>
    </div>`;
    $("#pin-form").onsubmit = e => {
      e.preventDefault();
      if ($("#pin-in").value.trim() === (STORE.pin || "0504")) {
        sessionStorage.setItem("bws_admin_ok", "1");
        renderAdmin();
      } else {
        alert("Incorrect PIN.");
      }
    };
    return;
  }

  const orders = loadOrders();
  const counts = {
    total: orders.length,
    newc: orders.filter(o => o.status === "New").length,
    conf: orders.filter(o => o.status === "Confirmed" || o.status === "Baking").length,
    done: orders.filter(o => o.status === "Completed").length
  };

  root.innerHTML = `
    <div class="admin-bar">
      <div>
        <p class="eyebrow">Owner Dashboard</p>
        <h2>Orders &amp; Store Manager</h2>
      </div>
      <div class="cta" style="margin:0">
        <button class="btn btn-sm" id="add-manual-order" type="button">+ Log WhatsApp Order</button>
        <button class="btn btn-ghost btn-sm" id="sync-sheet" type="button">Sync from Sheet</button>
        <button class="btn btn-ghost btn-sm" id="export-csv" type="button">Export Orders CSV</button>
        <button class="btn btn-ghost btn-sm" id="admin-lock" type="button">Lock</button>
      </div>
    </div>

    <div class="admin-stats">
      <div class="admin-stat"><b>${counts.total}</b><span>Total orders</span></div>
      <div class="admin-stat"><b>${counts.newc}</b><span>New</span></div>
      <div class="admin-stat"><b>${counts.conf}</b><span>Confirmed / Baking</span></div>
      <div class="admin-stat"><b>${counts.done}</b><span>Completed</span></div>
    </div>

    <div class="table-wrap">
      <table class="orders-tbl">
        <thead>
          <tr><th>Order ID</th><th>Customer</th><th>Cake &amp; Size</th><th>Date Needed</th><th>Notes</th><th>Status</th><th>Action</th></tr>
        </thead>
        <tbody id="orders-tbody">
          ${orders.length ? orders.map((o, idx) => `<tr>
            <td><b>${o.id}</b><br><small class="mut">${(o.createdAt || "").slice(0, 10)}</small></td>
            <td>${o.name}<br><a href="tel:${o.phone}">${o.phone}</a></td>
            <td>${o.cake}<br><small class="mut">${o.size} · ${o.occ || "-"}</small></td>
            <td>${o.date || "Flexible"}</td>
            <td>${o.note || "-"}</td>
            <td>
              <select class="ord-status" data-idx="${idx}" style="padding:6px 28px 6px 10px;font-size:.84rem">
                ${["New", "Confirmed", "Baking", "Ready", "Completed"].map(st => `<option ${o.status === st ? "selected" : ""}>${st}</option>`).join("")}
              </select>
            </td>
            <td><button class="btn btn-ghost btn-sm ord-del" data-idx="${idx}" type="button" style="padding:6px 12px;font-size:.8rem">Delete</button></td>
          </tr>`).join("") : `<tr><td colspan="7" class="mut" style="text-align:center;padding:28px">No orders logged yet. Orders placed on the website or logged manually appear here.</td></tr>`}
        </tbody>
      </table>
    </div>

    <div class="admin-card">
      <h3>Menu Prices &amp; Store Settings</h3>
      <p class="mut" style="margin-top:6px">Updates are saved in this browser immediately. Leave a price blank to show "Ask for quote".</p>
      <form id="store-form" style="border:0;padding:0;margin-top:16px">
        <label>Promo Banner Text<input id="st-promo" value="${(STORE.promo || "").replace(/"/g, "&quot;")}"></label>
        <div class="two">
          <label>Instagram Handle or URL<input id="st-ig" placeholder="@bakewithshruti" value="${(STORE.instagram || "").replace(/"/g, "&quot;")}"></label>
          <label>City / Pickup Area<input id="st-city" placeholder="e.g. Rohini, New Delhi" value="${(STORE.city || "").replace(/"/g, "&quot;")}"></label>
        </div>
        <div class="two">
          <label>FSSAI Number (optional)<input id="st-fssai" value="${(STORE.fssai || "").replace(/"/g, "&quot;")}"></label>
          <label>Manager PIN<input id="st-pin" value="${(STORE.pin || "0504").replace(/"/g, "&quot;")}"></label>
        </div>
        <label>Google Sheets Webhook URL (for multi-device order sync)<input id="st-sheets" placeholder="https://script.google.com/macros/s/.../exec" value="${(STORE.sheetsUrl || "").replace(/"/g, "&quot;")}"></label>
        <h4 style="margin-top:12px">Starting Prices</h4>
        <div class="admin-grid">
          ${CK.map(c => `<label>${c.n}<input class="st-price" data-id="${c.id}" placeholder="e.g. ₹650 / half kg" value="${(STORE.prices[c.id] || "").replace(/"/g, "&quot;")}"></label>`).join("")}
        </div>
        <div class="cta"><button class="btn" type="submit">Save Settings</button></div>
      </form>
    </div>

    <div class="admin-card">
      <h3>Sync Customer Orders from Any Phone to Google Sheets</h3>
      <p class="mut" style="margin-top:6px">Because this is a static website, orders placed on a customer's phone only save locally unless you connect a free Google Sheet. Paste this 6-line script into <b>Google Sheets &rarr; Extensions &rarr; Apps Script</b>, deploy as a Web App ("Anyone" access), and paste the URL above:</p>
      <div class="code-box">function doPost(e) {
  var d = JSON.parse(e.postData.contents);
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  sheet.appendRow([new Date(), d.id, d.name, d.phone, d.cake, d.size, d.date, d.occ, d.note, d.status]);
  return ContentService.createTextOutput("OK");
}</div>
    </div>
  `;

  $$(".ord-status").forEach(sel => sel.onchange = e => {
    const list = loadOrders();
    const ord = list[+e.target.dataset.idx];
    ord.status = e.target.value;
    saveOrdersList(list);
    if (STORE.sheetsUrl) {
      fetch(STORE.sheetsUrl, {
        method: "POST",
        mode: "no-cors",
        keepalive: true,
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: "status", id: ord.id, status: ord.status })
      }).catch(() => {});
    }
    renderAdmin(true);
  });

  $$(".ord-del").forEach(btn => btn.onclick = e => {
    if (!confirm("Delete this order?")) return;
    const list = loadOrders();
    list.splice(+e.target.dataset.idx, 1);
    saveOrdersList(list);
    renderAdmin(true);
  });

  $("#add-manual-order").onclick = () => openOrder();
  $("#sync-sheet").onclick = () => syncSheet(true);
  $("#admin-lock").onclick = () => { sessionStorage.removeItem("bws_admin_ok"); renderAdmin(); };

  if (!skipSync && STORE.sheetsUrl) syncSheet(false);

  $("#export-csv").onclick = () => {
    const rows = [["Order ID", "Created", "Name", "Phone", "Cake", "Size", "Date Needed", "Occasion", "Notes", "Status"]];
    loadOrders().forEach(o => rows.push([o.id, o.createdAt || "", o.name, o.phone, o.cake, o.size, o.date || "", o.occ || "", (o.note || "").replace(/\n/g, " "), o.status || "New"]));
    const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = "bake-with-shruti-orders.csv";
    a.click();
  };

  $("#store-form").onsubmit = e => {
    e.preventDefault();
    const prices = {};
    $$(".st-price").forEach(inp => prices[inp.dataset.id] = inp.value.trim());
    saveStore({
      promo: $("#st-promo").value.trim(),
      instagram: $("#st-ig").value.trim(),
      city: $("#st-city").value.trim(),
      fssai: $("#st-fssai").value.trim(),
      pin: $("#st-pin").value.trim() || "0504",
      sheetsUrl: $("#st-sheets").value.trim(),
      prices
    });
    alert("Store settings saved!");
  };
}

async function syncSheet(manual) {
  if (!STORE.sheetsUrl) return;
  const btn = $("#sync-sheet");
  if (btn) btn.textContent = "Syncing…";
  try {
    const res = await fetch(STORE.sheetsUrl);
    const data = await res.json();
    if (Array.isArray(data)) {
      saveOrdersList(data);
      renderAdmin(true);
      return;
    }
  } catch (e) {
    if (manual) alert("Could not fetch orders from Google Sheet. Make sure doGet() is added and deployed as a new version.");
  }
  if (btn) btn.textContent = "Sync from Sheet";
}

document.addEventListener("click", e => {
  const a = e.target.closest("a[data-wa]");
  if (a && !a.hasAttribute("data-chat")) {
    e.preventDefault();
    const s = a.dataset.wa.toLowerCase();
    let c = CK.find(k => s.includes(k.n.toLowerCase().replace(/s$/, "")));
    if (!c) {
      const h = location.hash.slice(3);
      c = CK.find(k => location.hash.startsWith("#c-") && k.id == h);
    }
    openOrder(c && c.id);
  }
}, true);

$("#ox").onclick = () => $("#os").classList.remove("on");
$("#os").onclick = e => { if (e.target.id == "os") $("#os").classList.remove("on"); };
addEventListener("keydown", e => { if (e.key == "Escape") $("#os").classList.remove("on"); });

renderPromo();
route();
