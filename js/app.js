// ============================================================
// app.js — Lógica principal de Trabajitos MVP
// ============================================================

const App = {
  currentPage: 'home',
  currentCategory: null,
  currentWorker: null,
  selectedPayment: null,
  wizardStep: 0,
  ratingSelected: 0,
  deferredInstallPrompt: null,

  // ── NAVIGATE ──────────────────────────────────────────────
  navigate(page, data = {}) {
    // Close chat if open
    this._closeChat();

    // Hide all pages
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

    // Update bottom nav highlight
    document.querySelectorAll('.bnav-item').forEach(b => b.classList.remove('active'));
    const navMap = { home: 'bnav-home', categories: 'bnav-categories', report: 'bnav-report' };
    if (navMap[page]) document.getElementById(navMap[page])?.classList.add('active');

    // Show requested page
    const el = document.getElementById('page-' + page);
    if (!el) return;
    this.currentPage = page;
    el.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Page-specific render
    if (page === 'categories') this.renderCategories();
    if (page === 'workers' && data.categoryId) this.renderWorkers(data.categoryId);
    if (page === 'profile' && data.workerId) this.renderProfile(data.workerId);
  },

  // ── RENDER CATEGORIES ──────────────────────────────────────
  renderCategories() {
    const grid = document.getElementById('categories-grid');
    if (!grid) return;
    grid.innerHTML = CATEGORIES.map(cat => this._catCardHTML(cat)).join('');
  },

  renderHomeCategories() {
    const grid = document.getElementById('home-categories-grid');
    if (!grid) return;
    grid.innerHTML = CATEGORIES.map(cat => this._catCardHTML(cat)).join('');
  },

  _catCardHTML(cat) {
    return `
      <div class="category-card" onclick="App.navigate('workers',{categoryId:'${cat.id}'})">
        <div class="category-icon-wrap" style="background:${cat.bgColor}"><span>${cat.emoji}</span></div>
        <h3>${cat.name}</h3>
        <p>${cat.description}</p>
        <div class="category-meta">
          <span class="category-count">${cat.workerCount} trabajadores</span>
          <div class="category-arrow">→</div>
        </div>
      </div>`;
  },

  // ── RENDER WORKERS ─────────────────────────────────────────
  renderWorkers(categoryId) {
    this.currentCategory = categoryId;
    const cat = getCategoryById(categoryId);
    const workers = getWorkersByCategory(categoryId);

    const header = document.getElementById('workers-header');
    if (header) {
      header.innerHTML = `
        <div class="breadcrumb">
          <a onclick="App.navigate('home')">Inicio</a> ›
          <a onclick="App.navigate('categories')">Categorías</a> ›
          <span>${cat?.name || ''}</span>
        </div>
        <div class="section-header" style="text-align:left;margin-bottom:28px">
          <div class="section-tag">${cat?.name || ''}</div>
          <h2>${workers.length} profesionales disponibles</h2>
          <p>Trabajadores verificados, listos para atenderte en Managua, Masaya y Carazo.</p>
        </div>`;
    }

    const grid = document.getElementById('workers-grid');
    if (grid) grid.innerHTML = workers.map(w => this._workerCardHTML(w)).join('');
  },

  _workerCardHTML(w) {
    return `
      <div class="worker-card" onclick="App.navigate('profile',{workerId:'${w.id}'})">
        <div class="worker-card-img">
          <img src="${w.image}" alt="${w.name}"
               onerror="this.src='https://ui-avatars.com/api/?name=${encodeURIComponent(w.name)}&background=FF6600&color=fff&size=200'" loading="lazy">
          ${w.verified ? '<div class="badge-verified">✓ Verificado</div>' : ''}
        </div>
        <div class="worker-card-body">
          <h3>${w.name}</h3>
          <div class="worker-specialty">${w.specialty}</div>
          <div class="worker-rating">
            <span class="stars">${this._stars(w.rating)}</span>
            <span class="score">${w.rating}</span>
            <span class="count">(${w.jobsCompleted} trabajos)</span>
          </div>
          <div class="worker-meta">
            <div class="worker-meta-item">
              <span class="label">Experiencia</span>
              <span class="value">${w.experience} años</span>
            </div>
            <div class="worker-meta-item">
              <span class="label">Ciudad</span>
              <span class="value">${w.location}</span>
            </div>
          </div>
          <div class="worker-actions" onclick="event.stopPropagation()">
            <button class="btn btn-secondary btn-sm" onclick="App.navigate('profile',{workerId:'${w.id}'})">Ver perfil</button>
            <button class="btn btn-primary btn-sm" onclick="App.openChat('${w.id}')">Contactar</button>
          </div>
        </div>
      </div>`;
  },

  // ── RENDER PROFILE ─────────────────────────────────────────
  renderProfile(workerId) {
    this.currentWorker = workerId;
    const w = getWorkerById(workerId);
    if (!w) return;
    const cat = getCategoryById(w.categoryId);

    const container = document.getElementById('profile-container');
    if (!container) return;

    container.innerHTML = `
      <div class="breadcrumb">
        <a onclick="App.navigate('home')">Inicio</a> ›
        <a onclick="App.navigate('categories')">Categorías</a> ›
        <a onclick="App.navigate('workers',{categoryId:'${w.categoryId}'})">${cat?.name || ''}</a> ›
        <span>${w.name}</span>
      </div>

      <div class="profile-hero">
        <img src="${w.image}" alt="${w.name}" class="profile-avatar"
             onerror="this.src='https://ui-avatars.com/api/?name=${encodeURIComponent(w.name)}&background=FF6600&color=fff&size=200'">
        <div class="profile-info">
          <h1>${w.name}</h1>
          <div class="specialty">${w.specialty}</div>
          ${w.verified ? '<div class="verified-badge">✓ Identidad Verificada</div>' : ''}
          <div class="rating-row" style="margin-bottom:14px">
            <span class="stars">${this._stars(w.rating)}</span>
            <strong style="margin-left:6px">${w.rating}</strong>
            <span style="color:var(--gray-text);font-size:13px;margin-left:4px">(${w.jobsCompleted} trabajos)</span>
          </div>
          <p class="bio">${w.bio}</p>
        </div>
        <div class="profile-stats">
          <div class="profile-stat"><div class="val">${w.rating}</div><div class="lbl">Calificación</div></div>
          <div class="profile-stat"><div class="val">${w.experience}</div><div class="lbl">Años exp.</div></div>
          <div class="profile-stat"><div class="val">${w.jobsCompleted}</div><div class="lbl">Trabajos</div></div>
        </div>
      </div>

      <div class="profile-actions-grid">
        <button class="btn btn-whatsapp btn-full" onclick="App.openWhatsApp('${w.whatsapp}','${w.name}')">💬 WhatsApp</button>
        <button class="btn btn-chat btn-full" onclick="App.openChat('${w.id}')">💬 Chat interno</button>
        <button class="btn btn-primary btn-full" onclick="App.openHireWizard('${w.id}')">✅ Contratar</button>
      </div>

      <div class="reviews-section">
        <h2>Reseñas de clientes (${w.reviews.length})</h2>
        ${w.reviews.map(r => `
          <div class="review-card">
            <div class="review-header">
              <span class="review-author">${r.author}</span>
              <span class="review-date">${r.date}</span>
            </div>
            <div class="review-stars">${this._stars(r.rating)}</div>
            <p class="review-text">${r.comment}</p>
          </div>`).join('')}
      </div>`;
  },

  // ── CHAT ───────────────────────────────────────────────────
  openChat(workerId) {
    this.currentWorker = workerId;
    const w = getWorkerById(workerId);
    if (!w) return;

    // Populate header
    const img = document.getElementById('chat-worker-img');
    img.src = w.image;
    img.onerror = () => { img.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(w.name)}&background=FF6600&color=fff&size=80`; };
    document.getElementById('chat-worker-name').textContent = w.name;

    // Set WA button
    const waBtn = document.getElementById('chat-wa-btn');
    if (waBtn) waBtn.onclick = () => App.openWhatsApp(w.whatsapp, w.name);

    // Seed conversation
    const msgs = document.getElementById('chat-messages');
    msgs.innerHTML = '';
    const seed = [
      { text: `¡Hola ${w.name}! Vi tu perfil en Trabajitos y me interesa tu servicio de ${w.specialty.toLowerCase()}.`, sent: true, time: '9:14 AM' },
      { text: `¡Hola! Buenas, con mucho gusto te ayudo. ¿Cuéntame qué necesitas exactamente?`, sent: false, time: '9:15 AM' },
      { text: `Necesito que revises el trabajo lo antes posible. ¿Tienes disponibilidad esta semana?`, sent: true, time: '9:16 AM' },
      { text: `Sí, tengo espacio el miércoles en la mañana o el viernes por la tarde. ¿Cuál te viene mejor?`, sent: false, time: '9:17 AM' },
      { text: `El miércoles perfecto. ¿A qué hora puedes llegar?`, sent: true, time: '9:18 AM' },
      { text: `Puedo llegar a las 8:30 AM. Por favor compárteme la dirección 🙂`, sent: false, time: '9:19 AM' },
    ];
    seed.forEach(m => this._addMessage(m.text, m.sent, m.time));

    // Show overlay
    document.getElementById('chat-overlay').classList.add('open');
    document.body.style.overflow = 'hidden';
  },

  _addMessage(text, sent = true, time = null) {
    const msgs = document.getElementById('chat-messages');
    const now = time || new Date().toLocaleTimeString('es-NI', { hour: '2-digit', minute: '2-digit' });
    const div = document.createElement('div');
    div.className = `message ${sent ? 'sent' : 'received'}`;
    div.innerHTML = `${text}<div class="message-time">${now}</div>`;
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
  },

  sendChatMessage() {
    const input = document.getElementById('chat-input');
    const text = (input.value || '').trim();
    if (!text) return;
    this._addMessage(text, true);
    input.value = '';

    const replies = [
      '¡Entendido! Ahí quedamos.', 'Perfecto, confirmado 👍', '¿Alguna otra consulta?',
      'Listo, estaré puntual.', 'De acuerdo, sin problema.', 'Anotado, muchas gracias.',
    ];
    setTimeout(() => {
      this._addMessage(replies[Math.floor(Math.random() * replies.length)], false);
    }, 900 + Math.random() * 800);
  },

  closeChat() {
    this._closeChat();
    // Return to profile if we have a current worker
    if (this.currentWorker && this.currentPage === 'profile') return;
    if (this.currentWorker) {
      this.navigate('profile', { workerId: this.currentWorker });
    }
  },

  _closeChat() {
    document.getElementById('chat-overlay')?.classList.remove('open');
    document.body.style.overflow = '';
  },

  chatOpenWA() {
    const w = getWorkerById(this.currentWorker);
    if (w) this.openWhatsApp(w.whatsapp, w.name);
  },

  // ── WHATSAPP ───────────────────────────────────────────────
  openWhatsApp(phone, name) {
    const msg = encodeURIComponent(`Hola ${name}, te contacto desde Trabajitos. ¿Estás disponible?`);
    window.open(`https://wa.me/${phone}?text=${msg}`, '_blank');
  },

  // ── HIRE WIZARD ────────────────────────────────────────────
  openHireWizard(workerId) {
    this.currentWorker = workerId;
    this.wizardStep = 0;
    this.selectedPayment = null;
    this._updateWizard();
    document.getElementById('modal-hire').classList.add('open');
  },

  _updateWizard() {
    const w = getWorkerById(this.currentWorker);
    // Update step dots
    for (let i = 0; i < 4; i++) {
      const dot = document.getElementById('wdot-' + i);
      if (!dot) continue;
      dot.classList.remove('active', 'done');
      if (i < this.wizardStep) dot.classList.add('done');
      if (i === this.wizardStep) dot.classList.add('active');
    }

    const content = document.getElementById('wizard-content');
    const nextBtn = document.getElementById('wizard-next');

    if (this.wizardStep === 0) {
      content.innerHTML = `
        <h3>Confirmar servicio</h3>
        <div style="background:var(--gray-light);border-radius:14px;padding:16px;margin-bottom:14px;display:flex;align-items:center;gap:14px">
          <img src="${w?.image}" style="width:52px;height:52px;border-radius:50%;object-fit:cover"
               onerror="this.src='https://ui-avatars.com/api/?name=${encodeURIComponent(w?.name||'')}&background=FF6600&color=fff&size=80'">
          <div>
            <div style="font-weight:700;font-size:16px">${w?.name}</div>
            <div style="color:var(--orange);font-size:13px">${w?.specialty}</div>
          </div>
          <div class="badge-verified" style="margin-left:auto">✓ Verificado</div>
        </div>
        <p style="font-size:14px;color:var(--gray-text);line-height:1.7">
          Estás a punto de iniciar el proceso de contratación. El trabajador recibirá una notificación y confirmará su disponibilidad.
        </p>`;
      nextBtn.textContent = 'Continuar →';
      nextBtn.style.display = 'block';

    } else if (this.wizardStep === 1) {
      content.innerHTML = `
        <h3>Método de pago</h3>
        <div class="payment-options">
          <div class="payment-option ${this.selectedPayment === 'cash' ? 'selected' : ''}" onclick="App.selectPayment('cash')">
            <div class="icon">💵</div><p>Efectivo</p>
          </div>
          <div class="payment-option ${this.selectedPayment === 'card' ? 'selected' : ''}" onclick="App.selectPayment('card')">
            <div class="icon">💳</div><p>Tarjeta</p>
          </div>
        </div>`;
      nextBtn.textContent = 'Confirmar →';
      nextBtn.style.display = this.selectedPayment ? 'block' : 'none';

    } else if (this.wizardStep === 2) {
      content.innerHTML = `
        <div class="status-waiting">
          <div class="spinner"></div>
          <h3>Esperando confirmación</h3>
          <p>Estamos notificando a ${w?.name}…<br>Por favor espera un momento.</p>
        </div>`;
      nextBtn.style.display = 'none';
      setTimeout(() => { this.wizardStep = 3; this._updateWizard(); }, 2500);

    } else if (this.wizardStep === 3) {
      content.innerHTML = `
        <div class="status-confirmed">
          <div class="check-icon">✅</div>
          <h3>¡Servicio Confirmado!</h3>
          <p>${w?.name} ha aceptado tu solicitud.<br>Se comunicará contigo pronto para coordinar los detalles.</p>
        </div>`;
      nextBtn.textContent = 'Calificar servicio ⭐';
      nextBtn.style.display = 'block';
    }
  },

  selectPayment(method) {
    this.selectedPayment = method;
    this._updateWizard();
    document.getElementById('wizard-next').style.display = 'block';
  },

  wizardNext() {
    if (this.wizardStep === 3) {
      this.closeModal('modal-hire');
      setTimeout(() => this.openRating(), 350);
      return;
    }
    if (this.wizardStep === 1 && !this.selectedPayment) return;
    this.wizardStep++;
    this._updateWizard();
  },

  // ── RATING ─────────────────────────────────────────────────
  openRating() {
    this.ratingSelected = 0;
    this.updateRatingStars(0);
    const t = document.getElementById('review-input');
    if (t) t.value = '';
    document.getElementById('modal-rating').classList.add('open');
  },

  updateRatingStars(n) {
    this.ratingSelected = n;
    document.querySelectorAll('.star-btn').forEach((btn, i) => {
      btn.classList.toggle('active', i < n);
    });
  },

  submitRating() {
    if (this.ratingSelected === 0) { this.showToast('Selecciona una calificación ⭐', 'orange'); return; }
    this.closeModal('modal-rating');
    this.showToast('¡Calificación enviada! Gracias 🙏', 'success');
  },

  // ── MODALS ─────────────────────────────────────────────────
  closeModal(id) {
    document.getElementById(id)?.classList.remove('open');
  },

  // ── REPORT ─────────────────────────────────────────────────
  submitReport(e) {
    e.preventDefault();
    document.getElementById('report-form').style.display = 'none';
    const s = document.getElementById('report-success');
    if (s) s.style.display = 'block';
    setTimeout(() => this.navigate('home'), 3500);
  },

  // ── INSTALL PWA ────────────────────────────────────────────
  installPWA() {
    if (this.deferredInstallPrompt) {
      this.deferredInstallPrompt.prompt();
      this.deferredInstallPrompt.userChoice.then(c => {
        if (c.outcome === 'accepted') {
          this.showToast('¡Trabajitos instalada! 🎉', 'success');
          document.getElementById('install-btn')?.classList.remove('visible');
        }
        this.deferredInstallPrompt = null;
      });
    } else {
      this.showToast('Abre el menú del navegador y elige "Agregar a pantalla de inicio"', 'orange');
    }
  },

  // ── TOAST ──────────────────────────────────────────────────
  showToast(msg, type = '') {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.className = 'toast ' + type;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3200);
  },

  // ── HELPERS ────────────────────────────────────────────────
  _stars(rating) {
    const full = Math.floor(rating);
    const half = (rating % 1) >= 0.5;
    let s = '⭐'.repeat(full);
    if (half) s += '✨';
    return s;
  },

  // ── INIT ───────────────────────────────────────────────────
  init() {
    // PWA install prompt capture
    window.addEventListener('beforeinstallprompt', e => {
      e.preventDefault();
      this.deferredInstallPrompt = e;
      document.getElementById('install-btn')?.classList.add('visible');
    });

    // Offline / online detection
    const banner = document.getElementById('offline-banner');
    window.addEventListener('offline', () => { if(banner) banner.style.display='block'; });
    window.addEventListener('online',  () => { if(banner) banner.style.display='none';  });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
      document.getElementById('navbar')?.classList.toggle('scrolled', window.scrollY > 20);
    });

    // Chat enter key
    document.getElementById('chat-input')?.addEventListener('keydown', e => {
      if (e.key === 'Enter') this.sendChatMessage();
    });

    // Render home categories
    this.renderHomeCategories();

    // Activate home page
    document.getElementById('page-home')?.classList.add('active');
    document.getElementById('bnav-home')?.classList.add('active');
  }
};

// ── Mobile menu helpers ─────────────────────────────────────
function toggleMenu() {
  document.getElementById('hamburger')?.classList.toggle('open');
  document.getElementById('mobile-menu')?.classList.toggle('open');
}
function closeMenu() {
  document.getElementById('hamburger')?.classList.remove('open');
  document.getElementById('mobile-menu')?.classList.remove('open');
}

// ── Boot ────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => App.init());
