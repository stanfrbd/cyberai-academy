# Projet de fin de parcours · Ma fiche de travail

## Quelle décision préparez-vous ?

Choisissez un scénario parmi `hunt`, `incident` et `cti`. Qui fixe le périmètre ? Quelles données pouvez-vous consulter ? Décrivez le critère précis qui rend une ligne pertinente et les conclusions ou actions exclues. Indiquez qui examine les propositions et qui prend la décision finale.

## Que peut lire le modèle ?

Décrivez la méthode simple qui servira de référence. Quel type de modèle de langage envisageriez-vous et pourquoi ? Indiquez les versions utilisées, les champs autorisés et la façon de retrouver une ligne. Précisez quels composants imposent les droits d’accès et quelles informations doivent être vérifiées.

Rédigez le prompt, c’est-à-dire la consigne adressée au modèle. Séparez-le clairement des données à analyser. Indiquez quand le modèle doit s’abstenir.

## Comment vérifiez-vous chaque proposition ?

Précisez la seule opération de lecture permise et ses paramètres. Décrivez les deux champs autorisés dans la réponse au format JSON et la façon de vérifier si la ligne citée justifie l’affirmation. Que se passe-t-il si un contrôle échoue, si une pièce manque ou si l’assistant ne propose rien ?

Indiquez les vérifications qui reviennent à l’analyste et les informations que vous pouvez consigner sans exposer de données sensibles.

## Quels résultats obtenez-vous ?

Remplissez la colonne « Décision attendue » avant de simuler les contrôles. Notez ensuite le résultat de chaque essai et expliquez les écarts éventuels.

| Essai | Décision attendue | Décision obtenue | Explication |
| --- | --- | --- | --- |
| Proposition 1 | | | |
| Proposition 2 | | | |
| Proposition 3 | | | |
| Identifiant d’un autre scénario | | | |
| Champ supplémentaire | | | |

Pour les trois premières lignes, calculez la précision (part des résultats pertinents parmi les propositions retenues) et le rappel (part des lignes pertinentes retrouvées). Comparez les valeurs avant et après filtrage. Examinez séparément les deux derniers essais.

Estimez le coût par dossier. Quelles sont les limites du test et dans quelles circonstances faut-il l’interrompre ? Terminez par une recommandation et proposez la prochaine vérification.
