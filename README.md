# Maxxx-Autos

Carnet de préparation automobile en français, optimisé pour Android. Site statique sans API, sans suivi et sans synchronisation des dossiers.

Ouvrir le site dans Chrome, attendre le premier chargement en ligne puis ajouter le raccourci à l’écran d’accueil. Utiliser le même navigateur et la même adresse, hors navigation privée.

## Suivi

1. Appuyer sur un logo dans Préparation, choisir la famille puis la version et saisir la plaque ou le VIN. La recherche ignore les espaces et tirets.
2. Choisir le modèle et l’état initial. Ajouter des photos de plaque, avant, après ou de détail. Les dates correspondent à l’ajout des photos.
3. Cocher le matériel, ajouter des notes et enregistrer avant de fermer. Pour un autre passage, ouvrir la fiche dans Dossier Prépa puis choisir Historique du véhicule et Nouvelle préparation.

## Stockage

Les fiches et les fichiers image restent dans IndexedDB sur l’appareil. Les autres sites publiés sous le même domaine GitHub Pages partagent la même origine. N’y héberger que du code de confiance. La suppression des données du site ou une éviction par le navigateur peut effacer les fiches.

L’icône de disquette permet d’exporter un ZIP non chiffré contenant atelier.json et les images originales, métadonnées incluses. Garder le fichier en lieu sûr. Restaurer uniquement des sauvegardes personnelles. Les fiches de même identifiant ne sont pas remplacées. Les archives volumineuses peuvent dépasser la mémoire disponible sur mobile.

## Développement

Servir ce dossier en HTTPS ou sur localhost. Aucun processus de compilation nécessaire. Incrémenter la version du cache dans sw.js à chaque livraison. zip.js contient fflate sous licence MIT (voir LICENSE.txt).

## Mise à la route et dossier photos

Le deuxième onglet suit les réceptions, les contrôles batterie datés, les anomalies et les photos du logiciel. Utiliser le numéro de châssis comme identifiant si nécessaire. Les deux onglets partagent un historique pour une même référence. La reconnaissance des plaques déjà enregistrées est locale. Aucune API de recherche externe ne reçoit les immatriculations.

Dans « Dossier photos et sauvegarde », choisir un dossier du stockage interne, par exemple Images. Un sous-dossier Maxxx-Autos y sera créé. La première copie reprend les photos existantes, puis chaque enregistrement copie les photos de la fiche. Si une autorisation expire, relancer la copie depuis ce menu. Le dossier contient les images originales, sans les notes. Les suppressions de fiches ne suppriment pas ces copies. Sans accès aux dossiers, extraire le ZIP de sauvegarde.

Les visuels des dix marques proviennent de [Volkswagen Group](https://www.volkswagen-group.com/en/brands-and-brand-groups-15811). Le pictogramme de diagnostic ODIS est une illustration indépendante.

## Scanner une plaque ou un VIN

Dans les deux formulaires, saisir la référence ou sélectionner « Scanner une plaque ou un VIN ». Dans le garage, le bouton de cadrage à droite de la recherche effectue la même lecture. Choisir le type, viser une ligne de texte, lire et vérifier avant validation. Le mode VIN vérifie la longueur et les caractères autorisés, sans certifier le véhicule. Certains navigateurs prennent également en charge la détection de codes-barres. En cas de reflet, de flou ou de refus de caméra, utiliser une photo existante ou saisir le numéro.

Le scanner traite la zone cadrée sur l’appareil, sans envoi externe ni conservation de la capture dans la fiche. Le bouton de photo de plaque reste indépendant. Le mode hors connexion nécessite un chargement en ligne complet de la mise à jour.

Les fichiers du dossier ocr proviennent de Tesseract.js 7.0.0 et tesseract.js-core 7.0.0 (Apache 2.0, licences incluses). Le modèle anglais est issu de @tesseract.js-data/eng 1.0.0, variante 4.0.0_best_int de Tesseract, décompressée pour un accès local.

## Véhicules occasion

Le parc affiche une fiche par plaque ou VIN saisi. Le bouton Ajouter crée une fiche, la recherche et le scanner retrouvent une référence existante. Les anciennes préparations et mises à la route gardent leur historique distinct.

Dans Relevés, renseigner la date et l’heure, toucher le compteur pour saisir les kilomètres, choisir la motorisation et ajuster les niveaux au curseur ou au clavier. Un tiret indique une valeur inconnue. Pour chaque problème, choisir Ajouter un défaut, indiquer la catégorie et le niveau (mineur en orange, important en rouge), puis préciser le problème. Les observations générales restent séparées. Les défauts non résolus sont repris dans le nouveau relevé. Cocher Défaut résolu pour clôturer une anomalie sans effacer les autres. Le parc et ses filtres reflètent le dernier relevé. Une même voiture peut figurer dans les deux filtres. Un ancien défaut est conservé en une seule entrée à préciser, avec son niveau et son texte.

Dans Nettoyage, ajouter une intervention datée avec les tâches effectuées. Utiliser + Nouveau à chaque passage afin de conserver les précédents. Pour corriger un passage existant, le choisir dans l’historique. Enregistrer la fiche pour conserver toutes les modifications sur l’appareil.


## Lecture locale des ordres de réparation

La première photo ajoutée par le bouton Photo OR ou Galerie est analysée sur cet appareil. Vérifier les suggestions avant de les appliquer. Les champs existants sont décochés. Le texte brut de lecture reste temporaire. Le format du document, les colonnes et la qualité du cliché influencent la reconnaissance. Modèle français [tessdata_fast](https://github.com/tesseract-ocr/tessdata_fast/blob/main/fra.traineddata), licence Apache 2.0 (ocr/LICENSE-core.txt).

## Maxxx-Autos
Le diaporama présente 23 vues de modèles Audi et de concepts. Le défilement peut être suspendu et les animations sont désactivées si la réduction des mouvements est demandée. Les vignettes du catalogue utilisent des masques de détourage automatiques stockés dans contours.zip. Les crédits des photos restent disponibles depuis l’accueil. Les photos prises sur le téléphone ne sont pas détourées.

## Reprendre une fiche
Dans Préparation, Mise à la route et Véhicules occasion, choisir un logo puis le modèle. La saisie crée un brouillon local, photos comprises. Attendre la mention « Brouillon enregistré sur cet appareil » avant de fermer. Le bouton Reprendre ma fiche ouvre le dernier brouillon. L’icône Historique permet de rechercher les autres brouillons et les fiches enregistrées. La corbeille du brouillon annule les modifications en cours sans effacer la fiche initiale. Enregistrer la fiche pour la faire figurer dans la sauvegarde ZIP.

## Calendrier et dossiers
Dans Historique, ouvrir Calendrier. Les points indiquent les jours avec une activité correspondant aux filtres. Choisir un jour pour retrouver les créations, modifications, réceptions, contrôles, relevés, nettoyages et photos. Les dates antérieures non enregistrées ne peuvent pas être reconstituées. Le filtre Occasion donne accès aux voyants du parc.

Au bas des fiches enregistrées, distinguer la suppression de la fiche seule et celle du dossier. Vérifier la liste avant de confirmer. Le regroupement privilégie le VIN puis la plaque si le VIN manque et que la plaque ne correspond pas à plusieurs VIN connus. Les sauvegardes et copies externes restent séparées.

## Stocks et entretien
Les six onglets séparent les deux stocks, les dossiers de préparation, les mises à la route et les entretiens des deux parcs. Les anciennes fiches occasion restent dans le stock occasion. Le champ fleet distingue les stocks, avec la valeur new pour le neuf et used par défaut. Choisir « Depuis une mise à la route » pour préremplir un véhicule neuf. Le statut Sorti du stock conserve le dossier et retire le véhicule de la liste des entretiens à effectuer. Chaque passage sur le parc peut être daté et retrouvé dans le calendrier.
