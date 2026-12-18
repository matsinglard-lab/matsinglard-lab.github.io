/* Plans, images, liens et coordonnées : lus dans contenu.js */
{
  const el = (tag, props = {}, ...enfants) => {
    const n = Object.assign(document.createElement(tag), props);
    n.append(...enfants);
    return n;
  };
  const lien = (url, texte) => el('a', { href: url, textContent: texte });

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
