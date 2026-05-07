# Problem Statement  
## Application de rencontre basée sur les refus

---

## Aperçu du projet

Ce document a pour but de définir clairement le **problème principal** auquel notre projet d’application de rencontre cherche à répondre.  
Il s’inscrit dans la continuité du travail réalisé lors du benchmark (`benchmark.md`) et des interviews utilisateurs (`interview.md`).

L’objectif est de poser une base claire avant la phase de conception, afin de s’assurer que la solution imaginée répond à un vrai besoin utilisateur.

---

## Contexte du projet

Les applications de rencontre font aujourd’hui partie du quotidien, en particulier chez les jeunes adultes.  
Elles promettent de faciliter les rencontres grâce à des systèmes simples comme le swipe, le like ou le match.

Cependant, comme nous l’avons observé dans le benchmark et confirmé lors des interviews, la majorité de ces applications reposent sur une même logique :

    elles demandent à l’utilisateur ce qu’il aime, ce qu’il cherche ou ce qu’il souhaite chez l’autre.

Même si ce fonctionnement est efficace à première vue, il montre rapidement ses limites dans l’expérience réelle des utilisateurs.

---

## Problème observé

Sur les applications de rencontre, les utilisateurs se retrouvent très souvent face à des profils qui ne leur correspondent pas.

Ces incompatibilités peuvent concerner :
- la personnalité,
- les comportements,
- les valeurs,
- ou les intentions.

Le problème, c’est que ces différences sont généralement découvertes trop tard :
- après un match,
- après plusieurs messages,
- parfois même après une rencontre.

Cela entraîne :
- une perte de temps,
- de la frustration,
- une fatigue mentale liée au tri constant des profils,
- et parfois l’abandon de l’application.

Malgré cela, les applications actuelles offrent très peu de moyens pour exprimer clairement **ce que l’on ne veut pas**.

---

## Constats issus du benchmark

L’analyse des applications existantes (Tinder, Fruitz, Bumble,Hinge, happn) met en évidence plusieurs points communs :

- Les apps misent beaucoup sur la rapidité et le visuel.
- Les critères proposés sont majoritairement positifs (likes, centres d’intérêt, intentions).
- Le refus se fait de manière implicite, souvent par un simple swipe.
- Les incompatibilités importantes sont découvertes trop tard dans le parcours.

Même les applications qui proposent plus de profondeur ne permettent pas vraiment de filtrer en amont les traits ou comportements non souhaités.

---

## Constats issus des interviews utilisateurs

Les interviews réalisées ont permis de confirmer ces observations avec des retours concrets :

- Les utilisateurs savent généralement très bien ce qu’ils ne veulent pas.
- Beaucoup ont déjà arrêté une discussion à cause d’un trait découvert trop tard.
- Les frustrations sont souvent liées à des incompatibilités évitables.
- Il existe un réel besoin de plus de clarté dès le début.

On observe donc un décalage entre :
- l’expérience vécue par les utilisateurs,
- et les outils que les applications mettent à leur disposition.

---

## Problème utilisateur central

**Comment permettre aux utilisateurs d’éviter dès le départ des rencontres incompatibles, alors que les applications de rencontre actuelles ne leur permettent pas d’exprimer clairement ce qu’ils ne veulent pas ?**

Aujourd’hui, les utilisateurs doivent :
- multiplier les échanges inutiles,
- faire un tri constant et fatigant,
- découvrir des incompatibilités trop tard.

Le problème ne vient pas du manque de profils, mais du manque de filtres basés sur les limites personnelles.

---

## Opportunité de différenciation

À partir de ce constat, une opportunité claire se dégage :  
repenser l’expérience de rencontre en partant des refus plutôt que des désirs.

Au lieu de demander :
> « Qu’est-ce que tu veux ? »

Notre projet propose de commencer par :
> « Qu’est-ce que tu ne veux pas ? »

Cette logique inversée permet :
- d’anticiper les incompatibilités,
- de réduire les matchs non pertinents,
- de rendre l’expérience plus honnête,
- et de mieux respecter le temps des utilisateurs.

---

## Formulation du problem statement

Les utilisateurs d’applications de rencontre perdent du temps et de l’énergie à interagir avec des profils incompatibles, car les applications actuelles ne leur permettent pas d’exprimer clairement et dès le départ ce qu’ils ne veulent pas chez une personne.

Notre projet vise à répondre à ce problème en proposant une approche centrée sur l’exclusion des incompatibilités dès les premières étapes du parcours utilisateur.

---

## Lien avec la suite du projet

Ce problem statement sert de base pour :
- définir les objectifs et contraintes du produit (`objectives_constraints.md`),
- guider la conception du parcours utilisateur,
- orienter les choix de fonctionnalités,
- assurer la cohérence globale du projet.

Il sera utilisé comme référence tout au long de la phase de design.

---

## Conclusion

Ce travail met en évidence une limite importante des applications de rencontre actuelles.

En se concentrant presque uniquement sur ce que les utilisateurs veulent, elles oublient une dimension essentielle : ce qu’ils ne veulent pas.

Ce problem statement synthétise les enseignements du benchmark et des interviews. Il constitue la référence pour la définition des objectifs et contraintes (objectives_constraints.md) et guide toutes les décisions de conception à venir, en garantissant que le projet reste centré sur les besoins réels des utilisateurs.

Notre projet s’inscrit dans cette faille en proposant une nouvelle manière d’aborder la rencontre, plus simple, plus claire et plus alignée avec la réalité des utilisateurs.

---
