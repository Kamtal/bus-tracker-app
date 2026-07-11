// Agences touristiques à Maroua avec coordonnées (latitude, longitude)
const agencies = [
    { id: 1, name: "Agence Maroua Tours", lat: 10.5917, lng: 14.3167 },
    { id: 2, name: "Northern Travel Agency", lat: 10.5920, lng: 14.3170 },
    { id: 3, name: "Cameroon Explorer Tours", lat: 10.5910, lng: 14.3160 },
    { id: 4, name: "Sahel Adventure Agency", lat: 10.5925, lng: 14.3175 },
    { id: 5, name: "Trans-Sahara Tourism", lat: 10.5905, lng: 14.3155 },
    { id: 6, name: "Far North Tours", lat: 10.5930, lng: 14.3180 },
    { id: 7, name: "Maroua Discovery Center", lat: 10.5915, lng: 14.3165 },
    { id: 8, name: "Northern Cameroon Travel", lat: 10.5900, lng: 14.3150 }
];

let map;
let userMarker;
let agencyMarkers = [];
let userLocation = null;
let userSpeed = 0;

// Initialiser la carte
function initMap() {
    map = new google.maps.Map(document.getElementById('map'), {
        zoom: 15,
        center: { lat: 10.5917, lng: 14.3167 }, // Maroua
        mapTypeId: 'roadmap'
    });

    // Ajouter les marqueurs des agences
    addAgencyMarkers();

    // Essayer de géolocaliser l'utilisateur
    updateUserLocation();

    // Mettre à jour la localisation toutes les 5 secondes
    setInterval(updateUserLocation, 5000);
}

// Ajouter les marqueurs des agences touristiques
function addAgencyMarkers() {
    agencyMarkers.forEach(marker => marker.setMap(null));
    agencyMarkers = [];

    agencies.forEach((agency, index) => {
        const marker = new google.maps.Marker({
            position: { lat: agency.lat, lng: agency.lng },
            map: map,
            title: agency.name,
            icon: 'http://maps.google.com/mapfiles/ms/icons/blue-dot.png'
        });

        marker.addListener('click', () => {
            const infoWindow = new google.maps.InfoWindow({
                content: `<div style="color: #333;"><strong>${agency.name}</strong><br>📍 ${agency.lat.toFixed(4)}, ${agency.lng.toFixed(4)}</div>`
            });
            infoWindow.open(map, marker);
        });

        agencyMarkers.push(marker);
    });
}

// Mettre à jour la localisation de l'utilisateur
function updateUserLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                userSpeed = position.coords.speed || 0;

                userLocation = { lat, lng };

                // Mettre à jour le marqueur utilisateur
                if (userMarker) {
                    userMarker.setPosition(userLocation);
                } else {
                    userMarker = new google.maps.Marker({
                        position: userLocation,
                        map: map,
                        title: 'Ma position',
                        icon: 'http://maps.google.com/mapfiles/ms/icons/red-dot.png'
                    });
                }

                // Centrer la carte sur l'utilisateur
                map.setCenter(userLocation);

                // Mettre à jour les informations
                updateInfo();
            },
            (error) => {
                console.log('Erreur de géolocalisation:', error);
                showError('GPS non disponible. Vérifiez vos paramètres de localisation.');
            }
        );
    } else {
        showError('La géolocalisation n\'est pas supportée par votre navigateur.');
    }
}

// Mettre à jour les informations affichées
function updateInfo() {
    if (!userLocation) return;

    // Localisation actuelle
    document.getElementById('current-location').textContent = 
        `${userLocation.lat.toFixed(4)}, ${userLocation.lng.toFixed(4)}`;

    // Vitesse (convertir de m/s en km/h)
    const speedKmh = userSpeed ? (userSpeed * 3.6).toFixed(1) : 0;
    document.getElementById('speed').textContent = `${speedKmh} km/h`;

    // Trouver la prochaine agence la plus proche
    const nearest = findNearestAgency();
    if (nearest) {
        document.getElementById('next-agency').textContent = nearest.agency.name;
        document.getElementById('distance').textContent = `${nearest.distance.toFixed(2)} km`;

        // Calculer l'ETA
        if (speedKmh > 0) {
            const timeHours = nearest.distance / speedKmh;
            const eta = calculateETA(timeHours);
            document.getElementById('eta').textContent = eta;
        } else {
            document.getElementById('eta').textContent = 'En attente...';
        }
    }

    // Mettre à jour la liste des agences triées par distance
    updateAgenciesList();
}

// Trouver l'agence la plus proche
function findNearestAgency() {
    if (!userLocation) return null;

    let nearest = null;
    let minDistance = Infinity;

    agencies.forEach(agency => {
        const distance = calculateDistance(
            userLocation.lat,
            userLocation.lng,
            agency.lat,
            agency.lng
        );

        if (distance < minDistance) {
            minDistance = distance;
            nearest = { agency, distance };
        }
    });

    return nearest;
}

// Calculer la distance entre deux points (Haversine formula)
function calculateDistance(lat1, lng1, lat2, lng2) {
    const R = 6371; // Rayon de la Terre en km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = 
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

// Calculer l'heure d'arrivée estimée
function calculateETA(timeHours) {
    const now = new Date();
    const eta = new Date(now.getTime() + timeHours * 60 * 60 * 1000);
    const hours = String(eta.getHours()).padStart(2, '0');
    const minutes = String(eta.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
}

// Mettre à jour la liste des agences
function updateAgenciesList() {
    if (!userLocation) return;

    const sortedAgencies = agencies
        .map(agency => ({
            ...agency,
            distance: calculateDistance(
                userLocation.lat,
                userLocation.lng,
                agency.lat,
                agency.lng
            )
        }))
        .sort((a, b) => a.distance - b.distance);

    const list = document.getElementById('agencies-ul');
    list.innerHTML = sortedAgencies
        .map(agency => `
            <li>
                <span class="agency-name">${agency.name}</span>
                <span class="agency-distance">${agency.distance.toFixed(2)} km</span>
            </li>
        `)
        .join('');
}

// Afficher les erreurs
function showError(message) {
    const infoPanel = document.querySelector('.info-panel');
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error';
    errorDiv.textContent = '⚠️ ' + message;
    infoPanel.insertBefore(errorDiv, infoPanel.firstChild);
    setTimeout(() => errorDiv.remove(), 5000);
}

// Boutons d'action
document.getElementById('update-location-btn').addEventListener('click', updateUserLocation);
document.getElementById('center-map-btn').addEventListener('click', () => {
    if (userLocation) {
        map.setCenter(userLocation);
    } else {
        showError('Localisation non disponible');
    }
});

// Initialiser la carte au chargement de la page
window.addEventListener('load', initMap);