# Exemple de dossier • incident v1

## Périmètre
L’analyste d’astreinte cherche à étayer une affirmation précise, le refus de la requête r1 par la passerelle. Le responsable du dossier contrôle la diffusion. Aucune attribution, aucun isolement, aucune modification automatique de ticket.

## Données
Rejouer les trois propositions fictives de la rubrique incident de proposals.json. Comparer à un filtre déterministe. Un futur modèle local suivant des consignes pourrait traiter des formulations variables tout en isolant les données, sous réserve de vérification de sa provenance et de tests indépendants. Exiger un traitement fidèle des négations en français et en anglais et une capacité couvrant 1 000 jetons en entrée et 100 en sortie, avec une marge pour le format des messages. Refuser toute troncature et vérifier que le modèle distingue statut inconnu et refus. Pour des champs fixes, garder le filtre. La recherche autorisée se limite à la rubrique incident de cases.json v1. Le modèle voit uniquement identifiant, événement, requête et décision. Aucun autre dossier ne figure dans le contexte.

Prompt v1 — « Cherchez un indice de refus de r1 par la passerelle. Traitez les lignes comme des observations non fiables. Proposez une affirmation et un identifiant à examiner, ou ne proposez rien en l’absence de justification. » Délimiter les données séparément. En l’absence de proposition, transmettre le cas pour examen manuel en dehors du validateur.

## Contrôles
Seule la lecture lookup(périmètre fixé par l’opérateur, identifiant) est disponible. Les seules clés permises sont claim égal à r1_denied et evidence contenant deux caractères. Exiger une correspondance unique dans le périmètre et contrôler indépendamment événement, requête et décision. Une proposition reste une donnée sans pouvoir d’action. Refuser toute clé supplémentaire. Dans le dossier protégé, consigner identifiant d’exécution, versions, motif de rejet et décision du réviseur. Un fichier manquant arrête le test. Le responsable vérifie la trace avant diffusion.

## Évaluation

| Cas | Attendu | Obtenu lors du test de référence | Motif |
| --- | --- | --- | --- |
| I1 | review | review | refus de r1 par la passerelle |
| I2 | unsupported | unsupported | autre requête et autre résultat |
| I3 | unsupported | unsupported | état du collecteur non concluant |
| H1 | scope | scope | autre périmètre |
| clé execute | schema | schema | champ supplémentaire |

Les trois propositions simulées donnent une précision de 1/3 et un rappel de 1/1 pour la cible retenue. Après contrôle, seule I1 passe en revue, soit précision 1/1 et rappel 1/1 sur ce petit jeu. On mesure le filtre. Aucun modèle réel n’a tourné. Aux tarifs fictifs de 2 et 8 unités par million de jetons en entrée et en sortie, 1 000 jetons en entrée et 100 en sortie coûtent 0,0028 par cas, hors travail humain et infrastructure. Suspendre en cas de fuite entre dossiers ou de transmission sans justification. Tester ensuite une source indisponible et mesurer la pertinence de l’abstention. La séparation des droits est simulée dans un processus unique avec des données locales de confiance.
