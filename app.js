<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>Annonces – ImmoCI</title>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet"/>
<link rel="stylesheet" href="style.css"/>
</head>
<body>

<nav class="navbar" id="navbar">
  <a href="index.html" class="logo">Immo<span>CI</span></a>
  <div class="nav-links">
    <a href="index.html" class="nav-link">Accueil</a>
    <a href="annonces.html" class="nav-link active">Annonces</a>
    <a href="#" class="nav-link">Connexion</a>
    <a href="publier.html" class="btn-primary">+ Publier</a>
  </div>
  <button class="hamburger" id="hamburger">&#9776;</button>
</nav>
<div class="mobile-menu" id="mobile-menu">
  <a href="index.html">Accueil</a>
  <a href="annonces.html">Annonces</a>
  <a href="#">Connexion</a>
  <a href="publier.html">+ Publier</a>
</div>

<!-- PAGE HEADER -->
<div class="page-header">
  <div class="container">
    <h1>Toutes les annonces</h1>
    <p>Trouvez votre logement idéal en Côte d'Ivoire</p>
  </div>
</div>

<!-- FILTRES + ANNONCES -->
<div class="annonces-layout container">

  <!-- SIDEBAR FILTRES -->
  <aside class="filters-sidebar">
    <div class="filter-block">
      <label class="filter-label">Recherche</label>
      <input type="text" id="f-search" placeholder="Titre, quartier..." class="filter-input" oninput="applyFilters()"/>
    </div>
    <div class="filter-block">
      <label class="filter-label">Ville</label>
      <select id="f-ville" class="filter-input" onchange="updateQuartiers(); applyFilters()">
        <option value="">Toutes les villes</option>
      </select>
    </div>
    <div class="filter-block">
      <label class="filter-label">Quartier</label>
      <select id="f-quartier" class="filter-input" onchange="applyFilters()">
        <option value="">Tous les quartiers</option>
      </select>
    </div>
    <div class="filter-block">
      <label class="filter-label">Type de bien</label>
      <select id="f-type" class="filter-input" onchange="applyFilters()">
        <option value="">Tous les types</option>
        <option>Villa</option>
        <option>Appartement</option>
        <option>Studio</option>
        <option>Duplex</option>
      </select>
    </div>
    <div class="filter-block">
      <label class="filter-label">Prix max (FCFA/mois)</label>
      <input type="range" id="f-prix" min="50000" max="1000000" step="10000" value="1000000" class="filter-range" oninput="updatePrix(); applyFilters()"/>
      <div class="prix-display" id="prix-display">Jusqu'à 1 000 000 FCFA</div>
    </div>
    <div class="filter-block">
      <label class="filter-label">Trier par</label>
      <select id="f-sort" class="filter-input" onchange="applyFilters()">
        <option value="recent">Plus récent</option>
        <option value="prix-asc">Prix croissant</option>
        <option value="prix-desc">Prix décroissant</option>
      </select>
    </div>
    <button class="btn-reset" onclick="resetFilters()">Réinitialiser les filtres</button>
  </aside>

  <!-- LISTE ANNONCES -->
  <main class="annonces-main">
    <div class="annonces-topbar">
      <span id="result-count">0 annonces trouvées</span>
    </div>
    <div class="listings-grid" id="annonces-grid"></div>
    <div id="no-result" style="display:none" class="no-result">
      <div style="font-size:48px">🔍</div>
      <p>Aucune annonce ne correspond à vos critères.</p>
      <button class="btn-reset" onclick="resetFilters()">Réinitialiser les filtres</button>
    </div>
  </main>
</div>

<footer class="footer">
  <div class="footer-bottom">© 2025 ImmoCI – <a href="index.html">Retour à l'accueil</a></div>
</footer>

<script src="data.js"></script>
<script src="app.js"></script>
<script>
// Remplir filtre villes
const fv = document.getElementById('f-ville');
CITIES.forEach(c=>{ const o=document.createElement('option'); o.value=c.name; o.textContent=c.name; fv.appendChild(o); });

function updateQuartiers(){
  const ville = document.getElementById('f-ville').value;
  const fq = document.getElementById('f-quartier');
  fq.innerHTML='<option value="">Tous les quartiers</option>';
  if(ville){ const c=CITIES.find(x=>x.name===ville); if(c) c.quartiers.forEach(q=>{ const o=document.createElement('option'); o.value=q; o.textContent=q; fq.appendChild(o); }); }
}

function updatePrix(){
  const v = parseInt(document.getElementById('f-prix').value);
  document.getElementById('prix-display').textContent = 'Jusqu\'à ' + v.toLocaleString('fr-FR') + ' FCFA';
}

function applyFilters(){
  const q = document.getElementById('f-search').value.toLowerCase();
  const ville = document.getElementById('f-ville').value;
  const quartier = document.getElementById('f-quartier').value;
  const type = document.getElementById('f-type').value;
  const prixMax = parseInt(document.getElementById('f-prix').value);
  const sort = document.getElementById('f-sort').value;

  let data = LISTINGS.filter(l=>{
    const prixNum = parseInt(l.price.replace(/\s/g,''));
    return (!q || l.title.toLowerCase().includes(q) || l.quartier.toLowerCase().includes(q))
      && (!ville || l.city===ville)
      && (!quartier || l.quartier===quartier)
      && (!type || l.type===type)
      && prixNum <= prixMax;
  });

  if(sort==='prix-asc') data.sort((a,b)=>parseInt(a.price.replace(/\s/g,''))-parseInt(b.price.replace(/\s/g,'')));
  else if(sort==='prix-desc') data.sort((a,b)=>parseInt(b.price.replace(/\s/g,''))-parseInt(a.price.replace(/\s/g,'')));

  const grid = document.getElementById('annonces-grid');
  const noRes = document.getElementById('no-result');
  document.getElementById('result-count').textContent = data.length + ' annonce' + (data.length>1?'s':'') + ' trouvée' + (data.length>1?'s':'');

  if(data.length===0){ grid.innerHTML=''; noRes.style.display='block'; }
  else { noRes.style.display='none'; grid.innerHTML = data.map(l=>listingCard(l)).join(''); }
}

function resetFilters(){
  document.getElementById('f-search').value='';
  document.getElementById('f-ville').value='';
  document.getElementById('f-quartier').innerHTML='<option value="">Tous les quartiers</option>';
  document.getElementById('f-type').value='';
  document.getElementById('f-prix').value=1000000;
  document.getElementById('f-sort').value='recent';
  updatePrix(); applyFilters();
}

// Lire les paramètres URL
const params = new URLSearchParams(window.location.search);
if(params.get('ville')){ document.getElementById('f-ville').value=params.get('ville'); updateQuartiers(); }
if(params.get('q')) document.getElementById('f-search').value=params.get('q');
applyFilters();
</script>
</body>
</html>
