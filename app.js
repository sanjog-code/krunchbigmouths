/**
 * KRUNCHBIGMOUTHS — THE HYPER-DRIP BURGER SYNDICATE
 * Client Architecture: Three.js 4K 3D Engine, Web Audio API Haptics,
 * CCTV Stream Simulator, Pop Culture Menu & Bite Bag Drawer.
 */

// 1. Web Audio Procedural Crunch Synthesizer
class SoundSynthesizer {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playCrunch() {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const ctx = this.ctx;

      // 1. Noise Burst (Crispy bun & cucumber crunch)
      const bufferSize = ctx.sampleRate * 0.08;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1400, ctx.currentTime);
      filter.Q.setValueAtTime(3.0, ctx.currentTime);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.35, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start();

      // 2. Sub impact thud (Heavy beef smash bite)
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(160, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.07);

      oscGain.gain.setValueAtTime(0.4, ctx.currentTime);
      oscGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.07);

      osc.connect(oscGain);
      oscGain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.07);
    } catch {}
  }

  playPop(freq = 880) {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const ctx = this.ctx;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.03);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.03);
    } catch {}
  }

  toggleRadio() {
    if (this.radioPlaying) {
      this.stopRadio();
      return false;
    } else {
      this.startRadio();
      return true;
    }
  }

  startRadio() {
    try {
      this.init();
      if (!this.ctx) return;
      this.radioPlaying = true;
      const ctx = this.ctx;

      this.radioMaster = ctx.createGain();
      this.radioMaster.gain.setValueAtTime(0.08, ctx.currentTime);
      this.radioMaster.connect(ctx.destination);

      // Vinyl / Flat-Top Sizzle crackle
      const bSize = ctx.sampleRate * 2;
      const cBuffer = ctx.createBuffer(1, bSize, ctx.sampleRate);
      const cData = cBuffer.getChannelData(0);
      for (let i = 0; i < bSize; i++) {
        cData[i] = Math.random() < 0.02 ? (Math.random() * 2 - 1) * 0.35 : (Math.random() * 2 - 1) * 0.015;
      }
      this.crackleNode = ctx.createBufferSource();
      this.crackleNode.buffer = cBuffer;
      this.crackleNode.loop = true;
      const cFilter = ctx.createBiquadFilter();
      cFilter.type = 'bandpass';
      cFilter.frequency.value = 1600;
      this.crackleNode.connect(cFilter);
      cFilter.connect(this.radioMaster);
      this.crackleNode.start();

      // Cyberpunk Lo-fi Arpeggiator (Pentatonic: D, F, G, A, C)
      const scale = [146.83, 174.61, 196.00, 220.00, 261.63, 293.66];
      let step = 0;
      this.radioTimer = setInterval(() => {
        if (!this.radioPlaying || !this.ctx) return;
        try {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = step % 4 === 0 ? 'triangle' : 'sine';
          const freq = scale[step % scale.length];
          osc.frequency.setValueAtTime(freq, ctx.currentTime);

          g.gain.setValueAtTime(0.001, ctx.currentTime);
          g.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 0.04);
          g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.32);

          osc.connect(g);
          g.connect(this.radioMaster);
          osc.start();
          osc.stop(ctx.currentTime + 0.35);

          step = (step + 1) % 16;
        } catch {}
      }, 420);
    } catch {}
  }

  stopRadio() {
    this.radioPlaying = false;
    if (this.radioTimer) {
      clearInterval(this.radioTimer);
      this.radioTimer = null;
    }
    if (this.crackleNode) {
      try { this.crackleNode.stop(); } catch {}
      this.crackleNode = null;
    }
  }
}

const sfx = new SoundSynthesizer();

// 2. Data Source: Pop Culture Food Menu
const MENU_ITEMS = [
  {
    id: 'cyber-smash',
    name: 'THE CYBER-SMASH 2077',
    tagline: 'NIGHT CITY MAILLARD PROTOCOL',
    price: 14.50,
    category: 'burgers',
    inspo: 'Cyberpunk 2077 Night City',
    stamp: '44 Farms 475°F Sear',
    image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=1200&q=85',
    desc: 'Two 3.5oz 44 Farms dry-aged patties smashed paper-thin on 475°F iron. Molten habanero-jack cheese, charred Vidalia laces, and black garlic aioli on brioche.',
  },
  {
    id: 'spider-bite',
    name: 'SPIDER-BITE CHOPPED SMASH',
    tagline: 'BROOKLYN BODEGA MULTIVERSE EDITION',
    price: 13.50,
    category: 'burgers',
    inspo: 'Spider-Verse Bodega Culture',
    stamp: 'Bodega Adobo Drip',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=85',
    desc: 'Lace-crusted chopped beef steak seasoned with Brooklyn bodega adobo, melted sharp white cheddar, crinkle-cut cucumber pickles, and hot chili-honey drip.',
  },
  {
    id: 'arcane-hextech',
    name: 'ARCANE HEXTECH TRIPLE',
    tagline: 'OVERCHARGED 10.5 OZ BRUTE WEIGHT',
    price: 17.00,
    category: 'burgers',
    inspo: 'Arcane: League of Legends',
    stamp: '10.5 Oz Triple Weight',
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=1200&q=85',
    desc: 'Three stacked smash patties (10.5oz), double Wisconsin aged cheddar, shallot bacon jam, and charred scallion remoulade on a toasted brioche crown.',
  },
  {
    id: 'bikini-bottom',
    name: 'BIKINI BOTTOM SECRET FORMULA',
    tagline: 'CRISPY KELP TALLOW FORMULA',
    price: 11.00,
    category: 'burgers',
    inspo: 'The Underwater Formula',
    stamp: 'Kelp Tallow Formula',
    image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=1200&q=85',
    desc: 'Golden sear beef patty, American cheese, crispy cucumber pickles, vine-ripe heirloom tomato slice, yellow mustard, and secret tangy pink spread.',
  },
  {
    id: 'dragonfruit-shake',
    name: 'NEON DRAGONFRUIT SHAKE',
    tagline: 'ULTRAVIOLET CHURNED CUSTARD',
    price: 8.50,
    category: 'shakes',
    inspo: 'Tokyo Night Market Sweets',
    stamp: 'Hand-Churned Custard',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=1200&q=85',
    desc: 'Whole Jersey dairy frozen custard hand-spun with fresh pink dragonfruit puree, Madagascar vanilla bean paste, and popping boba pearls.',
  },
  {
    id: 'tallow-russets',
    name: 'TALLOW TWICE-CRISP RUSSETS',
    tagline: 'DOUBLE-FRIED IN SMOKED BEEF TALLOW',
    price: 5.50,
    category: 'sides',
    inspo: 'French Fry Supremacy Standard',
    stamp: 'Twice-Fried in Tallow',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=1200&q=85',
    desc: 'Idaho Kennebec cut potatoes soaked in brine, blanched, and twice-fried in seasoned beef tallow with smoked Maldon salt and garlic aioli.',
  },
];

// 3. CCTV Feed Profiles
const CCTV_FEEDS = [
  {
    title: '475°F NIGHT CITY MAILLARD SEAR',
    channel: 'GRILL-CAM #01',
    desc: '40-day dry-aged 44 Farms chuck & brisket pressed with 25kg steel irons for lacy crispy skirt edges.',
    poster: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1400&q=85',
  },
  {
    title: 'THE DOUBLE CHEDDAR CASCADE',
    channel: 'MACRO LENS #04',
    desc: 'Aged Wisconsin cheddar melting over two sizzling patties with caramelized Vidalia onions.',
    poster: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=85',
  },
  {
    title: 'SPIDER-VERSE BODEGA SPECIAL',
    channel: 'BKLYN STREET #09',
    desc: 'Buttered Martin’s potato bun toasted on tallow, stacked with crunchy cucumbers and hot ghost pepper jam.',
    poster: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=1200&q=85',
  },
];

// State
let cart = [
  { item: MENU_ITEMS[0], quantity: 1 },
  { item: MENU_ITEMS[5], quantity: 1 },
];
let discountPercent = 0;
let isExploded = false;
let isRotating = true;
let isSteamActive = true;
let hasExtraPatty = false;
let hasExtraCheese = false;
let hasSpicyDrip = false;

// DOM Handles
const btnToggleSfx = document.getElementById('btnToggleSfx');
const sfxStatus = document.getElementById('sfxStatus');
const btnRadioToggle = document.getElementById('btnRadioToggle');
const radioStatus = document.getElementById('radioStatus');
const btnOpenDrawer = document.getElementById('btnOpenDrawer');
const btnCloseDrawer = document.getElementById('btnCloseDrawer');
const drawerBackdrop = document.getElementById('drawerBackdrop');
const drawerItemsList = document.getElementById('drawerItemsList');
const drawerItemCount = document.getElementById('drawerItemCount');
const bagCounter = document.getElementById('bagCounter');
const inputPromo = document.getElementById('inputPromo');
const btnApplyPromo = document.getElementById('btnApplyPromo');
const promoFeedback = document.getElementById('promoFeedback');
const subtotalVal = document.getElementById('subtotalVal');
const discountRow = document.getElementById('discountRow');
const discountVal = document.getElementById('discountVal');
const taxVal = document.getElementById('taxVal');
const totalVal = document.getElementById('totalVal');
const btnCheckout = document.getElementById('btnCheckout');
const ticketModalBackdrop = document.getElementById('ticketModalBackdrop');
const modalTicketNum = document.getElementById('modalTicketNum');
const btnCloseModalTicket = document.getElementById('btnCloseModalTicket');

const btnHeroChomp = document.getElementById('btnHeroChomp');
const btnHeroExplode = document.getElementById('btnHeroExplode');
const btnExplode3D = document.getElementById('btnExplode3D');
const btnSpin3D = document.getElementById('btnSpin3D');
const btnSteam3D = document.getElementById('btnSteam3D');
const btnExtraPatty3D = document.getElementById('btnExtraPatty3D');
const btnExtraCheese3D = document.getElementById('btnExtraCheese3D');
const btnSpicyDrip3D = document.getElementById('btnSpicyDrip3D');

// Sound & Radio Toggles
btnToggleSfx.addEventListener('click', () => {
  sfx.enabled = !sfx.enabled;
  sfxStatus.textContent = sfx.enabled ? 'ON' : 'OFF';
  if (sfx.enabled) sfx.playCrunch();
});

if (btnRadioToggle) {
  btnRadioToggle.addEventListener('click', () => {
    const isPlaying = sfx.toggleRadio();
    if (radioStatus) {
      radioStatus.textContent = isPlaying ? 'ON (LO-FI)' : 'OFF';
    }
    btnRadioToggle.classList.toggle('active', isPlaying);
  });
}

function updateBurgerTelemetry() {
  const weightEl = document.getElementById('telemetryWeight');
  const calEl = document.getElementById('telemetryCalories');
  const crunchEl = document.getElementById('telemetryCrunch');
  if (!weightEl || !calEl || !crunchEl) return;

  let weight = 7.0;
  let cal = 840;
  let score = 9.8;

  if (hasExtraPatty) { weight += 3.5; cal += 340; }
  if (hasExtraCheese) { weight += 1.0; cal += 120; }
  if (hasSpicyDrip) { score = 10.0; cal += 45; }

  weightEl.textContent = `${weight.toFixed(1)} OZ`;
  calEl.textContent = `${cal} KCAL`;
  crunchEl.textContent = hasSpicyDrip ? '10/10 (FIRE)' : `${score.toFixed(1)}/10`;
}

if (btnExtraPatty3D) {
  btnExtraPatty3D.addEventListener('click', () => {
    hasExtraPatty = !hasExtraPatty;
    btnExtraPatty3D.classList.toggle('active', hasExtraPatty);
    sfx.playCrunch();
    updateBurgerTelemetry();
  });
}

if (btnExtraCheese3D) {
  btnExtraCheese3D.addEventListener('click', () => {
    hasExtraCheese = !hasExtraCheese;
    btnExtraCheese3D.classList.toggle('active', hasExtraCheese);
    sfx.playPop(1150);
    updateBurgerTelemetry();
  });
}

if (btnSpicyDrip3D) {
  btnSpicyDrip3D.addEventListener('click', () => {
    hasSpicyDrip = !hasSpicyDrip;
    btnSpicyDrip3D.classList.toggle('active', hasSpicyDrip);
    sfx.playPop(1320);
    updateBurgerTelemetry();
  });
}

// Telemetry Jitter
setInterval(() => {
  const tempEl = document.getElementById('telemetryTemp');
  if (tempEl) {
    const temp = 475 + Math.floor(Math.random() * 4) - 2;
    tempEl.textContent = `${temp}°F SEAR`;
  }
}, 3500);

// CCTV Stream Switcher & Canvas Sizzle
const cctvMainPoster = document.getElementById('cctvMainPoster');
const cctvTitle = document.getElementById('cctvTitle');
const cctvDesc = document.getElementById('cctvDesc');
const cctvBadgeChannel = document.getElementById('cctvBadgeChannel');
const channelBtns = document.querySelectorAll('.channel-btn');

channelBtns.forEach((btn, idx) => {
  btn.addEventListener('click', () => {
    sfx.playPop(1040);
    channelBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const feed = CCTV_FEEDS[idx];
    cctvMainPoster.src = feed.poster;
    cctvTitle.textContent = feed.title;
    cctvDesc.textContent = feed.desc;
    cctvBadgeChannel.textContent = feed.channel;
  });
});

// Sizzle Canvas Particles, Steam & Dynamic Telemetry
const sizzleCanvas = document.getElementById('sizzleCanvas');
if (sizzleCanvas) {
  const sCtx = sizzleCanvas.getContext('2d');
  sizzleCanvas.width = 800;
  sizzleCanvas.height = 320;
  const embers = Array.from({ length: 45 }).map(() => ({
    x: Math.random() * 800,
    y: 180 + Math.random() * 140,
    vy: 1.2 + Math.random() * 2.8,
    vx: (Math.random() - 0.5) * 1.8,
    r: 1.2 + Math.random() * 2.5,
    alpha: 0.3 + Math.random() * 0.7,
    color: Math.random() > 0.35 ? '#f59e0b' : '#ef4444',
  }));

  const smokePuffs = Array.from({ length: 14 }).map(() => ({
    x: Math.random() * 800,
    y: 180 + Math.random() * 140,
    vy: 0.6 + Math.random() * 1.1,
    vx: (Math.random() - 0.4) * 0.8,
    r: 18 + Math.random() * 26,
    alpha: 0.04 + Math.random() * 0.08,
  }));

  let scanlineY = 0;

  function loopSizzle() {
    sCtx.clearRect(0, 0, 800, 320);

    smokePuffs.forEach(smk => {
      smk.y -= smk.vy;
      smk.x += smk.vx;
      smk.r += 0.12;
      smk.alpha -= 0.0006;
      if (smk.y < 30 || smk.alpha <= 0) {
        smk.y = 280 + Math.random() * 30;
        smk.x = Math.random() * 800;
        smk.r = 16 + Math.random() * 20;
        smk.alpha = 0.05 + Math.random() * 0.08;
      }
      const grad = sCtx.createRadialGradient(smk.x, smk.y, 0, smk.x, smk.y, smk.r);
      grad.addColorStop(0, 'rgba(255, 230, 200, ' + (smk.alpha * 1.4) + ')');
      grad.addColorStop(1, 'rgba(255, 200, 150, 0)');
      sCtx.fillStyle = grad;
      sCtx.beginPath();
      sCtx.arc(smk.x, smk.y, smk.r, 0, Math.PI * 2);
      sCtx.fill();
    });

    embers.forEach(p => {
      p.y -= p.vy;
      p.x += p.vx;
      p.alpha -= 0.009;
      if (p.y < 60 || p.alpha <= 0) {
        p.y = 300;
        p.x = Math.random() * 800;
        p.alpha = 0.6 + Math.random() * 0.4;
      }
      sCtx.beginPath();
      sCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      sCtx.fillStyle = p.color;
      sCtx.globalAlpha = p.alpha;
      sCtx.fill();
    });

    scanlineY = (scanlineY + 1.8) % 320;
    sCtx.fillStyle = 'rgba(245, 158, 11, 0.06)';
    sCtx.fillRect(0, scanlineY, 800, 3);

    sCtx.globalAlpha = 0.85;
    sCtx.font = '700 11px monospace';
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0] + '.' + String(Math.floor(now.getMilliseconds() / 100));
    const tempF = (475 + Math.sin(Date.now() * 0.002) * 1.4).toFixed(1);
    sCtx.fillStyle = '#f59e0b';
    sCtx.fillText(`LIVE TELEMETRY // ${timeStr} // TEMP: ${tempF}°F // 60 FPS`, 20, 305);

    sCtx.globalAlpha = 1.0;
    requestAnimationFrame(loopSizzle);
  }
  loopSizzle();
}

document.getElementById('btnSizzleSfx').addEventListener('click', () => {
  sfx.playCrunch();
});

// 4. Render Menu
const menuCardsGrid = document.getElementById('menuCardsGrid');
const filterBtns = document.querySelectorAll('.filter-btn');

function showToast(message) {
  let toast = document.querySelector('.chomped-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'chomped-toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}

function renderMenuCards(cat = 'all') {
  menuCardsGrid.innerHTML = '';
  const filtered = cat === 'all' ? MENU_ITEMS : MENU_ITEMS.filter(m => m.category === cat);

  if (filtered.length === 0) {
    menuCardsGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 48px 0; color: #71717a;">
        <h4 style="color: #fff; font-size: 16px; margin-bottom: 6px;">No drops in this category</h4>
        <p style="font-size: 13px; margin-bottom: 12px;">Check back on the next flat-top shift.</p>
        <button class="filter-btn active" onclick="renderMenuCards('all')">RESET TO FULL MENU</button>
      </div>
    `;
    return;
  }

  filtered.forEach(item => {
    const card = document.createElement('div');
    card.className = `menu-card pop-menu-card pop-card-${item.id}`;
    
    let badgeClass = 'badge-cyber';
    if (item.id === 'spider-bite') badgeClass = 'badge-spider';
    if (item.id === 'arcane-hextech') badgeClass = 'badge-arcane';
    if (item.id === 'bikini-bottom') badgeClass = 'badge-bikini';
    if (item.id === 'dragonfruit-shake') badgeClass = 'badge-shake';
    if (item.id === 'tallow-russets') badgeClass = 'badge-sides';

    card.innerHTML = `
      <div class="card-media">
        <img src="${item.image}" alt="${item.name}" loading="lazy">
        <span class="card-inspo-pill ${badgeClass}">${item.inspo}</span>
        <span class="card-stamp">${item.stamp || '🔥 475°F SEAR'}</span>
        <span class="card-price-badge tabular-nums">$${item.price.toFixed(2)}</span>
      </div>
      <div class="card-body">
        <div>
          <div class="card-tagline">${item.tagline}</div>
          <h3 class="card-title">${item.name}</h3>
          <p class="card-desc">${item.desc}</p>
        </div>
        <button class="btn-card-add menu-card-btn pop-btn-add" data-id="${item.id}">
          <span>ADD TO BAG</span>
          <span class="pop-btn-plus">+</span>
        </button>
      </div>
    `;
    menuCardsGrid.appendChild(card);
  });

  menuCardsGrid.querySelectorAll('.btn-card-add').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.currentTarget.getAttribute('data-id');
      const item = MENU_ITEMS.find(m => m.id === id);
      if (item) {
        sfx.playCrunch();
        addToCart(item);
      }
    });
  });
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    sfx.playPop(900);
    filterBtns.forEach(b => b.classList.remove('active'));
    e.currentTarget.classList.add('active');
    renderMenuCards(e.currentTarget.getAttribute('data-cat'));
  });
});

// 5. Bite Bag Management
function addToCart(item) {
  const existing = cart.find(ci => ci.item.id === item.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ item, quantity: 1 });
  }
  showToast(`CHOMPED! Added ${item.name} to Bite Bag`);
  updateBagUI();
}

function updateQuantity(id, delta) {
  sfx.playPop(delta > 0 ? 820 : 540);
  const idx = cart.findIndex(ci => ci.item.id === id);
  if (idx === -1) return;
  cart[idx].quantity += delta;
  if (cart[idx].quantity <= 0) {
    cart.splice(idx, 1);
  }
  updateBagUI();
}
window.updateQuantity = updateQuantity;

function updateBagUI() {
  const totalCount = cart.reduce((acc, ci) => acc + ci.quantity, 0);
  bagCounter.textContent = totalCount;
  drawerItemCount.textContent = totalCount;

  // Sticky order bar elements
  const stickyBar = document.getElementById('stickyOrderBar');
  const stickyItemCount = document.getElementById('stickyItemCount');
  const stickyTotalVal = document.getElementById('stickyTotalVal');

  // Reward progress elements
  const rewardProgressBar = document.getElementById('rewardProgressBar');
  const rewardProgressLabel = document.getElementById('rewardProgressLabel');
  const rewardProgressPercent = document.getElementById('rewardProgressPercent');

  if (cart.length === 0) {
    if (stickyBar) stickyBar.classList.remove('visible');
    if (rewardProgressBar) {
      rewardProgressBar.style.width = '0%';
      rewardProgressPercent.textContent = '0%';
      rewardProgressLabel.textContent = 'ADD $35.00 FOR FREE VIP NIGHT DROP & STICKER PACK';
    }
    drawerItemsList.innerHTML = `
      <div style="text-align: center; color: #71717a; padding: 48px 0;">
        <h4 style="color: #fff; font-size: 16px; margin-bottom: 6px;">Your Bite Bag is empty!</h4>
        <p style="font-size: 13px;">Chomp on some 44 Farms smash patties or custards.</p>
      </div>
    `;
    subtotalVal.textContent = '$0.00';
    taxVal.textContent = '$0.00';
    totalVal.textContent = '$0.00';
    btnCheckout.disabled = true;
    return;
  }

  btnCheckout.disabled = false;
  drawerItemsList.innerHTML = '';
  let sub = 0;

  cart.forEach(({ item, quantity }) => {
    const lineCost = item.price * quantity;
    sub += lineCost;

    const row = document.createElement('div');
    row.style.display = 'flex';
    row.style.justifyContent = 'space-between';
    row.style.alignItems = 'center';
    row.style.background = '#121215';
    row.style.padding = '12px';
    row.style.borderRadius = '12px';
    row.style.border = '1px solid #27272a';
    row.innerHTML = `
      <div style="flex: 1; min-width: 0;">
        <div style="font-weight: 800; font-size: 13px; color: #fff; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${item.name}</div>
        <div style="font-family: var(--font-mono); font-size: 11px; color: #f59e0b;" class="tabular-nums">$${item.price.toFixed(2)} each</div>
      </div>
      <div style="display: flex; gap: 8px; align-items: center; background: #09090b; padding: 4px 8px; border-radius: 8px; border: 1px solid #27272a;">
        <button onclick="updateQuantity('${item.id}', -1)" style="background: none; border: none; color: #a1a1aa; cursor: pointer; font-size: 14px;">−</button>
        <span class="tabular-nums" style="font-weight: 800; font-size: 12px; color: #fff;">${quantity}</span>
        <button onclick="updateQuantity('${item.id}', 1)" style="background: none; border: none; color: #a1a1aa; cursor: pointer; font-size: 14px;">+</button>
      </div>
    `;
    drawerItemsList.appendChild(row);
  });

  const discountAmount = sub * (discountPercent / 100);
  if (discountPercent > 0) {
    discountRow.style.display = 'flex';
    discountVal.textContent = `-$${discountAmount.toFixed(2)}`;
  } else {
    discountRow.style.display = 'none';
  }

  const taxable = Math.max(0, sub - discountAmount);
  const tax = taxable * 0.0825;
  const total = taxable + tax;

  subtotalVal.textContent = `$${sub.toFixed(2)}`;
  taxVal.textContent = `$${tax.toFixed(2)}`;
  totalVal.textContent = `$${total.toFixed(2)}`;

  // Sync Sticky Order Bar
  if (stickyBar) {
    stickyBar.classList.add('visible');
    if (stickyItemCount) stickyItemCount.textContent = `${totalCount} ${totalCount === 1 ? 'BITE' : 'BITES'}`;
    if (stickyTotalVal) stickyTotalVal.textContent = `$${total.toFixed(2)}`;
  }

  // Sync VIP Reward Threshold Progress ($35 milestone)
  if (rewardProgressBar && rewardProgressLabel && rewardProgressPercent) {
    const threshold = 35.0;
    const progressPct = Math.min(100, Math.round((sub / threshold) * 100));
    rewardProgressBar.style.width = `${progressPct}%`;
    rewardProgressPercent.textContent = `${progressPct}%`;
    if (sub >= threshold) {
      rewardProgressLabel.textContent = '🎉 FREE VIP NIGHT DROP & STICKER PACK UNLOCKED!';
    } else {
      const remaining = (threshold - sub).toFixed(2);
      rewardProgressLabel.textContent = `ADD $${remaining} FOR FREE VIP NIGHT DROP & STICKER PACK`;
    }
  }
}

// Drawer Toggle
btnOpenDrawer.addEventListener('click', () => {
  sfx.playPop(750);
  drawerBackdrop.classList.add('active');
  document.body.style.overflow = 'hidden';
});

function closeDrawer() {
  sfx.playPop(500);
  drawerBackdrop.classList.remove('active');
  document.body.style.overflow = '';
}
btnCloseDrawer.addEventListener('click', closeDrawer);
drawerBackdrop.addEventListener('click', (e) => {
  if (e.target === drawerBackdrop) closeDrawer();
});

// Promo Validation
btnApplyPromo.addEventListener('click', () => {
  const code = inputPromo.value.trim().toUpperCase();
  if (code === 'BIGMOUTH20' || code === 'KRUNCH20') {
    discountPercent = 20;
    promoFeedback.style.display = 'block';
    promoFeedback.style.color = '#a3e635';
    promoFeedback.textContent = '✓ 20% GEN Z VIP DISCOUNT APPLIED';
    sfx.playCrunch();
    updateBagUI();
  } else {
    promoFeedback.style.display = 'block';
    promoFeedback.style.color = '#ef4444';
    promoFeedback.textContent = 'Invalid code. Try: BIGMOUTH20';
    sfx.playPop(300);
  }
});

// Checkout Flow
btnCheckout.addEventListener('click', () => {
  if (cart.length === 0) return;
  sfx.playCrunch();
  closeDrawer();
  const ticketId = Math.floor(100 + Math.random() * 900);
  modalTicketNum.textContent = `ORDER #${ticketId}`;
  ticketModalBackdrop.classList.add('active');
  cart = [];
  discountPercent = 0;
  inputPromo.value = '';
  promoFeedback.style.display = 'none';
  updateBagUI();
});

btnCloseModalTicket.addEventListener('click', () => {
  sfx.playPop(600);
  ticketModalBackdrop.classList.remove('active');
  document.body.style.overflow = '';
});

// Hero Buttons
btnHeroChomp.addEventListener('click', () => {
  sfx.playCrunch();
  addToCart(MENU_ITEMS[0]);
  btnOpenDrawer.click();
});

function toggleExplode() {
  isExploded = !isExploded;
  btnExplode3D.textContent = isExploded ? 'ASSEMBLE' : 'EXPLODE';
  btnExplode3D.classList.toggle('active', isExploded);
  btnHeroExplode.textContent = isExploded ? 'ASSEMBLE BURGER' : 'EXPLODE 3D LAYERS';
  sfx.playPop(isExploded ? 950 : 650);
}

btnHeroExplode.addEventListener('click', toggleExplode);
btnExplode3D.addEventListener('click', toggleExplode);

btnSpin3D.addEventListener('click', () => {
  isRotating = !isRotating;
  btnSpin3D.classList.toggle('active', isRotating);
  sfx.playPop(800);
});

btnSteam3D.addEventListener('click', () => {
  isSteamActive = !isSteamActive;
  btnSteam3D.classList.toggle('active', isSteamActive);
  sfx.playPop(850);
});

// =========================================================================
// 6. THREE.JS 4K SMOOTH-SCROLL ROTATING 3D BURGER ENGINE
// =========================================================================
const container3D = document.getElementById('burger3dContainer');
if (container3D && typeof THREE !== 'undefined') {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, container3D.clientWidth / container3D.clientHeight, 0.1, 100);
  camera.position.set(0, 0.4, 5.0);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2.5));
  renderer.setSize(container3D.clientWidth, container3D.clientHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;
  container3D.appendChild(renderer.domElement);

  // Lights
  scene.add(new THREE.AmbientLight(0xfff7ed, 1.2));

  const keyLight = new THREE.DirectionalLight(0xffb84d, 3.2);
  keyLight.position.set(4, 5, 4);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.width = 2048;
  keyLight.shadow.mapSize.height = 2048;
  scene.add(keyLight);

  const rimPink = new THREE.DirectionalLight(0xff007f, 2.4);
  rimPink.position.set(-4, 3, -4);
  scene.add(rimPink);

  const rimLime = new THREE.DirectionalLight(0xa3e635, 1.8);
  rimLime.position.set(3, -2, -3);
  scene.add(rimLime);

  // Master Group
  const burgerGroup = new THREE.Group();
  scene.add(burgerGroup);

  // Helper: Procedural Canvas Texture Generator for Photorealistic Tactile Relief
  function createBunBumpTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 4000; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const r = Math.random() * 2 + 0.5;
      const shade = Math.floor(Math.random() * 50 + 105);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 3);
    return tex;
  }

  function createPattyBumpTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#606060';
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 6000; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const rw = Math.random() * 6 + 1;
      const rh = Math.random() * 4 + 1;
      const shade = Math.floor(Math.random() * 120 + 20);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(x, y, rw, rh);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(4, 2);
    return tex;
  }

  const bunBump = createBunBumpTexture();
  const pattyBump = createPattyBumpTexture();

  // PBR Materials with Theme-Graded Surface Bump
  const bunMat = new THREE.MeshPhysicalMaterial({
    color: 0xd97706,
    roughness: 0.38,
    clearcoat: 0.35,
    bumpMap: bunBump,
    bumpScale: 0.015
  });
  const sesameMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.3 });
  const cucumberMat = new THREE.MeshPhysicalMaterial({ color: 0x16a34a, roughness: 0.2, transmission: 0.4, transparent: true, opacity: 0.95 });
  const tomatoMat = new THREE.MeshPhysicalMaterial({ color: 0xdc2626, roughness: 0.15, clearcoat: 0.6 });
  const cheeseMat = new THREE.MeshPhysicalMaterial({ color: 0xf59e0b, roughness: 0.3, clearcoat: 0.25 });
  const pattyMat = new THREE.MeshStandardMaterial({
    color: 0x3a1e12,
    roughness: 0.88,
    bumpMap: pattyBump,
    bumpScale: 0.04
  });

  const layers = {};

  // 1. Top Bun
  const topBun = new THREE.Mesh(new THREE.SphereGeometry(1.2, 32, 24, 0, Math.PI * 2, 0, Math.PI / 2), bunMat);
  topBun.scale.set(1.15, 0.65, 1.15);
  topBun.position.y = 0.55;
  topBun.castShadow = true;
  burgerGroup.add(topBun);
  layers.topBun = topBun;

  // Sesame Seeds
  const seedGeo = new THREE.SphereGeometry(0.035, 8, 6);
  seedGeo.scale(0.8, 1.6, 0.4);
  const seedMesh = new THREE.InstancedMesh(seedGeo, sesameMat, 90);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 90; i++) {
    const phi = Math.random() * 0.85 + 0.15;
    const theta = Math.random() * Math.PI * 2;
    const r = 1.25 * Math.sin(phi);
    dummy.position.set(r * Math.cos(theta), 0.55 + 0.78 * Math.cos(phi), r * Math.sin(theta));
    dummy.rotation.set(Math.random() * 0.4, theta, Math.random() * 0.4);
    dummy.updateMatrix();
    seedMesh.setMatrixAt(i, dummy.matrix);
  }
  seedMesh.instanceMatrix.needsUpdate = true;
  topBun.add(seedMesh);

  // 2. Cucumbers
  const cucGroup = new THREE.Group();
  cucGroup.position.y = 0.38;
  [[-0.45, 0.25, 0.1], [0.45, 0.28, -0.1], [-0.15, -0.45, 0.15], [0.35, -0.38, -0.15]].forEach(([x, z, rz]) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.05, 24), cucumberMat);
    m.position.set(x, 0, z);
    m.rotation.set(0.05, 0, rz);
    m.castShadow = true;
    cucGroup.add(m);
  });
  burgerGroup.add(cucGroup);
  layers.cucumber = cucGroup;

  // 3. Tomatoes
  const tomGroup = new THREE.Group();
  tomGroup.position.y = 0.24;
  const t1 = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 0.09, 32), tomatoMat);
  t1.position.set(-0.35, 0, 0);
  t1.castShadow = true;
  tomGroup.add(t1);
  const t2 = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 0.09, 32), tomatoMat);
  t2.position.set(0.35, 0.02, 0);
  t2.castShadow = true;
  tomGroup.add(t2);
  burgerGroup.add(tomGroup);
  layers.tomato = tomGroup;

  // 4. Melted Cheese
  const cheese = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.04, 1.6), cheeseMat);
  cheese.position.y = 0.12;
  cheese.rotation.y = Math.PI / 4;
  cheese.castShadow = true;
  burgerGroup.add(cheese);
  layers.cheese = cheese;

  // 5. Patty
  const patty = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 0.28, 36), pattyMat);
  patty.position.y = -0.06;
  patty.castShadow = true;
  burgerGroup.add(patty);
  layers.patty = patty;

  // 5b. Extra Smash Patty (Customizer)
  const extraPatty = new THREE.Mesh(new THREE.CylinderGeometry(1.22, 1.22, 0.26, 36), pattyMat);
  extraPatty.position.y = -0.22;
  extraPatty.castShadow = true;
  extraPatty.visible = false;
  burgerGroup.add(extraPatty);
  layers.extraPatty = extraPatty;

  // 5c. Extra Molten Cheese (Customizer)
  const extraCheese = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.035, 1.52), cheeseMat);
  extraCheese.position.y = -0.10;
  extraCheese.rotation.y = Math.PI / 8;
  extraCheese.castShadow = true;
  extraCheese.visible = false;
  burgerGroup.add(extraCheese);
  layers.extraCheese = extraCheese;

  // 5d. Spicy Drip Drops (Customizer)
  const dripMat = new THREE.MeshPhysicalMaterial({
    color: 0xef4444,
    roughness: 0.12,
    transmission: 0.65,
    transparent: true,
    opacity: 0.92,
    clearcoat: 0.8
  });
  const spicyDripGroup = new THREE.Group();
  [
    [-0.85, 0.16, 0.58, 0.11, 0.28],
    [0.92, 0.14, -0.42, 0.09, 0.32],
    [0.22, 0.12, 0.94, 0.13, 0.34],
    [-0.52, 0.10, -0.86, 0.10, 0.25],
    [0.72, 0.08, 0.68, 0.12, 0.30]
  ].forEach(([x, y, z, r, h]) => {
    const drip = new THREE.Mesh(new THREE.ConeGeometry(r, h, 16), dripMat);
    drip.position.set(x, y, z);
    drip.rotation.x = Math.PI;
    spicyDripGroup.add(drip);
  });
  spicyDripGroup.visible = false;
  burgerGroup.add(spicyDripGroup);
  layers.spicyDrip = spicyDripGroup;

  // 6. Bottom Bun
  const bottomBun = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.15, 0.34, 32), bunMat);
  bottomBun.position.y = -0.38;
  bottomBun.castShadow = true;
  burgerGroup.add(bottomBun);
  layers.bottomBun = bottomBun;

  // Sizzle Steam Particles
  const pCount = 50;
  const pGeo = new THREE.BufferGeometry();
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 1.4;
    pPos[i * 3 + 1] = (Math.random() - 0.5) * 0.3;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 1.4;
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const pMat = new THREE.PointsMaterial({ color: 0xffedd5, size: 0.06, transparent: true, opacity: 0.35 });
  const pMesh = new THREE.Points(pGeo, pMat);
  burgerGroup.add(pMesh);

  // Mouse Drag Inertia
  let isDragging = false;
  let prevX = 0, prevY = 0;
  let targetRotY = 0, targetRotX = 0;

  renderer.domElement.addEventListener('mousedown', (e) => {
    isDragging = true;
    prevX = e.clientX;
    prevY = e.clientY;
    isRotating = false;
    btnSpin3D.classList.remove('active');
  });
  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    targetRotY += (e.clientX - prevX) * 0.008;
    targetRotX = Math.max(-0.5, Math.min(0.5, targetRotX + (e.clientY - prevY) * 0.005));
    prevX = e.clientX;
    prevY = e.clientY;
  });
  window.addEventListener('mouseup', () => { isDragging = false; });

  // Scroll Rotation Binding
  let scrollProgress = 0;
  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    if (total > 0) scrollProgress = window.scrollY / total;
  }, { passive: true });

  // Animation Loop
  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const delta = clock.getDelta();
    const time = clock.getElapsedTime();

    if (isRotating) targetRotY += 0.4 * delta;

    const scrollSpin = scrollProgress * Math.PI * 4;
    burgerGroup.rotation.y += (targetRotY + scrollSpin - burgerGroup.rotation.y) * 0.08;
    burgerGroup.rotation.x += (targetRotX - burgerGroup.rotation.x) * 0.08;
    burgerGroup.position.y = -0.1 + Math.sin(time * 1.8) * 0.05;

    // Steam
    if (isSteamActive) {
      const pos = pMesh.geometry.attributes.position.array;
      for (let i = 0; i < pCount; i++) {
        pos[i * 3 + 1] += 0.01;
        if (pos[i * 3 + 1] > 1.2) pos[i * 3 + 1] = -0.1;
      }
      pMesh.geometry.attributes.position.needsUpdate = true;
    }

    // Visibility Sync
    if (layers.extraPatty) layers.extraPatty.visible = hasExtraPatty;
    if (layers.extraCheese) layers.extraCheese.visible = hasExtraCheese;
    if (layers.spicyDrip) layers.spicyDrip.visible = hasSpicyDrip;

    // Exploded / Customizer View Lerp Targets
    const stackLift = hasExtraPatty ? 0.22 : 0;
    const targets = isExploded ? {
      topBun: 1.25 + stackLift,
      cucumber: 0.80 + stackLift,
      tomato: 0.45 + stackLift,
      cheese: 0.15 + stackLift,
      patty: -0.15,
      extraCheese: -0.35,
      extraPatty: -0.55,
      bottomBun: -0.95
    } : {
      topBun: 0.55 + stackLift,
      cucumber: 0.38 + stackLift,
      tomato: 0.24 + stackLift,
      cheese: 0.12 + stackLift,
      patty: -0.06 + (hasExtraPatty ? 0.08 : 0),
      extraCheese: -0.08,
      extraPatty: -0.22,
      bottomBun: -0.38 - (hasExtraPatty ? 0.12 : 0)
    };

    Object.keys(targets).forEach(k => {
      if (layers[k]) layers[k].position.y += (targets[k] - layers[k].position.y) * 0.1;
    });

    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener('resize', () => {
    camera.aspect = container3D.clientWidth / container3D.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container3D.clientWidth, container3D.clientHeight);
  });
}

// Initial Boot
renderMenuCards('all');
updateBagUI();
updateBurgerTelemetry();

// =========================================================================
// 7. REMODELED UI BINDING: STICKY DOCK, 1-TAP UPSELLS & EXPRESS PAY
// =========================================================================

// Sticky bar trigger
const btnStickyCheckout = document.getElementById('btnStickyCheckout');
if (btnStickyCheckout) {
  btnStickyCheckout.addEventListener('click', () => {
    sfx.playPop(850);
    btnOpenDrawer.click();
  });
}

// 1-Tap Quick Upsells inside Drawer
document.addEventListener('click', (e) => {
  const upsellBtn = e.target.closest('.btn-quick-upsell');
  if (upsellBtn) {
    const itemId = upsellBtn.getAttribute('data-id');
    const targetItem = MENU_ITEMS.find(m => m.id === itemId);
    if (targetItem) {
      sfx.playCrunch();
      addToCart(targetItem);
      upsellBtn.textContent = '✓ ADDED';
      upsellBtn.style.background = '#a3e635';
      upsellBtn.style.color = '#000';
      upsellBtn.style.borderColor = '#000';
      setTimeout(() => {
        upsellBtn.textContent = '+ 1-TAP';
        upsellBtn.style.background = '';
        upsellBtn.style.color = '';
        upsellBtn.style.borderColor = '';
      }, 1000);
    }
  }
});

// Express 1-Tap Checkout (Apple Pay / Google Pay)
function executeExpressPay(provider) {
  sfx.playCrunch();
  closeDrawer();
  const modalTicketNum = document.getElementById('modalTicketNum');
  const ticketModalBackdrop = document.getElementById('ticketModalBackdrop');
  if (modalTicketNum && ticketModalBackdrop) {
    const randNum = Math.floor(Math.random() * 800) + 100;
    modalTicketNum.textContent = `ORDER #${randNum} (${provider})`;
    ticketModalBackdrop.classList.add('active');
  }
  cart = [];
  updateBagUI();
}

const btnExpressApple = document.getElementById('btnExpressApple');
if (btnExpressApple) {
  btnExpressApple.addEventListener('click', () => executeExpressPay('Pay Instant'));
}

const btnExpressGoogle = document.getElementById('btnExpressGoogle');
if (btnExpressGoogle) {
  btnExpressGoogle.addEventListener('click', () => executeExpressPay('G-Pay Quick'));
}
