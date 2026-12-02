# DARKTRACE OSINT — Projet complet

Version propre, statique et compatible GitHub Pages.

## Contenu
- `index.html` — accueil et recherche par pseudo
- `results.html` — résultats Username Search avec liens de plateformes\n- `name-results.html` — recherches externes Name Search (nom + prénom + ville/région facultative)
- `identity-search.html` — fiche de sources professionnelles publiques ou autorisées
- `guide.html` — guide de vérification responsable
- `style.css` — style responsive noir/rouge
- `app.js` — navigation, liens de profils, fiche locale et export JSON
- `favicon.svg` — icône du site
- `404.html` — page d'erreur GitHub Pages
- `robots.txt` — fichier d'indexation de base

## Installation / remplacement sur GitHub
1. Télécharge puis décompresse `DARKTRACE_OSINT_COMPLETE.zip`.
2. Ouvre ton dépôt GitHub `DarkeTrace`.
3. Clique **Add file → Upload files**.
4. Glisse tous les fichiers contenus dans le dossier `DARKTRACE_OSINT_COMPLETE` à la racine du dépôt (pas le dossier parent).
5. Si GitHub demande de remplacer les fichiers existants, confirme.
6. Clique **Commit changes**.
7. Dans **Settings → Pages**, vérifie que la source est `Deploy from a branch`, branche `main`, dossier `/ (root)`.
8. Attends que le déploiement GitHub Pages affiche un statut réussi, puis recharge le site avec Cmd+Shift+R.

## Fonctionnalités et limites
- La recherche par pseudo construit des liens vers des profils ou recherches publics. Elle ne confirme pas automatiquement l'existence d'un compte.\n- Name Search ouvre plusieurs recherches web publiques et professionnelles à partir du nom/prénom et d'une zone facultative. Ce n'est pas un moteur de dossiers personnels et il ne collecte pas de données privées.
- Identity Search organise des informations professionnelles publiques ou fournies avec autorisation, et les URL sources.
- L'aperçu et l'export JSON sont générés dans le navigateur. Aucun serveur ou base de données n'est utilisé.
- Le projet ne cherche pas à identifier une personne privée ni à collecter des données sensibles (adresse privée, date de naissance, téléphone privé, e-mail privé, IP, NIR, données bancaires ou localisation personnelle).

## Test local
Ouvre `index.html` dans ton navigateur. La recherche par pseudo ouvre `results.html` et le formulaire Identity Search permet de créer un aperçu puis d'exporter un JSON.
