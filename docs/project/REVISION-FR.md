# Relecture de l’édition française

## Ce qui a changé

Des lecteurs de la première version devaient deviner ce que désignaient des termes comme « appartenance » ou « affectation de sonde ». La révision part du cas à résoudre. Elle indique les données disponibles, précise qui décide et explique comment vérifier le résultat.

| Passage | Version publiée dans e33910a | Proposition révisée |
| --- | --- | --- |
| [Simulation JSON](../../content/exercises.json) | « Vérifiez type et appartenance. » | « Les crochets indiquent que la valeur est une liste, même si elle ne contient qu’un élément. Vérifiez ensuite chaque identifiant dans le dossier. A4 existe, tandis que Z9 ne correspond à aucun événement. » |
| [Exercice DNS](../../content/fr/modules/m09/index.json) | « Une affectation de sonde relevée à 13 h 45 n’a pas d’heure de début. Quel effet sur un résultat de 13 h 42 ? » | « À 13 h 42, le résolveur DNS a renvoyé au poste une adresse IP pour le domaine demandé. À 13 h 45, l’inventaire indique qu’il sert de sonde autorisée, sans préciser depuis quand. Que faire du résultat de 13 h 42 ? » |
| [Mémoire d’un modèle](../../content/fr/modules/m07/m07-l02.md) | « Une architecture à mémoire unifiée partage une réserve, à ne pas compter deux fois. » | « Sur une machine à mémoire unifiée, les deux processeurs partagent la même réserve. Comptez-la une seule fois. » |

La comparaison avec `e33910a` porte sur 12 modules, 59 leçons, leurs objectifs, 189 énoncés, 541 explications et 89 définitions. Chaque texte de ces catégories a changé, même en ignorant les variations d’espacement. Sur 541 options, 468 ont été reformulées. Des options courtes comme « Oui » restent utilisables. Les 19 simulations, les 6 parcours, les 11 compétences, les libellés de badges, les deux fiches du projet et l’interface ont aussi fait l’objet d’une relecture.

## Organisation de la relecture

Trois agents ont chacun repris quatre modules. Ils ont ensuite comparé des extraits d’un autre groupe avec l’anglais.

| Groupe de rédaction | Échantillon de contrôle croisé |
| --- | --- |
| Modules 1 à 4 | Ateliers des modules 9 à 11 et dernière leçon du projet, leurs questions et les quatre quiz de module |
| Modules 5 à 8 | Cinq leçons des modules 1 à 3, leurs quiz de module et des simulations couvrant notamment les droits d’accès et les preuves |
| Modules 9 à 12 | Les 60 énoncés des modules 5 à 8 et leurs bonnes réponses, quatre leçons et les 11 questions finales |

La coordination a repris les textes partagés, les simulations, les messages d’erreur et de correction, puis intégré les remarques croisées. Par exemple, la simulation de tri distingue désormais le numéro du message manqué du nombre de messages. Les exercices sur les outils précisent qui autorise la lecture et ce que le serveur doit vérifier.

Les identifiants, les durées, les références des leçons, les blocs de code et les clés de réponse ont été comparés à la version précédente. Les textes en anglais et les mécanismes de calcul des scores sont conservés. Une correction de formulation n’invalide donc pas les tentatives enregistrées.

## Contrôle humain à réaliser avant publication

1. Lire [la première leçon](../../content/fr/modules/m01/m01-l01.md) sans consulter la version anglaise. Demander à une personne qui découvre l’IA de justifier pourquoi M4 doit être examiné avant M9.
2. Essayer [l’exercice de mémoire](../../content/fr/modules/m07/m07-l02.md). Vérifier que la différence entre Go et Gio permet de retrouver le résultat.
3. Relire le [projet](../../content/fr/modules/m12/m12-l01.md) et la [fiche à remplir](../../public/labs/starter-fr.md). Vérifier pourquoi H3 sort du créneau prévu.
4. Signaler toute ambiguïté avec l’identifiant de la leçon ou de la question, le passage et l’interprétation possible. Voir le [guide de traduction](../translation-guide.md).

Les contrôles de structure et la relecture croisée sur échantillons ne mesurent pas la compréhension réelle. Le budget de 24 h 56 pour le tronc commun reste une estimation. Aucun essai chronométré avec des apprenants francophones ni nouvel audit exhaustif des sources externes n’a été réalisé pendant cette révision.

[Résultats techniques](VALIDATION.md) · [Leçon sur ordinateur](../screenshots/fr-lecon.png) · [Simulation sur téléphone](../screenshots/fr-mobile.png) · [Recherche à 360 px](../screenshots/fr-recherche.png) · [Quiz mobile](../screenshots/fr-quiz.png)
