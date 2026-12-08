// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Site publié sur GitHub Pages : https://ouaisfieu.github.io/humint/
// En cas de domaine personnalisé, remplacer `site` et supprimer `base`.
export default defineConfig({
	site: 'https://ouaisfieu.github.io',
	base: '/humint',
	trailingSlash: 'always',
	integrations: [
		starlight({
			title: 'ROHUM — Le renseignement humain',
			description:
				"Ressource francophone, sourcée et critique sur le renseignement d'origine humaine (HUMINT / ROHUM) : définitions, histoire, acteurs, droit, éthique et mutations 2022-2026.",
			defaultLocale: 'root',
			locales: {
				root: { label: 'Français', lang: 'fr' },
			},
			lastUpdated: true,
			customCss: ['./src/styles/custom.css'],
			social: [
				{ icon: 'github', label: 'Dépôt GitHub', href: 'https://github.com/ouaisfieu/humint' },
			],
			sidebar: [
				{
					label: 'À propos',
					items: [
						{ label: 'Charte éditoriale et méthode', slug: 'a-propos/charte' },
						{ label: 'Comment sait-on ce qu’on sait ?', slug: 'a-propos/comment-savoir' },
					],
				},
				{
					label: 'Comprendre',
					items: [
						{ label: 'Définitions et place dans le cycle', slug: 'comprendre/definitions' },
						{ label: 'Sources, missions, couvertures', slug: 'comprendre/sources' },
						{ label: 'Pourquoi coopère-t-on ?', slug: 'comprendre/recrutement' },
						{ label: 'Évaluer une source', slug: 'comprendre/evaluation' },
						{ label: 'L’entretien non coercitif', slug: 'comprendre/entretien' },
						{ label: 'Contre-espionnage et menace interne', slug: 'comprendre/contre-espionnage' },
					],
				},
				{
					label: 'Histoire',
					items: [
						{ label: 'Des origines à 1945', slug: 'histoire/origines-1945' },
						{ label: 'La guerre froide', slug: 'histoire/guerre-froide' },
						{ label: 'Après le 11-Septembre', slug: 'histoire/apres-2001' },
						{ label: 'Informer sur sa propre population', slug: 'histoire/controle-social' },
					],
				},
				{
					label: 'Acteurs',
					items: [
						{ label: 'Panorama des services', slug: 'acteurs/panorama' },
						{ label: 'France', slug: 'acteurs/france' },
						{ label: 'Belgique et Bruxelles', slug: 'acteurs/belgique-bruxelles' },
						{ label: 'Au-delà du prisme occidental', slug: 'acteurs/hors-occident' },
						{ label: 'Le renseignement humain à louer', slug: 'acteurs/prive' },
					],
				},
				{
					label: 'Droit et éthique',
					items: [
						{ label: 'Cadre juridique comparé', slug: 'droit-ethique/cadre-juridique' },
						{ label: 'Indicateurs, infiltrés, provocation', slug: 'droit-ethique/sources-policieres' },
						{ label: 'Le devoir de protection', slug: 'droit-ethique/devoir-de-protection' },
						{ label: 'Débats éthiques', slug: 'droit-ethique/ethique' },
					],
				},
				{
					label: 'Mutations 2022-2026',
					items: [
						{ label: 'Surveillance ubiquitaire et IA', slug: 'mutations/surveillance-ia' },
						{ label: 'Recruter en ligne', slug: 'mutations/recrutement-en-ligne' },
						{ label: 'Russie, Ukraine : agents jetables', slug: 'mutations/russie-ukraine' },
						{ label: 'Israël–Iran : la guerre des agents', slug: 'mutations/israel-iran' },
					],
				},
				{
					label: 'Ressources',
					items: [
						{ label: 'Reconnaître une approche', slug: 'ressources/reconnaitre-une-approche' },
						{ label: 'Les femmes du renseignement humain', slug: 'ressources/femmes' },
						{ label: 'Fiction et réalité', slug: 'ressources/fiction' },
						{ label: 'Index des études de cas', slug: 'ressources/etudes-de-cas' },
						{ label: 'Glossaire', slug: 'ressources/glossaire' },
						{ label: 'Bibliographie commentée', slug: 'ressources/bibliographie' },
					],
				},
			],
		}),
	],
});
