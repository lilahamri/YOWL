# Prioritization Matrix – MVP de l’application de rencontre

## Aperçu du document

Ce document présente la méthode de priorisation utilisée pour définir les fonctionnalités du MVP de notre application de rencontre.  
L’objectif est de justifier de manière claire et structurée les choix réalisés, en lien direct avec :
- le benchmark des applications existantes (`benchmark.md`),
- les interviews utilisateurs (`interview.md`),
- le problème identifié (`problem_statement.md`),
- et les objectifs et contraintes du projet (`objectives_constraints.md`).

La priorisation permet de se concentrer sur l’essentiel et d’éviter une surcharge fonctionnelle dès les premières versions du produit.

---

## Méthode de priorisation choisie

Nous avons choisi d’utiliser la méthode **MoSCoW** pour prioriser les fonctionnalités.

Cette méthode classe les fonctionnalités en quatre catégories :
- **Must have** : indispensables au fonctionnement du MVP.
- **Should have** : importantes, mais non bloquantes pour une première version.
- **Could have** : intéressantes, mais optionnelles.
- **Won’t have (for now)** : volontairement exclues du MVP.

### Pourquoi MoSCoW ?

Le projet est actuellement en phase de conception et repose sur des données qualitatives :
- retours utilisateurs,
- frustrations exprimées,
- observations issues du benchmark.

Nous ne disposons pas encore de données chiffrées suffisantes pour appliquer une méthode comme RICE de manière fiable.  
MoSCoW est donc plus adaptée car elle permet de :
- prioriser rapidement,
- rester aligné avec les besoins utilisateurs,
- définir un MVP clair, cohérent et réalisable.

---

## Matrice de priorisation (MoSCoW)

### Must Have – Indispensable pour le MVP

Ces fonctionnalités répondent directement au problème principal identifié : éviter les incompatibilités et la perte de temps.

- Choix des **critères de refus** dès l’inscription.
- Système de **swipe classique** (like / dislike).
- Matching basé sur l’exclusion des profils incompatibles.
- Consultation des profils compatibles uniquement.
- Messagerie après match.
- Onboarding simple expliquant le concept de refus.

---

### Should Have – Important mais non bloquant

Ces fonctionnalités améliorent l’expérience, mais ne sont pas indispensables au lancement.

- Envoi de messages avant match (limité à 5).
- Filtres secondaires (distance, âge).
- Indication claire des intentions relationnelles.
- Notifications de match et de message.

---

### Could Have – Bonus

Fonctionnalités intéressantes mais non prioritaires pour le MVP.

- Suggestions de profils basées sur l’historique.
- Mise en avant de profils récents.
- Badges ou labels de comportement.
- Mode premium avec options avancées.

---

### Won’t Have (for now) – Hors périmètre MVP

Fonctionnalités volontairement mises de côté pour rester concentré sur l’essentiel.

- Appels audio / vidéo intégrés.
- Algorithme complexe basé sur l’IA.
- Réseau social interne.
- Événements ou sorties organisées par l’app.

---

## Justification des choix

La priorisation reflète directement les enseignements tirés des interviews utilisateurs :
- frustration liée aux mauvaises surprises après match,
- perte de temps à discuter avec des profils incompatibles,
- manque de clarté sur les intentions et comportements.

Le MVP se concentre donc sur :
- la clarté dès le départ,
- la réduction des frictions,
- et l’efficacité du matching.

Les fonctionnalités secondaires pourront être ajoutées dans des itérations futures, une fois le concept validé par les utilisateurs.

---

## Lien avec la suite du projet

Cette matrice de priorisation sert de base pour :
- la conception du prototype,
- les tests utilisateurs (`test_protocol.md`, `feedback_summary.md`),
- et l’implémentation du MVP dans le dossier `/mvp/`.

Elle garantit une cohérence entre la recherche utilisateur, la conception et le développement du produit.

---

## Conclusion

La méthode MoSCoW nous a permis de faire des choix clairs et justifiés pour définir un MVP réaliste, centré sur un problème utilisateur précis.

Cette priorisation assure que la première version de l’application répond à un besoin réel, sans complexité inutile, tout en laissant de la place à des évolutions futures.

---
