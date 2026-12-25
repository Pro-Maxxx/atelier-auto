# Atelier Auto

Carnet de préparation automobile en français, optimisé pour Android. Site statique sans API, sans suivi et sans synchronisation des dossiers.

Ouvrir le site dans Chrome, attendre le premier chargement en ligne puis ajouter le raccourci à l’écran d’accueil. Utiliser le même navigateur et la même adresse, hors navigation privée.

## Suivi

1. Créer une préparation et saisir la plaque. La recherche ignore les espaces et tirets.
2. Choisir le modèle et l’état initial. Ajouter des photos de plaque, avant, après ou de détail. Les dates correspondent à l’ajout des photos.
3. Cocher le matériel, ajouter des notes et enregistrer avant de fermer. Pour un autre passage, ouvrir le véhicule et créer une nouvelle préparation.

## Stockage

Les fiches et les fichiers image restent dans IndexedDB sur l’appareil. Les autres sites publiés sous le même domaine GitHub Pages partagent la même origine. N’y héberger que du code de confiance. La suppression des données du site ou une éviction par le navigateur peut effacer les fiches.

L’icône de disquette permet d’exporter un ZIP non chiffré contenant atelier.json et les images originales, métadonnées incluses. Garder le fichier en lieu sûr. Restaurer uniquement des sauvegardes personnelles. Les fiches de même identifiant ne sont pas remplacées. Les archives volumineuses peuvent dépasser la mémoire disponible sur mobile.

## Développement

Servir ce dossier en HTTPS ou sur localhost. Aucun processus de compilation nécessaire. Incrémenter la version du cache dans sw.js à chaque livraison. zip.js contient fflate sous licence MIT (voir LICENSE.txt).
