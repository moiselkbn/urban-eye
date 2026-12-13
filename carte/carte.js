// Urban Eye : la carte web de vos captures.
// Leaflet affiche les tuiles d'OpenStreetMap, puis un repère par capture de votre backend.
//
// Exercice 1 : la carte et son fond.
// Exercice 2 : un repère par capture, avec les captures d'exemple (exemple/captures-exemple.json).
// Exercice 3 : vos captures, lues sur votre backend.
// Exercice 4 : vos couleurs.

// 1. La carte, dans <div id="carte">, centrée sur Bruxelles : [latitude, longitude], zoom 13
const carte = L.map('carte').setView([50.8467, 4.3525], 13);

// 2. Le fond : les tuiles d'OpenStreetMap. L'attribution est obligatoire (licence ODbL)
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">les contributeurs d\'OpenStreetMap</a>',
}).addTo(carte);
