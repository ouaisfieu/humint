# ROHUM — Le renseignement humain, sans fantasme

Site statique francophone, sourcé et critique sur le renseignement d’origine humaine (HUMINT / ROHUM).

En ligne : https://ouaisfieu.github.io/humint/

## Stack

- [Astro](https://astro.build/) + [Starlight](https://starlight.astro.build/) (site statique, recherche plein texte Pagefind intégrée)
- Contenu en Markdown dans `src/content/docs/`
- Déploiement automatique sur GitHub Pages à chaque push sur `main` (`.github/workflows/deploy.yml`)

## Travailler en local

```bash
npm ci
npm run dev      # http://localhost:4321/humint/
npm run build    # génère dist/
npm run preview
```

## Structure

```
src/content/docs/
├── index.mdx              Accueil
├── a-propos/              Charte éditoriale, méthode, historiographie
├── comprendre/            Définitions, sources, recrutement, cotation, entretien, contre-espionnage
├── histoire/              Des origines à 1945, guerre froide, après 2001, contrôle social
├── acteurs/               Panorama, France, Belgique/Bruxelles, hors Occident, privé
├── droit-ethique/         Cadre juridique, sources policières, devoir de protection, éthique
├── mutations/             Surveillance et IA, recrutement en ligne, Russie/Ukraine, Israël/Iran
└── ressources/            Reconnaître une approche, femmes, fiction, études de cas, glossaire, bibliographie
```

La navigation latérale est définie dans `astro.config.mjs`. Pour ajouter une page : créer le fichier `.md`, puis l’ajouter à la section correspondante de `sidebar`.

## Règles éditoriales

Voir la page [Charte éditoriale et méthode](src/content/docs/a-propos/charte.md). En résumé : pas de mode d’emploi opérationnel, chaque page se termine par ses sources, les sources primaires sont privilégiées, les procédures en cours sont signalées comme telles.

Liens internes : utiliser des liens **relatifs** (`../page/`, `../../section/page/`) pour rester compatible avec le préfixe `/humint/` et un éventuel domaine personnalisé.

## Domaine personnalisé

Dans `astro.config.mjs`, remplacer `site` par le domaine et supprimer `base`, puis ajouter un fichier `public/CNAME`.

## Licence

Textes sous licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.fr), sauf mention contraire. Code sous licence MIT.
