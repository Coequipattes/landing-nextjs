# Co'équi'pattes — north-star de marque

Ce document guide **toutes** les décisions de design du site et des médias. En cas de doute sur un choix visuel : revenir ici.

## À qui on parle, dans quel état
Majoritairement des **maîtres qui vont confier leur animal et partir** — état émotionnel : **anxiété, culpabilité, instinct protecteur**. (Plus quelques cavaliers cherchant des cours.)

## Le seul sentiment à provoquer
> « Je peux lui confier mon animal les yeux fermés. »

**Confiance sereine. Chaleur + compétence.** On veut **rassurer, pas impressionner.**

## Mood
**Chaleureux · rassurant · doux · personnel/artisanal · soigné.**
Anti-mood : clinique, corporate, flashy, « startup tech », néon.

## Direction visuelle (DA fixée par Manon, 2026-12-30)
**Clair chaleureux.** Fond beige rosé, texte brun profond, **rose comme accent signature UNIQUE**. Lumineux, cocooning, artisanal — pas sombre/edgy.

| Rôle | Valeur | Usage |
| --- | --- | --- |
| Beige | `#f8ecea` (`--cream`) | fond du site |
| Rose | `#e85b79` (`--rose`) | logo, icônes, boutons, grands titres (≥ 24px) et décor : filets, contours, étoiles, cadres |
| Rose foncé | `#be2467` (`--rose-deep`, `--primary`) | petits textes roses, survol des boutons. Teinte tirée vers le fuchsia : assombrir `#e85b79` tel quel donne du rouge |

Rose choisi sur image le 2026-12-30, face à deux versions fluo (`#fc1a70`). Il passe sous le seuil AA sur les boutons (3,4:1 pour 4,5) et les grands titres (2,9:1 pour 3) : exception assumée, à ne pas étendre au petit texte.

> Anti-cliché : « crème + serif contrasté + terracotta » est le look AI par défaut n°1. On l'évite volontairement — pas de terracotta/caramel, le rose porte seul l'accent, et la typo est choisie caractérielle (voir ci-dessous).

## Principes de design (dérivés du mood)
- **Motion** : calme, jamais brusque. *Un mouvement brusque = anxiété ; un mouvement doux = réassurance.* Hover = couleur/opacité douce, transitions 150-200ms, **zéro saut/scale/rotation/glow néon**.
- **Couleur** : le rose = tendresse/soin, pas un néon qui crie. Le fond clair porte la lumière et la douceur.
- **Typo** (DA de Manon) : **DM Serif Display** (titres ; une seule graisse, ne pas y mettre `font-bold` ni `font-semibold`), **Inter** (texte courant).
- **Manuscrit = la vraie écriture de Manon**, à la place de la police Breathing (licence web payante). Ce sont des dessins, pas une police : composant `Handwriting`, tracés dans `apps/web/src/content/handwriting.ts`. Mots disponibles : « Manon », « Bonjour, je suis », « Ah mince… », « à Vannes ». Tout nouveau mot doit être écrit par Manon puis tracé ; ne pas imiter son écriture avec une police.
- **Photos** : Manon avec les animaux — preuve d'humanité et de proximité.
- **Voix** : « je », première personne, chaleureuse.

## Test d'une décision
« Est-ce que ça **rassure et réchauffe**, ou est-ce que ça **crie/impressionne** ? » → on garde ce qui rassure.
