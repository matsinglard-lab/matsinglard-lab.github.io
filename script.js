/* Plans, images, liens et coordonnées : lus dans contenu.js */
{
  const el = (tag, props = {}, ...enfants) => {
    const n = Object.assign(document.createElement(tag), props);
    n.append(...enfants);
    return n;
  };
  const lien = (url, texte) => el('a', { href: url, textContent: texte });

  // Domaines : étiquettes sous le titre, dans la liste et sur la fiche
  const liste = document.querySelector('.liste');
  const cartes = [...(liste?.children || [])];
  const ligne = id => cartes.find(li => li.querySelector(`a[href="#${id}"]`));
  const etiquettes = (d, statut) => el('p', { className: 'domaines' },
    ...(statut ? [el('span', { className: 'statut', textContent: statut })] : []),
    ...d.map(n => el('span', { textContent: n })));
  for (const [id, p] of Object.entries(CONTENU.projets)) {
    const d = p.domaines || [];
    if (!d.length && !p.statut) continue;
    const li = ligne(id);
    if (li) {
      li.dataset.domaines = d.join('|');
      li.querySelector('h3').after(etiquettes(d, p.statut));
    }
    document.querySelector(`#${id} .tete h3`)?.after(etiquettes(d, p.statut));
  }

  // Filtres au-dessus de la liste, dans l'ordre de CONTENU.domaines.
  // Un filtre masque aussi les fiches des autres projets, et se partage
  // par l'adresse : …/?domaine=conception ouvre la page déjà filtrée.
  if (liste && CONTENU.domaines?.length) {
    const dans = (li, nom) => (li.dataset.domaines || '').split('|').includes(nom);
    const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
      .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const fiche = li => document.getElementById(li.querySelector('a.btn')?.getAttribute('href')?.slice(1));
    const boutons = [];
    const choisir = (nom, adresse = true) => {
      for (const b of boutons) b.setAttribute('aria-pressed', b.dataset.nom === nom);
      for (const li of cartes) {
        li.hidden = nom !== '' && !dans(li, nom);
        const f = fiche(li);
        if (f) f.hidden = li.hidden;
      }
      if (!adresse) return;
      const u = new URL(location.href);
      if (nom) u.searchParams.set('domaine', slug(nom)); else u.searchParams.delete('domaine');
      try { history.replaceState(null, '', u); } catch { /* fichier ouvert en local */ }
    };
    // Un lien vers une fiche masquée (frise, compétences) réaffiche tout
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]');
      const cible = a && document.getElementById(a.getAttribute('href').slice(1));
      if (cible?.hidden) choisir('');
    });
    const bouton = (nom, texte, n) => {
      const b = el('button', { type: 'button' }, texte, el('span', { textContent: n }));
      b.dataset.nom = nom;
      b.addEventListener('click', () => choisir(nom));
      boutons.push(b);
      return b;
    };
    const barre = el('div', { className: 'filtres' },
      el('span', { className: 'filtres-titre', textContent: 'Filtrer les projets :' }),
      bouton('', 'Tous', cartes.length),
      ...CONTENU.domaines.map(nom => bouton(nom, nom, cartes.filter(li => dans(li, nom)).length)));
    barre.setAttribute('role', 'group');
    barre.setAttribute('aria-label', 'Filtrer les projets');
    liste.before(barre);
    const demande = new URLSearchParams(location.search).get('domaine');
    choisir(CONTENU.domaines.find(nom => slug(nom) === demande) || '', false);
    if (location.hash && document.getElementById(location.hash.slice(1))?.hidden) choisir('', false);
  }

  for (const [id, p] of Object.entries(CONTENU.projets)) {
    const fiche = document.getElementById(id);
    if (!fiche) continue;
    const titre = fiche.querySelector('h3').textContent;
    const etapes = fiche.querySelectorAll('.etapes > li');

    for (const v of p.visuels || []) {
      if (!v.fichier) continue;
      const texte = [];
      if (v.titre) texte.push(el('strong', { textContent: v.titre }));
      if (v.description) texte.push(el('span', { textContent: v.description }));
      const figure = el('figure', { className: v.pleineLargeur ? 'visuel large' : 'visuel' },
        el('a', { href: v.fichier, title: 'Ouvrir en grand' },
          el('img', { src: v.fichier, alt: v.titre || titre, loading: 'lazy' })),
        el('figcaption', {}, ...texte));
      const etape = etapes[(v.etape || 0) - 1];
      if (etape) etape.append(figure);
      else (fiche.querySelector('.chiffres') || fiche.querySelector('.presentation')).after(figure);
    }

    if (p.liens?.length) {
      const boutons = el('p', { className: 'boutons' }, ...p.liens.map(l => {
        const a = lien(l.url, l.texte);
        a.className = 'btn';
        return a;
      }));
      const fin = fiche.querySelector('.retour');
      fin ? fin.before(boutons) : fiche.append(boutons);
    }
  }

  const c = CONTENU.contact;
  const lignes = [
    ['E-mail', c.email, v => lien('mailto:' + v, v)],
    ['Téléphone', c.telephone, v => lien('tel:' + v.replace(/\s/g, ''), v)],
    ['LinkedIn', c.linkedin, v => lien(v, decodeURI(v).replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''))],
    ['CV', c.cv, v => lien(v, 'Télécharger le CV (PDF)')],
  ];
  document.getElementById('coordonnees').append(
    ...lignes.filter(([, v]) => v !== null).map(([nom, v, f]) =>
      el('div', {}, el('dt', { textContent: nom }),
        el('dd', { className: v ? '' : 'vide' }, v ? f(v) : 'à renseigner'))));
}
