/* ==========================================================================
   BEM CHALLENGE — UI Utilities (Toasts, Sound FX, Confetti, Modals, Helpers)
   ========================================================================== */

(function () {
  let audioCtx = null;

  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function tone(freq, dur, type = 'sine', vol = 0.08, delay = 0) {
    if (!window.BEMStore.getSettings().sound) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0.001, t0);
    gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  const sfx = {
    correct() { tone(523.25, 0.14, 'triangle', 0.09); tone(659.25, 0.18, 'triangle', 0.09, 0.09); },
    wrong() { tone(240, 0.18, 'sawtooth', 0.055); tone(185, 0.22, 'sawtooth', 0.05, 0.11); },
    flip() { tone(440, 0.06, 'sine', 0.045); },
    win() {
      tone(523.25, 0.14, 'triangle', 0.09, 0);
      tone(659.25, 0.14, 'triangle', 0.09, 0.1);
      tone(783.99, 0.16, 'triangle', 0.09, 0.2);
      tone(1046.5, 0.32, 'triangle', 0.11, 0.31);
    }
  };

  function toast(message, type = 'info', icon = '') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    const defaultIcon = type === 'success' ? '✅' : type === 'error' ? '⚠️' : '✨';
    el.innerHTML = `<span>${icon || defaultIcon}</span><span>${message}</span>`;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(10px)';
      el.style.transition = 'all 220ms ease';
      setTimeout(() => el.remove(), 240);
    }, 3200);
  }

  /* Celebratory Confetti Burst */
  let confettiAnim = null;
  function launchConfetti(durationMs = 2400) {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#7c5cfc', '#22d3ee', '#fbbf24', '#10b981', '#f43f5e', '#ffffff'];
    const particles = Array.from({ length: 110 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 140,
      w: 6 + Math.random() * 7,
      h: 4 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 4.2,
      vy: 3 + Math.random() * 4.8,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.18
    }));
    const start = performance.now();
    if (confettiAnim) cancelAnimationFrame(confettiAnim);

    function frame(now) {
      const elapsed = now - start;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const alpha = elapsed > durationMs - 600 ? Math.max(0, (durationMs - elapsed) / 600) : 1;
      ctx.globalAlpha = alpha;
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        p.vy += 0.045;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      if (elapsed < durationMs) {
        confettiAnim = requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        confettiAnim = null;
      }
    }
    confettiAnim = requestAnimationFrame(frame);
  }

  /* Modal */
  function openModal(title, bodyHtml, onMount) {
    closeModal();
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.id = 'active-modal';
    overlay.innerHTML = `
      <div class="modal-box" role="dialog" aria-modal="true" aria-label="${escapeHtml(title)}">
        <div class="modal-header">
          <h3>${escapeHtml(title)}</h3>
          <button class="icon-btn" id="modal-close-btn" aria-label="إغلاق">✕</button>
        </div>
        <div class="modal-body">${bodyHtml}</div>
      </div>
    `;
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });
    document.body.appendChild(overlay);
    document.getElementById('modal-close-btn').addEventListener('click', closeModal);
    if (typeof onMount === 'function') onMount(overlay);
  }

  function closeModal() {
    const existing = document.getElementById('active-modal');
    if (existing) existing.remove();
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function diffLabel(diff) {
    if (diff === 'easy') return { text: 'سهل', cls: 'pill-emerald' };
    if (diff === 'hard') return { text: 'صعب', cls: 'pill-rose' };
    return { text: 'متوسط', cls: 'pill-amber' };
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function stripTags(html) {
    const tmp = document.createElement('div');
    tmp.innerHTML = html || '';
    return tmp.textContent || tmp.innerText || '';
  }

  function showBadgeToasts(badges) {
    badges.forEach((b, i) => {
      setTimeout(() => {
        toast(`شارة جديدة: ${b.title}!`, 'success', b.icon);
      }, 400 + i * 700);
    });
  }

  window.BEMUI = {
    sfx,
    toast,
    launchConfetti,
    openModal,
    closeModal,
    escapeHtml,
    shuffle,
    diffLabel,
    formatTime,
    stripTags,
    showBadgeToasts
  };
})();
