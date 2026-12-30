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
| Rose fluo | `#fc1a70` (`--rose`) | grands textes (≥ 24px) et décor : filets, contours, étoiles, cadres |
| Rose vif | `#cb0051` (`--rose-deep`, `--primary`) | petits textes roses et fond des boutons |

Manon avait d'abord donné `#e85b79`, puis demandé un rose « plus fluo » (2026-12-30). Le fluo fait 3,3:1 sur le beige et 3,8:1 sur blanc : assez pour un grand titre (3:1), pas pour du petit texte ni un libellé de bouton (4,5:1), d'où le rose vif. Le logo et la carte de visite gardent `#e85b79`.

> Anti-cliché : « crème + serif contrasté + terracotta » est le look AI par défaut n°1. On l'évite volontairement — pas de terracotta/caramel, le rose porte seul l'accent, et la typo est choisie caractérielle (voir ci-dessous).

## Principes de design (dérivés du mood)
- **Motion** : calme, jamais brusque. *Un mouvement brusque = anxiété ; un mouvement doux = réassurance.* Hover = couleur/opacité douce, transitions 150-200ms, **zéro saut/scale/rotation/glow néon**.
- **Couleur** : le rose = tendresse/soin, pas un néon qui crie. Le fond clair porte la lumière et la douceur.
- **Typo** (DA de Manon) : **Breathing** (la plus grande : signature « Manon » du hero, petits mots manuscrits), **DM Serif Display** (titres ; une seule graisse, ne pas y mettre `font-bold` ni `font-semibold`), **Inter** (texte courant).
- **Breathing n'est pas encore sur le site** : les versions gratuites sont réservées à l'usage personnel, il faut une licence web. **Caveat** la remplace en attendant. Une fois le fichier woff2 obtenu : l'ajouter en `@font-face`, le mettre en tête de `--font-script` (`apps/web/src/styles.css`) et le précharger dans `__root.tsx` à la place de Caveat.
- **Photos** : Manon avec les animaux — preuve d'humanité et de proximité.
- **Voix** : « je », première personne, chaleureuse.

## Test d'une décision
« Est-ce que ça **rassure et réchauffe**, ou est-ce que ça **crie/impressionne** ? » → on garde ce qui rassure.
