// ============================================================
// APP.JS – Fonctions communes ImmoCI
// ============================================================

// Générer une carte annonce HTML
function listingCard(l) {
  const waLink = l.whatsapp
    ? `<a href="https://wa.me/${l.whatsapp.replace(/\s|\+/g,'')}" target="_blank" class="btn-wa">WhatsApp</a>`
    : '';
  const tags = (l.tags||[]).slice(0,3).map(t=>`<span class="tag">${t}</span>`).join('');
  return `
    <div class="listing-card">
      <div class="listing-thumb">${l.photo||'🏠'}</div>
      <div class="listing-body">
        <div class="listing-type-badge">${l.type}</div>
        <div class="listing-price">${l.price} FCFA<span>/mois</span></div>
        <div class="listing-title">${l.title}</div>
        <div class="listing-loc">📍 ${l.quartier}, ${l.city}</div>
        <div class="listing-tags">${tags}</div>
        <div class="listing-actions">
          <a href="tel:${l.contact}" class="btn-call">📞 Appeler</a>
          ${waLink}
        </div>
      </div>
    </div>`;
}

// Navbar scroll effect
window.addEventListener('scroll', ()=>{
  const nb = document.getElementById('navbar');
  if(nb) nb.classList.toggle('scrolled', window.scrollY > 50);
});

// Hamburger mobile
const ham = document.getElementById('hamburger');
const mm = document.getElementById('mobile-menu');
if(ham && mm){
  ham.addEventListener('click', ()=>mm.classList.toggle('open'));
}
