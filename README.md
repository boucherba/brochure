# 📚 Mes brochures — Galerie PDF

Bibliothèque personnelle de brochures d'écoles et de formations, inspirée de mon [projet Galerie](https://boucherba.github.io/galerie/). Le site affiche automatiquement les documents PDF déposés sur mon dépôt GitHub.

## Objectif

Centraliser toutes les brochures qui m'intéressent à un seul endroit, sans devoir les ranger dans de nombreux dossiers. La galerie est en **lecture seule** : aucun formulaire d'ajout, de suppression ou de modification de documents n'est accessible aux visiteurs.

## 📂 Un seul dossier pour toutes les brochures

Tous les PDF doivent être placés **directement dans `brochures/`**, sans créer de sous-dossiers par école, domaine ou formation.

```text
brochures/
  École A - Informatique.pdf
  École B - Management.pdf
  École C - Cybersécurité.pdf
  École D - Design.pdf
```

Le nom du fichier devient le titre dans la galerie. Il est donc recommandé d'utiliser le format `Nom de l'école - Nom de la formation.pdf`.

Pour le dépôt `brochure` sur le compte `boucherba`, l'adresse attendue du dossier de gestion est :

```text
https://github.com/boucherba/brochure/tree/main/brochures
```

## Ajouter une brochure

1. Télécharger le PDF depuis le site de l'établissement.
2. Ouvrir le dossier `brochures/` dans le dépôt GitHub.
3. Cliquer sur **Add file → Upload files**.
4. Sélectionner le PDF et effectuer un commit sur la branche principale.
5. Attendre la fin du workflow GitHub Actions **Publier les brochures**.

Le document et sa miniature apparaissent automatiquement dans la galerie. Aucun JSON ni image à créer à la main.

Pour supprimer ou renommer une brochure, effectuer l'opération directement dans le dépôt puis faire un commit.

## ✨ Fonctionnalités

### Galerie de PDF

Chaque brochure publiée est présentée sous forme de carte avec :
- Sa première page en miniature, si le PDF est lisible.
- Son titre (nom du fichier sans l'extension).
- Son nombre de pages et sa taille.
- Un bouton de consultation.
- Un bouton de téléchargement.
- Un bouton de copie du lien direct.
- Une étoile pour les favoris.

Les six PDF fournis sont des documents fictifs destinés à illustrer la galerie. Ils peuvent être supprimés et remplacés par des brochures réelles.

### Recherche

La barre de recherche filtre les brochures dès la saisie, en se basant sur le nom du fichier. Elle ignore les majuscules et les accents. Il n'y a pas de recherche dans le contenu intégral des PDF.

### Tri

Trois modes sont disponibles : ordre alphabétique A–Z, ordre inverse Z–A et taille décroissante. Le tri est compatible avec la recherche et le filtre des favoris.

### Favoris

L'étoile permet d'ajouter ou de retirer une brochure de sa sélection personnelle. Le bouton **Favoris** affiche uniquement les documents sélectionnés.

Les favoris sont conservés dans le navigateur, via localStorage. Ils ne modifient pas le dépôt GitHub et ne sont pas partagés entre les visiteurs ou les appareils.

### Lecteur PDF

Cliquer sur un aperçu ou **Consulter** ouvre un lecteur intégré. Les boutons **Précédent** et **Suivant** permettent de naviguer entre les brochures affichées. On peut également ouvrir le PDF dans un nouvel onglet et télécharger le document original. Le zoom, les pages et l'impression dépendent du lecteur du navigateur.

### Téléchargement et liens directs

Les visiteurs peuvent télécharger les documents originaux et copier leur URL. Un lien direct reste valide tant que le PDF conserve son chemin. Si le site est public, les documents publiés peuvent être consultés par d'autres personnes.

### Mise à jour automatique

Le workflow GitHub Actions se lance après chaque push sur la branche principale. Le script Python détecte les PDF directement présents dans `brochures/`, génère les aperçus et les métadonnées, construit `brochures.json` et publie le site.

Les PDF situés dans les sous-dossiers ne sont pas indexés. Les extensions .pdf et .PDF sont acceptées.

### Interface

Le site reprend le style sombre de la galerie d'origine et s'adapte aux ordinateurs et aux smartphones. Il n'y a ni bouton d'import, ni zone de glisser-déposer, ni gestion de PDF dans le navigateur.

## 🔒 Accès et sécurité

Le site GitHub Pages est statique et sert uniquement à consulter le catalogue publié. Il ne contient aucun formulaire d'envoi de PDF, aucune fonction d'écriture sur GitHub et aucune clé d'accès au dépôt.

Pour garder le contrôle du projet :
- Ne donne pas de droits d'écriture aux inconnus dans ton dépôt.
- Ne fusionne pas de pull request que tu ne souhaites pas accepter.
- Ne publie pas de documents confidentiels dans un dépôt ou sur un site public.

Les visiteurs peuvent consulter, télécharger et mettre des PDF en favoris dans leur propre navigateur, mais ces actions ne changent pas le catalogue commun.

## 🚀 Installation GitHub Pages

1. Décompresser le ZIP.
2. Ajouter son contenu à la racine du dépôt, en conservant le dossier caché `.github`.
3. Dans **Settings → Pages**, sélectionner **GitHub Actions** comme source.
4. Dans **Actions**, ouvrir **Publier les brochures** et lancer **Run workflow** sur la branche principale.
5. Attendre le succès du déploiement.

L'URL attendue pour le dépôt `brochure` est `https://boucherba.github.io/brochure/`, sous réserve de la configuration réelle du dépôt.

### Mise à jour d'une ancienne version

Si l'ancienne galerie est déjà installée, remplace `index.html`, `style.css`, `script.js`, `README.md` et `.github/scripts/build.py` par les versions de ce ZIP. Le workflow `.github/workflows/pages.yml` reste compatible (il est également fourni).

Déplace les PDF existants de leurs anciens sous-dossiers vers le dossier unique `brochures/`. Ne supprime pas tes propres fichiers : conserve-les et évite d'écraser un PDF du même nom. Les exemples du ZIP sont facultatifs. Effectue un commit après la migration. Les éventuels imports de la version précédente, stockés uniquement dans le navigateur, ne sont plus affichés. Pour les garder, récupère les PDF originaux puis ajoute-les au dépôt.

## 🛠️ Technologies

| Technologie | Rôle |
|---|---|
| HTML, CSS, JavaScript | Interface, recherche, favoris et lecteur PDF. |
| Python et PyMuPDF | Catalogue et génération des aperçus. |
| GitHub Actions | Publication automatique. |
| GitHub Pages | Hébergement statique. |

## Structure (dossiers techniques)

```text
brochure/
├── .github/
│   ├── scripts/build.py
│   └── workflows/pages.yml
├── brochures/              # Seul dossier où déposer les PDF
├── index.html
├── style.css
├── script.js
├── .gitignore
└── README.md
```

Le dossier technique `.github/` sert uniquement à l'automatisation. Les aperçus et le fichier JSON sont générés automatiquement ; aucun dossier de couvertures n'est à gérer manuellement.

## Test local

Avec Python 3.10+ :

```bash
python -m pip install PyMuPDF==1.26.6
python .github/scripts/build.py _site
python -m http.server 8000 --directory _site
```

Puis ouvrir http://localhost:8000.

## Dépannage

- **PDF absent :** vérifier qu'il se trouve directement dans `brochures/` (pas dans un sous-dossier), et que le workflow est terminé.
- **Catalogue indisponible :** vérifier que GitHub Actions est la source Pages et que la publication a réussi.
- **Aperçu absent :** le PDF peut être illisible ou protégé. Le lien du fichier reste disponible.
- **Lecteur incompatible :** utiliser **Ouvrir le PDF** ou le téléchargement.

