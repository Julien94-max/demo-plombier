# AquaPro Ain — Site démo plombier (HTML / CSS / JS)

Site vitrine **premium, multi-pages, 100 % statique** (aucune dépendance, aucun build).
Pensé comme **démonstration à montrer aux plombiers** pour vendre une prestation de site web.

---

## 📁 Structure des fichiers

```
index.html            → Accueil
services.html         → Services + tarifs
realisations.html     → Avant/après + galerie chantiers
a-propos.html         → Histoire, équipe, valeurs
contact.html          → Formulaire + infos + zones
mentions-legales.html → Mentions légales / RGPD / CGV
404.html              → Page d'erreur personnalisée
robots.txt / sitemap.xml → SEO technique
assets/css/style.css  → Tout le design (1 seul fichier)
assets/js/script.js   → Toutes les interactions (1 seul fichier)
```

## 🎨 Ce qui est déjà inclus (niveau site à 10 000 €)

- Direction artistique **bleu eau & cyan** avec dégradés, blobs animés et vagues SVG
- Navbar transparente → solide au scroll, menu mobile plein écran
- Hero animé, compteurs animés, animations au scroll (reveal)
- Carrousel témoignages, **slider avant/après interactif**, accordéon FAQ
- Barre d'appel sticky mobile, bouton WhatsApp, toasts de preuve sociale, pop-up offre
- Grille tarifaire avec ancrage de prix, formulaire avec validation
- **SEO** : balises title/meta uniques par page, Open Graph, **données structurées JSON-LD (Plumber)**, sitemap, robots
- 100 % **responsive** + `prefers-reduced-motion` respecté
- **Sécurité visuelle** : si une image externe ne charge pas, un dégradé propre prend le relais (jamais d'image cassée)

---

## ✏️ À personnaliser avant mise en ligne (rechercher / remplacer)

| Élément | Valeur démo à remplacer |
|--------|--------------------------|
| Nom | `AquaPro Ain` |
| Téléphone affiché | `04 74 45 18 90` |
| Téléphone liens | `+33474451890` (et `33474451890` pour WhatsApp) |
| E-mail | `contact@aquapro-ain.fr` |
| Adresse | `14 avenue Alsace-Lorraine, 01000 Bourg-en-Bresse` |
| SIRET | `000 000 000 00000` |
| Domaine | `aquapro-ain.fr` (canonical, OG, sitemap, robots) |

> Astuce : un simple « Rechercher / Remplacer dans tous les fichiers » suffit pour la plupart.

### Photos
Les visuels pointent vers Unsplash (gratuit) avec repli automatique en dégradé.
Pour un rendu pro définitif, remplace les `src` par les **vraies photos du plombier** (chantiers, équipe, avant/après).

### Formulaire de contact
Le formulaire est en mode démo (affiche un message de succès). Pour le rendre fonctionnel :
- branche-le sur **Formspree**, **Web3Forms** ou un script PHP côté Hostinger,
- ou connecte-le à Systeme.io / un CRM.

---

## 🚀 Déploiement sur Hostinger

1. Ouvre le **Gestionnaire de fichiers** Hostinger → dossier `public_html`.
2. Glisse **tout le contenu** de ce dossier (y compris `assets/`).
3. C'est en ligne. Aucune base de données, aucun PHP requis.
4. Active le **HTTPS** (SSL gratuit Hostinger) et soumets `sitemap.xml` dans Google Search Console.

---

*Site de démonstration — entreprise fictive. Conçu pour convertir le prospect plombier en client.*
