# Portfolio John Doe (HTML/CSS/Bootstrap) + App React

Ce projet est mon portfolio personnel.  
Il est développé en **HTML/CSS/Bootstrap** avec, en complément, une petite application **React**.

---

## Lancer le site statique

Pour afficher le site, j’ouvre simplement :

- le fichier `index.html` dans le navigateur  
  **ou**
- le dossier du projet avec une extension locale (par exemple Live Server dans VS Code).

---

## Lancer l’app React (optionnel)

L’application React se trouve dans le dossier `react-app`.  
Pour la lancer, j’utilise les commandes suivantes :

```bash
cd react-app
npm install
npm run dev

Puis ouvrez l'URL locale affichée par Vite.

## Pages incluses
Mon portfolio contient les pages suivantes :

Accueil

Services

Réalisations

Blog (plusieurs extraits)

Contact (formulaire requis + carte)

Mentions légales (présentées sous forme d’accordéon)

Pour le référencement :

le fichier public/robots.txt bloque l’indexation des mentions légales

le fichier public/sitemap.xml liste les pages principales du site

## Accessibilité & SEO
J’ai appliqué quelques bonnes pratiques d’accessibilité et de SEO :

titres structurés (h1, h2, etc.)

attribut alt sur les images

meta description sur les pages

liens vers les réseaux en rel="nofollow"

balise noindex sur la page des mentions légales

## W3C
 Je valide le HTML et le CSS avec les validateurs W3C.Les captures d’écran des validations sont placées dans le dossier `docs/validations/`.
