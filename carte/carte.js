// Urban Eye : la carte web de vos captures.
// Leaflet affiche les tuiles d'OpenStreetMap, puis un repère par capture de votre backend.

// Pour l'instant, les captures d'exemple du kit. À l'exercice 3 : votre backend.
const SOURCE = 'exemple/captures-exemple.json';

// Le nom affiché de chaque catégorie, comme dans src/theme.js
const libelles = {
    stickers: 'Stickers',
    enseignes: 'Enseignes',
    graff: 'Graff',
    wtf: 'WTF',
    drapeaux: 'Drapeaux',
};

// 1. La carte, dans <div id="carte">, centrée sur Bruxelles : [latitude, longitude], zoom 13
const carte = L.map('carte').setView([50.8467, 4.3525], 13);

// 2. Le fond : les tuiles d'OpenStreetMap. L'attribution est obligatoire (licence ODbL)
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">les contributeurs d\'OpenStreetMap</a>',
}).addTo(carte);

// Un texte reçu ne va jamais tel quel dans du HTML : < > & " ' deviennent du texte, jamais du code
const echapper = (texte) => String(texte).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[c]));

// 3. Le contenu de la bulle : la vignette, le titre, la catégorie, le lieu et la date.
// L'image a alt="" : le titre, juste en dessous, dit déjà ce qu'elle montre.
// width et height réservent sa place : la bulle s'ouvre à la bonne taille, avant que l'image arrive.
const bulle = (capture) => `
    <figure class="bulle">
        <img class="bulle__image" src="${echapper(capture.image)}" alt="" width="160" height="200">
        <figcaption class="bulle__legende">
            <strong class="bulle__titre">${echapper(capture.titre)}</strong>
            <span class="pastille pastille--${echapper(capture.categorie)}">${echapper(libelles[capture.categorie] ?? capture.categorie)}</span>
            <span class="bulle__lieu">${echapper(capture.lieu)}, ${echapper(capture.date)}</span>
        </figcaption>
    </figure>`;

// 4. Lire les captures, puis placer un repère pour chacune
const afficher = async () => {
    const reponse = await fetch(SOURCE);
    const { data } = await reponse.json();

    // Sans position (refus sur le téléphone), lat vaut null : pas de place sur la carte.
    // Leaflet lirait null comme 0 : le repère tomberait dans l'océan, au large de l'Afrique.
    const placees = data.filter((capture) => capture.lat !== null && capture.lng !== null);

    // title : le nom du repère, lu au survol et par un lecteur d'écran
    placees.forEach((capture) => {
        L.marker([capture.lat, capture.lng], { title: capture.titre })
            .bindPopup(bulle(capture))
            .addTo(carte);
    });
};

afficher();
