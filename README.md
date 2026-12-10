# FONTE Playlists — application mobile

Bibliothèque de 216 exercices pour ta home gym et playlists de séances (supersets, dropsets), exportées vers FONTE.
Tout reste dans ton téléphone : pas de compte, pas de serveur, ça marche sans connexion.

## Contenu du dossier (9 fichiers)

| Fichier | Rôle |
|---|---|
| `index.html` | l'appli |
| `sw.js` | fonctionnement hors connexion et mises à jour |
| `manifest.webmanifest` | nom, icônes, installation |
| `icon-192.png`, `icon-512.png`, `icon-maskable.png`, `apple-touch-icon.png`, `favicon-32.png` | icônes |
| `README.md` | ce mode d'emploi |

## 1. Mettre en ligne (GitHub Pages, gratuit)

Remplace `TON-PSEUDO` par ton nom d'utilisateur GitHub.

1. Sur github.com : **+ → New repository**, nom `fonte-playlists`, visibilité **Public** → **Create repository**.
2. Dans le dépôt : **Add file → Upload files**. Sélectionne les **9 fichiers** (pas le dossier), puis **Commit changes**. `index.html` doit être à la racine du dépôt.
3. Ouvre **Settings → Pages**. Sur téléphone, passe le navigateur en « version ordinateur » ou ouvre directement `https://github.com/TON-PSEUDO/fonte-playlists/settings/pages`.
4. Source : **Deploy from a branch**, branche **main**, dossier **/ (root)** → **Save**.
5. Une à deux minutes plus tard, l'appli est en ligne : `https://TON-PSEUDO.github.io/fonte-playlists/`

FONTE et FONTE Playlists peuvent vivre sur le même compte GitHub : FONTE à `/fonte/`, Playlists à `/fonte-playlists/`. Leurs stockages et leurs caches sont séparés, l'une n'efface jamais les données de l'autre.

## 2. Installer sur le téléphone

- **Android (Chrome)** : ouvre l'adresse, menu **⋮ → Installer l'application** (ou **Ajouter à l'écran d'accueil**).
- **iPhone (Safari)** : bouton **Partager → Sur l'écran d'accueil → Ajouter**.

Ouvre ensuite toujours l'appli depuis son icône. Sur iPhone, l'appli installée a son propre stockage, séparé de Safari : importe ta sauvegarde depuis l'appli installée.

## 3. Récupérer tes playlists actuelles

Onglet **Données → Importer une sauvegarde**, puis choisis `mes-playlists-sauvegarde-2026-12-10.json`.
Le même bouton existe dans la note d'accueil de l'onglet Playlist (« Restaurer mes playlists »).

## 4. Envoyer une séance dans FONTE

Onglet Playlist : **Télécharger « … »** (une séance) ou **Programme complet** (toutes les playlists).
Dans FONTE : **Données → Importer un programme**, puis choisis le fichier. Supersets et dropsets arrivent prêts à l'emploi.

## Sauvegardes

Les playlists sont gardées par le navigateur du téléphone. Elles disparaissent si tu effaces les données du navigateur ou si tu désinstalles l'appli.
Exporte-les de temps en temps : **Données → Exporter mes playlists** (Drive, mail, Fichiers). Ce fichier sert aussi à changer de téléphone.
L'import accepte aussi un programme FONTE : chaque séance redevient une playlist.

## Mettre à jour l'appli

1. Remplace `index.html` dans le dépôt (**Add file → Upload files**).
2. Dans `sw.js`, augmente `VERSION` (par exemple `"1.0.0"` → `"1.0.1"`) et valide.
3. Au lancement suivant, le bandeau **Nouvelle version prête** apparaît : touche **Recharger**. Tes playlists sont conservées.

## Confidentialité

Le dépôt ne contient que le code et les icônes. Tes playlists ne sont jamais envoyées sur GitHub ni ailleurs.
Ne mets pas ton fichier de sauvegarde dans le dépôt : un dépôt public est visible par tout le monde.

## En cas de problème

- **Erreur 404** : le dépôt est-il public ? `index.html` est-il à la racine, et pas dans un sous-dossier ? Attends deux minutes après **Save**.
- **Pas d'option « Installer »** : l'adresse doit commencer par `https://`, dans Chrome (Android) ou Safari (iPhone).
- **« Mode aperçu » en haut à droite** : le navigateur refuse le stockage (navigation privée, fichier ouvert hors ligne). Ouvre l'adresse `https://` normale.
