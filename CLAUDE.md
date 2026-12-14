# Tapivi · CLAUDE.md

Tapivi vend des **invitations numériques animées** (mariage, nikah, dot, fiançailles, baptême…).
Le dépôt contient la **vitrine** (site de présentation + commande via WhatsApp) et les **modèles de démo**
que les clients ouvrent depuis la vitrine. Langue principale : français ; la vitrine bascule aussi en anglais.

## Démarrer sur une nouvelle machine

Site 100 % statique : HTML, CSS et JavaScript « vanilla ». Pas de `npm install`, pas de build, pas de framework.

```powershell
git clone https://github.com/ALLOMOH/tapivi.git
cd tapivi
python -m http.server 8000
```

Puis ouvrir http://localhost:8000. Passer par un serveur local, pas par `file://` : la vitrine charge les démos
dans une iframe via `modeles/<slug>/` (index de dossier) et l'audio a besoin d'un vrai serveur.

- Outils Python facultatifs (seulement pour régénérer des images) : Python 3, et `pip install fonttools` pour le logo.
- `tools/make_demos.py` est **volontairement hors Git** (`.gitignore`) : il contient de vraies données clients.
  Il n'existe pas après un clone ; le copier à la main depuis l'ancienne machine si besoin, ne jamais le committer.
- Mise en ligne : GitHub Pages sert la branche `main`, racine `/` (fichier `.nojekyll` présent).
  Un push sur `main` met le site à jour sur https://allomoh.github.io/tapivi/ en une minute environ.

## Arborescence

```
index.html              Vitrine (une seule page : héros, modèles, formules, commande, FAQ)
confidentialite.html    Page confidentialité (texte qui apparaît avec du son)
assets/
  js/main.js            Toute la logique de la vitrine : CONFIG, MODELS, traductions, visionneuse, formulaire
  js/loader.js          Intro de chargement (logo animé + sons), expose window.TV_READY
  js/legal.js           Animation de la page confidentialité
  css/style.css         Styles de la vitrine ; css/legal.css pour la confidentialité
  brand/                Logo, icônes, favicon (générés, voir plus bas)
  img/                  Photos IA (personnes fictives), en .jpg + .webp
  audio/                Musique d'ambiance + sfx/ de l'intro
  og.jpg                Image de partage (réseaux sociaux), aussi utilisée par les démos
modeles/<slug>/         Un modèle = un mini-site autonome (voir ci-dessous)
tools/couple_svg.py     Génère l'illustration couple.svg d'un modèle
tools/make_logo.py      Génère les fichiers du logo
```

## La vitrine (`assets/js/main.js`)

Tout ce qui se modifie souvent est en haut du fichier :

- `CONFIG.whatsapp` : numéro en format international, chiffres seulement.
- `CONFIG.prices` : prix « dès » en FCFA (`essentiel`, `premium`, `prestige`, options `code` et `domain`).
- `EVENTS` : types d'événements (FR / EN).
- `MODELS` : la liste des modèles affichés en cartes, dans la liste déroulante du formulaire et dans la visionneuse.
- `I18N.en` : textes anglais. Le français est écrit directement dans `index.html` (attributs `data-i18n`,
  `data-i18n-alt`, `data-i18n-aria`). Les textes français générés en JS sont dans `FR_EXTRA`.
  Toute nouvelle clé `data-i18n` doit avoir sa traduction dans `I18N.en`.
- Le formulaire ne stocke rien : il compose un message et ouvre WhatsApp (`wa.me`).

## Les modèles (`modeles/<slug>/`)

| slug | nom | langue | événement |
|---|---|---|---|
| `lanternes` | Nuit de Lanternes | EN | Nikah, programme sur 3 jours |
| `velours-bordeaux` | Velours Bordeaux | FR | Mariage musulman, frise du programme |
| `kente-royal` | Kente Royal | FR | Dot / mariage coutumier |
| `terre-cuite` | Terre Cuite | FR | Fiançailles / coutumier |
| `rose-ecarlate` | Rose Écarlate | FR | Mariage, carte unique (structure à part, voir ci-dessous) |

Chaque modèle est **indépendant** : il ne charge rien de `assets/` à la racine (sauf l'URL absolue de `og.jpg`),
pour pouvoir être livré seul à un client (option « code source »). Structure identique pour tous :

```
modeles/<slug>/
  index.html               Contenu : noms, date, lieu, programme. <body class="is-locked"> jusqu'à l'ouverture
  css/style.css            Styles propres au modèle (polices Google Fonts propres au modèle)
  js/main.js               Comportements (commentaires dans la langue du modèle)
  assets/img/couple.svg    Illustration (générée par tools/couple_svg.py)
  assets/img/favicon.svg
  assets/audio/<titre>.mp3 Musique libre de droits
```

**Exception, `rose-ecarlate`** : une enveloppe puis une seule carte plein écran, sans défilement. Pas de compte à rebours,
d'agenda `.ics` ni de liens directs, et ses id sont différents (`#env`, `#carte`, `#musique`). Sa carte de vitrine utilise
`assets/img/couverture.webp` (champ `cover` dans `MODELS`) à la place de `couple.svg`.

Briques communes à retrouver dans chaque `index.html` / `main.js` (mêmes id, à garder) :

- `#intro` + `#envelope` : l'enveloppe à toucher ; son ouverture déverrouille la page et lance `#invite`.
- Liens directs (`#jour`, `#lieu`…) : on saute l'enveloppe.
- Compte à rebours : lit `data-date` (ISO, en UTC) sur la section de la date ; après la date, message de remerciement.
- Bouton « ajouter à l'agenda » : fichier `.ics` construit dans `main.js` (titre, lieu, UID à adapter).
- Partage (`navigator.share` ou copie du lien) et `#toast`.
- Musique : `<audio id="music" data-src="assets/audio/....mp3">` (vide = pas de musique), bouton `#musicBtn`,
  démarre à l'ouverture de l'enveloppe ou au premier geste.
- `prefers-reduced-motion` respecté partout.

### Créer un nouveau modèle

D'autres modèles vont être ajoutés : suivre cette procédure pour qu'ils s'intègrent sans surprise.

1. Copier le modèle le plus proche : `modeles/<existant>/` → `modeles/<nouveau-slug>/` (slug en minuscules, tirets).
2. Dans `index.html` : `<title>`, `meta description`, balises `og:*`, `lang`, noms, date, lieu, programme,
   `data-date`, initiales du sceau. **Tout doit être fictif** (noms, dates, numéros, adresses).
3. Dans `js/main.js` : textes du compte à rebours et du `.ics` (titre, lieu, UID, nom du fichier).
4. Couleurs et polices dans `css/style.css`.
5. Illustration : ajouter un preset dans `PRESETS` de `tools/couple_svg.py`, puis
   `python tools/couple_svg.py <slug> 880 980 modeles/<slug>/assets/img/couple.svg`
   (largeur et hauteur selon le cadrage voulu : les modèles existants vont de 608×1076 à 1040×864).
6. Musique libre de droits dans `assets/audio/`, et la créditer dans `README.md` (section Credits).
7. Déclarer le modèle dans `MODELS` (`assets/js/main.js`) : `slug`, `name`, `lang`, `bg` (dégradé de la carte),
   `env` / `seal` (couleurs de l'enveloppe et du sceau), `swatches`, `tags` et `desc` en `fr` et `en`.
   La carte affiche `modeles/<slug>/assets/img/couple.svg` : ce fichier doit exister,
   sauf si `cover` nomme une autre image du même dossier.
8. Raccourcis clavier : `main.js` limite les touches à `/^[1-5]$/` et `index.html` affiche `1–5` dans la barre
   d'état. Au-delà de 5 modèles, mettre à jour les deux (jusqu'à 9 touches possibles).
9. Monter le numéro de cache (`?v=`) des fichiers modifiés (voir ci-dessous), tester, committer, pousser.

## Conventions

- **Cache** : les CSS/JS sont appelés avec `?v=N` (ex. `assets/js/main.js?v=12`). Après une modification,
  incrémenter `N` dans le HTML qui les charge, sinon les visiteurs gardent l'ancienne version.
- **Logo** : ne pas éditer les SVG de `assets/brand/` à la main. Lancer
  `python tools/make_logo.py chemin/vers/Sora[wght].ttf` (police Sora variable, Google Fonts) : les fichiers sortent
  dans `tools/final/`, puis les copier dans `assets/brand/`.
- **Images** : fournir `.jpg` + `.webp` pour les photos de la vitrine.
- **Données** : aucune vraie donnée client dans le dépôt (noms, téléphones, dates réelles restent hors Git).
- **Droits** : tout le dépôt est sous « tous droits réservés » (`LICENSE`). Chaque ressource tierce
  (musique, sons, polices) doit être créditée dans `README.md`.
- **Mobile d'abord** : les invitations s'ouvrent surtout sur téléphone depuis WhatsApp. Tester à 390 px de large
  (la visionneuse de la vitrine affiche les démos à cette largeur) et sur un vrai téléphone pour le son :
  les navigateurs bloquent l'audio avant un vrai geste de l'utilisateur.
- **Messages de commit** : en anglais, courts, à l'impératif (voir `git log`).

## Vérifier avant de pousser

1. `python -m http.server 8000`, ouvrir la vitrine : intro, cartes des modèles, visionneuse (touches `1`–`5`, `Esc`),
   bascule de langue (`l`), formulaire qui ouvre WhatsApp avec le bon message.
2. Ouvrir chaque modèle modifié : enveloppe, musique, compte à rebours, `.ics`, partage.
3. Console du navigateur sans erreur.
