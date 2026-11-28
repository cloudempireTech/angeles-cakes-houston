document.addEventListener('DOMContentLoaded', () => {
  const glideEls = document.querySelectorAll('.glide-in');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('in-view'); obs.unobserve(entry.target); } });
    }, { threshold: 0.12 });
    glideEls.forEach((el) => obs.observe(el));
  } else { glideEls.forEach((el) => el.classList.add('in-view')); }

  document.querySelectorAll('.stat-counter').forEach((el) => {
    const target = parseFloat(el.dataset.target || '0');
    const suffix = el.dataset.suffix || '';
    if (!target) return;
    let cur = 0; const inc = target / 24;
    const t = setInterval(() => {
      cur += inc;
      if (cur >= target) { el.textContent = Math.round(target) + suffix; clearInterval(t); }
      else { el.textContent = Math.floor(cur) + suffix; }
    }, 34);
  });

  const tw = document.querySelector('.dynamic-typewriter');
  if (tw) {
    const words = (tw.dataset.words || 'Tres Leches,Quesillo Flan,Custom Cakes').split(',');
    let wi = 0, ci = words[0].length, del = false;
    setInterval(() => {
      const w = words[wi];
      if (!del) { if (ci < w.length) { ci++; tw.textContent = w.slice(0, ci); } else del = true; }
      else { if (ci > 0) { ci--; tw.textContent = w.slice(0, ci); } else { del = false; wi = (wi + 1) % words.length; } }
    }, 130);
  }

  const hb = document.getElementById('hamburgerBtn');
  const dr = document.getElementById('mobileDrawer');
  if (hb && dr) {
    hb.addEventListener('click', () => {
      const open = dr.classList.toggle('open');
      hb.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
  }

  const video = document.getElementById('heroVideo');
  const vBtn = document.getElementById('videoToggle');
  if (video && vBtn) {
    vBtn.addEventListener('click', () => {
      if (video.paused) { video.play(); vBtn.textContent = '❚❚'; }
      else { video.pause(); vBtn.textContent = '▶'; }
    });
  }

  const filterBtns = document.querySelectorAll('.filter-pill');
  const galleryItems = document.querySelectorAll('.gallery-item');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      galleryItems.forEach((item) => { item.style.display = (cat === 'all' || item.dataset.category === cat) ? 'block' : 'none'; });
    });
  });

  const modal = document.getElementById('lightboxModal');
  const mImg = document.getElementById('lightboxImg');
  const mCap = document.getElementById('lightboxCap');
  if (modal && mImg && mCap) {
    galleryItems.forEach((item) => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img'); const cap = item.querySelector('.gallery-caption');
        if (!img) return; mImg.src = img.src; mCap.textContent = cap ? cap.textContent : img.alt; modal.classList.add('open');
      });
    });
    document.getElementById('lightboxClose')?.addEventListener('click', () => modal.classList.remove('open'));
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });
  }

  const form = document.getElementById('dessertOrderForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('ordName')?.value || '').trim();
      const item = document.getElementById('ordDessert')?.value || 'Tres Leches Cake';
      const portions = document.getElementById('ordPortions')?.value || '12-16 Servings (9-inch)';
      const date = (document.getElementById('ordPickup')?.value || '').trim();
      const area = (document.getElementById('ordArea')?.value || '').trim();
      const notes = (document.getElementById('ordNotes')?.value || '').trim();

      const msg = [
        'Hi Angeles Cakes TX! I would like to place a made-to-order enquiry:',
        name ? `• Name: ${name}` : null,
        `• Dessert Selection: ${item}`,
        `• Size & Portions: ${portions}`,
        date ? `• Pickup Date: ${date}` : null,
        area ? `• Houston Pickup / Neighborhood: ${area}` : null,
        notes ? `• Flavor / Decoration Notes: ${notes}` : null
      ].filter(Boolean).join('\n');

      window.open(`https://wa.me/12817037727?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    });
  }
});
