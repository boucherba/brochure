# 📚 Mes brochures — Galerie PDF

Une bibliothèque personnelle pour centraliser, classer et consulter les brochures des écoles et des formations qui m'intéressent.

Inspiré de mon [projet Galerie](https://boucherba.github.io/galerie/), ce site reprend le principe d'une galerie de fichiers, mais est spécialement conçu pour les documents PDF. Il fonctionne sur GitHub Pages et actualise automatiquement son catalogue lorsque de nouvelles brochures sont ajoutées au dépôt.

## 🎯 Problématique et objectif

De nombreuses formations m'intéressent, mais leurs brochures sont souvent dispersées dans mon dossier Téléchargements, dans mes e-mails ou sur les sites des établissements.

L'objectif de ce projet est de réunir ces documents dans une interface unique pour retrouver facilement une formation, feuilleter sa brochure, la télécharger, partager son lien et conserver mes formations préférées.

## ✨ Fonctionnalités détaillées

### 1. Galerie de brochures PDF

La page principale présente tous les documents disponibles sous forme de cartes. Chaque carte d'un PDF du dépôt affiche :

- Un aperçu de la première page, généré automatiquement à partir du document.
- Le nom de la brochure, correspondant au nom du fichier sans l'extension PDF.
- Son dossier de classement.
- Le nombre de pages, si le PDF peut être analysé.
- La taille du fichier en Ko ou Mo.
- Les commandes de consultation, de téléchargement, de copie du lien et de mise en favori.

Il n'est pas nécessaire de créer ou de déposer manuellement une image de couverture : le site la génère à partir du PDF lui-même. Les six brochures de démonstration sont fictives et identifiées comme des exemples.

### 2. Détection et publication automatiques

Chaque PDF placé dans le dossier `brochures/` ou dans l'un de ses sous-dossiers est détecté lors du déploiement GitHub Actions.

À chaque push sur la branche principale, le workflow :

1. Récupère le contenu du dépôt.
2. Exécute le script de génération Python.
3. Recherche les fichiers `.pdf` et `.PDF` dans les sous-dossiers.
4. Copie les documents dans les fichiers du site.
5. Analyse le nombre de pages et crée une miniature de leur première page avec PyMuPDF.
6. Génère le catalogue `brochures.json`.
7. Publie la nouvelle version du site sur GitHub Pages.

Ce système prend également en compte les suppressions, déplacements et renommages. Aucun catalogue JSON n'est à modifier manuellement. Il faut attendre la fin du déploiement pour voir les changements en ligne.

### 3. Organisation par dossier

Les brochures peuvent être classées par école, domaine d'études ou autre catégorie de mon choix.

Par exemple :

```text
brochures/
├── Informatique/
│   ├── École A - Cybersécurité.pdf
│   └── École B - Intelligence artificielle.pdf
├── Commerce/
│   └── École C - Management.pdf
├── Design/
│   └── École D - Design graphique.pdf
└── Ingénierie/
    └── École E - Formation ingénieur.pdf
```

Le menu **Tous les dossiers** se met à jour à partir des brochures détectées. Il permet de n'afficher que les documents d'un dossier. Les sous-dossiers sont également pris en compte ; les PDF placés directement à la racine de `brochures/` figurent dans **Sans dossier**.

### 4. Recherche instantanée

La barre de recherche filtre les documents dès que je saisis du texte, sans recharger la page.

Elle permet notamment de rechercher le nom de l'école, l'intitulé de la formation ou le nom du dossier. La recherche ne fait pas de distinction entre les majuscules et les minuscules et ignore les accents. Elle porte sur les noms et dossiers, et non sur le texte intégral des PDF.

### 5. Tri des brochures

Le menu de tri propose trois options :

| Option | Résultat |
|---|---|
| Nom : A — Z | Classe les brochures par ordre alphabétique. |
| Nom : Z — A | Inverse l'ordre alphabétique. |
| Taille décroissante | Affiche d'abord les fichiers les plus volumineux. |

Le tri, la recherche, le filtre par dossier et le filtre des favoris peuvent être utilisés ensemble. Un compteur indique le nombre de brochures affichées.

### 6. Lecteur PDF intégré

Un clic sur l'aperçu ou sur **Consulter** ouvre un lecteur PDF dans une fenêtre de la galerie.

Les commandes permettent de :

- Lire le document dans le lecteur PDF du navigateur.
- Passer à la brochure précédente ou suivante dans la sélection affichée.
- Ouvrir le fichier PDF dans un nouvel onglet.
- Télécharger le document original.
- Copier son lien direct lorsqu'il est publié dans le dépôt.
- Fermer le lecteur et revenir à la galerie.

Les fonctions de zoom, de navigation entre pages ou d'impression dépendent du lecteur PDF fourni par le navigateur. Si le lecteur intégré ne fonctionne pas, le bouton **Ouvrir le PDF** permet d'accéder au fichier séparément.

### 7. Téléchargement et partage

Le bouton de téléchargement permet de récupérer le fichier PDF original, pas uniquement sa couverture.

Pour une brochure publiée sur GitHub Pages, le bouton de copie du lien permet d'obtenir son adresse directe, par exemple :

```text
https://boucherba.github.io/brochures/brochures/Informatique/ecole-a.pdf
```

Cette adresse est un exemple : elle dépend du nom du dépôt et du chemin réel du fichier. Si le site est public, les personnes disposant du lien peuvent consulter ou télécharger la brochure. Déplacer ou renommer un PDF peut modifier son lien.

Les fichiers personnels importés dans le navigateur n'ont pas de lien public partageable.

### 8. Favoris

Chaque carte possède une étoile ☆ permettant d'ajouter la brochure aux favoris. Une étoile pleine ★ indique qu'elle a déjà été sélectionnée.

La commande **Favoris** filtre la galerie pour ne montrer que les documents sélectionnés. Il suffit de cliquer de nouveau sur une étoile pour retirer un favori.

Les favoris sont conservés dans le stockage local du navigateur (localStorage). Ils ne sont pas synchronisés entre plusieurs navigateurs ou appareils. Si un PDF est renommé ou déplacé dans le dépôt, son favori peut devoir être ajouté de nouveau.

### 9. Importation de PDF depuis mon ordinateur

Il est possible d'ajouter un ou plusieurs documents à la galerie directement :

- En cliquant sur **Ajouter des PDF** ou **Parcourir**.
- En sélectionnant plusieurs fichiers simultanément.
- En glissant-déposant les fichiers PDF dans la zone prévue.

Les fichiers sont affichés immédiatement dans le dossier **Imports locaux**. Le site vérifie leur extension et la présence d'une signature PDF de base. Les fichiers locaux disposent d'une carte PDF générique plutôt que d'une miniature générée de première page.

Ils sont conservés grâce à IndexedDB lorsque le stockage du navigateur est disponible. Si ce stockage est indisponible ou saturé, l'import peut rester temporaire jusqu'au prochain rechargement.

Pour supprimer un document importé, utilise le bouton × de sa carte. Une confirmation est demandée.

> **Important :** importer un fichier dans l'interface ne le publie pas sur GitHub. Un site statique ne peut pas surveiller mon dossier Téléchargements ni envoyer automatiquement mes fichiers sur le dépôt sans une autorisation supplémentaire. Pour rendre une brochure disponible sur tous mes appareils, je dois la déposer dans `brochures/` sur GitHub et effectuer un commit.

### 10. Interface responsive et mode sombre

La galerie utilise une interface sombre adaptée aux ordinateurs, tablettes et smartphones. Les cartes, les filtres et les commandes se réorganisent selon la largeur de l'écran.

La navigation au clavier, les libellés accessibles, les messages d'état et la prise en compte de la préférence de réduction des animations sont prévus dans l'interface.

## 📌 Tableau récapitulatif : dépôt et import local

| Fonctionnalité | PDF publié dans GitHub | PDF importé dans le navigateur |
|---|---|---|
| Affichage dans la galerie | Après déploiement automatique | Immédiatement |
| Aperçu de première page | Oui, si le PDF est lisible | Carte PDF générique |
| Nombre de pages | Oui, si l'analyse réussit | Non |
| Consultation et téléchargement | Oui | Oui |
| Recherche, tri et favoris | Oui | Oui |
| Copie du lien partageable | Oui | Non |
| Accès depuis un autre appareil | Oui, via le site publié | Non |
| Suppression | Modification du dépôt et commit | Bouton × dans la carte |
| Conservation | Dans le dépôt GitHub | Dans le stockage de ce navigateur |

## 🚀 Installation sur GitHub Pages

### Prérequis

- Un compte GitHub.
- Le ZIP du projet décompressé.
- Un dépôt GitHub, par exemple `brochures`.

### Déploiement

1. Crée un dépôt GitHub nommé `brochures`. Un dépôt public est le choix le plus simple pour GitHub Pages.
2. Décompresse l'archive et ajoute **tout son contenu à la racine du dépôt**, notamment le dossier caché `.github`.
3. Fais un commit sur la branche principale, généralement `main`.
4. Dans **Settings → Pages**, sélectionne **GitHub Actions** comme source de publication.
5. Dans **Actions**, ouvre **Publier les brochures**, clique sur **Run workflow**, puis confirme sur la branche principale.
6. Attends que le workflow réussisse et récupère l'URL dans **Settings → Pages**.

Si le dépôt est nommé `brochures` sur le compte `boucherba`, l'adresse attendue est :

```text
https://boucherba.github.io/brochures/
```

Le workflow se relancera automatiquement après chaque push sur la branche principale. Tu n'auras donc pas besoin de le démarrer manuellement à chaque ajout.

## ➕ Utilisation quotidienne

### Ajouter une nouvelle brochure publiée

1. Télécharge le document PDF depuis le site de l'école.
2. Renomme éventuellement le fichier pour faciliter la recherche.
3. Dépose le PDF dans `brochures/` ou dans un sous-dossier du dépôt.
4. Enregistre le changement par un commit sur la branche principale.
5. Attends la publication GitHub Actions.
6. Actualise la galerie : le PDF et son aperçu apparaissent automatiquement.

Conseil : nommer les fichiers selon le format `Nom de l'école - Nom de la formation.pdf` facilite leur identification.

Pour retirer une brochure du site, supprime-la du dépôt et fais un commit. Les six PDF fictifs de départ peuvent être supprimés lorsque les vraies brochures sont ajoutées. Pour garder un dossier vide dans Git, utilise un fichier `.gitkeep`.

## 🛠️ Technologies utilisées

| Technologie | Rôle |
|---|---|
| HTML5 | Structure de la galerie et du lecteur. |
| CSS3 | Interface sombre et responsive. |
| JavaScript | Recherche, filtres, tri, consultation, import et favoris. |
| Python | Génération automatique du catalogue. |
| PyMuPDF | Analyse des PDF et génération des aperçus. |
| IndexedDB | Conservation des PDF importés localement. |
| localStorage | Conservation des favoris. |
| GitHub Actions | Automatisation de la construction et de la publication. |
| GitHub Pages | Hébergement statique du site. |

Le site ne nécessite pas de serveur applicatif, de base de données distante, de clé API ou de framework JavaScript.

## 📂 Structure du projet

```text
brochures/
├── .github/
│   ├── scripts/
│   │   └── build.py        # Génère le catalogue et les aperçus
│   └── workflows/
│       └── pages.yml       # Déploiement GitHub Pages
├── brochures/              # Documents PDF et catégories
├── .gitignore
├── index.html              # Page principale
├── style.css               # Interface et mise en page
├── script.js               # Fonctionnalités interactives
└── README.md               # Documentation du projet
```

Lors du déploiement, les fichiers suivants sont générés dans `_site/` :

- `brochures.json` : catalogue des PDF.
- `covers/` : miniatures des premières pages.
- `brochures/` : copies des documents publiés.
- Les fichiers de l'interface et `.nojekyll`.

Le dossier `_site/` ne doit pas être ajouté manuellement au dépôt.

## 💻 Tester en local

Avec Python 3.10 ou plus récent :

```bash
python -m pip install PyMuPDF==1.26.6
python .github/scripts/build.py _site
python -m http.server 8000 --directory _site
```

Ouvre ensuite `http://localhost:8000` dans un navigateur. Relance le script de génération après chaque changement de PDF.

## 🔒 Confidentialité et limites

- Les PDF publiés sur un site GitHub Pages public peuvent être accessibles à toute personne disposant de leur adresse. Ne publie pas de documents confidentiels ni de brochures que tu n'as pas le droit de diffuser.
- Les imports et favoris locaux restent sur le navigateur utilisé. Effacer les données du site, changer de navigateur ou utiliser un mode de navigation privée peut entraîner leur perte.
- La recherche ne lit pas le contenu intégral des PDF.
- Certains PDF endommagés, protégés ou illisibles peuvent ne pas posséder d'aperçu.
- L'importation depuis la galerie ne constitue pas un envoi sur GitHub.
- Le code ne surveille pas automatiquement le dossier Téléchargements de l'ordinateur.
- La lecture intégrée dépend de la prise en charge des PDF par le navigateur.

## ❓ Dépannage

| Problème | Solution |
|---|---|
| Aucun PDF ne s'affiche | Vérifie la source GitHub Actions dans Settings → Pages et le résultat du workflow. |
| Une brochure ajoutée ne s'affiche pas | Vérifie son emplacement dans `brochures/`, son extension, le commit et la fin du déploiement. |
| Une couverture n'apparaît pas | Vérifie que le PDF s'ouvre normalement et n'est pas protégé. |
| Le lecteur intégré n'affiche rien | Clique sur **Ouvrir le PDF** ou **Télécharger PDF**. |
| Un fichier importé disparaît | Vérifie que le stockage local est autorisé ou publie le document dans le dépôt. |
| Un lien direct ne fonctionne plus | Vérifie que le document n'a pas été déplacé, renommé ou supprimé. |

---

**Mes brochures** — Une galerie personnelle pour retrouver plus facilement les formations qui m'intéressent.
