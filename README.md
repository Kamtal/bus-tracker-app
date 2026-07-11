# 🚌 Bus Tracker Maroua

Une application web pour suivre votre localisation en temps réel dans un bus touristique à Maroua, avec suivi de la distance, vitesse et heure d'arrivée estimée aux agences touristiques.

## 🎯 Fonctionnalités

- 📍 **Localisation en temps réel** : Suivi GPS de votre position actuelle
- 🗺️ **Carte interactive** : Visualisation sur Google Maps avec marqueurs
- 🎯 **Prochaine agence** : Identification automatique de l'agence la plus proche
- 📏 **Distance** : Calcul de la distance jusqu'à la prochaine agence
- ⚡ **Vitesse** : Affichage de votre vitesse de déplacement (en km/h)
- ⏱️ **ETA** : Calcul de l'heure d'arrivée estimée
- 📋 **Liste triée** : Agences classées par distance croissante

## 🚀 Installation

### Prérequis
- Un navigateur web moderne (Chrome, Firefox, Safari, Edge)
- Une clé API Google Maps (gratuite)
- Une connexion Internet
- Accès à la géolocalisation (GPS du téléphone/ordinateur)

### Étapes

1. **Clonez le repository**
```bash
git clone https://github.com/Kamtal/bus-tracker-app.git
cd bus-tracker-app
```

2. **Obtenez une clé API Google Maps**
   - Allez sur [Google Cloud Console](https://console.cloud.google.com/)
   - Créez un nouveau projet
   - Activez l'API "Maps JavaScript API"
   - Créez une clé API (type : Clé de navigateur)
   - Copiez votre clé

3. **Mettez à jour le fichier `index.html`**
   - Ouvrez `index.html`
   - Remplacez `YOUR_API_KEY_HERE` par votre clé API Google Maps
   
   ```html
   <script src="https://maps.googleapis.com/maps/api/js?key=VOTRE_CLE_API_ICI"></script>
   ```

4. **Lancez l'application**
   - Double-cliquez sur `index.html` ou
   - Utilisez un serveur local :
   ```bash
   python -m http.server 8000
   # Puis ouvrez http://localhost:8000 dans votre navigateur
   ```

## 📱 Utilisation

1. **Autorisez la géolocalisation** : Acceptez l'accès GPS quand demandé
2. **Consultez les informations en temps réel** :
   - Votre position actuelle
   - La prochaine agence la plus proche
   - La distance jusqu'à cette agence
   - Votre vitesse de déplacement
   - L'heure estimée d'arrivée
3. **Consultez la liste** : Toutes les agences sont listées par ordre de distance
4. **Utilisez les boutons** :
   - 🔄 Mettre à jour la localisation
   - 🎯 Centrer la carte sur votre position

## 📍 Agences touristiques incluses

- Agence Maroua Tours
- Northern Travel Agency
- Cameroon Explorer Tours
- Sahel Adventure Agency
- Trans-Sahara Tourism
- Far North Tours
- Maroua Discovery Center
- Northern Cameroon Travel

### Ajouter des agences
Modifiez le tableau `agencies` dans `script.js` avec les coordonnées GPS (latitude, longitude) de vos agences.

```javascript
const agencies = [
    { id: 1, name: "Nom Agence", lat: 10.5917, lng: 14.3167 },
    // Ajoutez d'autres agences ici
];
```

## 🔧 Personnalisation

### Modifier les positions des agences
Éditez le fichier `script.js` et mettez à jour le tableau `agencies` avec vos propres coordonnées GPS.

### Ajouter des styles personnalisés
Modifiez le fichier `style.css` pour adapter les couleurs, fonts et mise en page.

### Changer le centre de la carte
Dans `script.js`, modifiez les coordonnées du centre initial :
```javascript
center: { lat: 10.5917, lng: 14.3167 } // Maroua par défaut
```

## 📊 Architecture

- **index.html** : Structure HTML de l'interface
- **style.css** : Styles et mise en page responsive
- **script.js** : Logique d'application (géolocalisation, calculs, mise à jour UI)

## ⚠️ Notes importantes

- L'application nécessite une **autorisation de géolocalisation** du navigateur
- L'exactitude dépend de votre appareil GPS
- La vitesse n'est disponible que si votre appareil supporte les données de vitesse GPS
- La mise à jour se fait automatiquement toutes les 5 secondes
- Les agences incluses sont des exemples - ajoutez vos propres coordonnées

## 🌐 Déploiement

Pour héberger cette application :

1. **GitHub Pages** (gratuit)
   - Activez GitHub Pages dans les paramètres du repo
   - L'app sera accessible à `https://kamtal237.github.io/bus-tracker-app`

2. **Netlify** (gratuit)
   - Connectez votre repo GitHub
   - Déploiement automatique

3. **Vercel** (gratuit)
   - Connectez votre repo GitHub
   - Déploiement en un clic

## 🐛 Dépannage

### "GPS non disponible"
- Vérifiez que vous avez accepté l'accès à la géolocalisation
- Sur mobile, vérifiez que le GPS est activé
- Sur desktop, assurez-vous que le navigateur a la permission

### Carte vide
- Vérifiez que votre clé API Google Maps est correcte
- Vérifiez que vous avez activé l'API "Maps JavaScript API"
- Attendez quelques secondes que la carte charge

### Agences ne s'affichent pas
- Vérifiez que les coordonnées GPS sont correctes
- Vérifiez la console du navigateur pour les erreurs

## 📄 Licence

MIT License - Libre d'utilisation et de modification

## 🤝 Contribution

N'hésitez pas à modifier, améliorer et adapter cette application pour vos besoins !

## 📞 Support

Pour des questions ou des problèmes, ouvrez une issue sur GitHub.

---

**Bon voyage ! 🚌🗺️** 🌍