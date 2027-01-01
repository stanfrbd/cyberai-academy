# Translation workflow

English is the canonical source. Commit English and French together. Use natural professional French, including *vous*, standard French spacing and familiar cybersecurity terms. Introduce the French meaning of less familiar English terms. Keep code, event IDs, JSON fields, CLI options and example timestamps intact. Use French decimal commas in prose but preserve valid code syntax.

1. Copy the file to the matching content/fr path. Preserve the order and IDs of lessons, questions, options and answers. Translate each explanation in the same position.
2. Keep the exercise solvable. Recompute examples, check units, align evidence references and retain qualifications such as *simulated*, *draft* and *optional*. Keep the same expansion section numbers.
3. Translate glossary terms and add English aliases. Shared files hold en and fr side by side. Interface text is selected with a two-argument locale helper in scripts/pages.ts, scripts/simulation.ts, src/app.ts and src/sim.ts. Provide accessible names and errors in both languages.
4. Run `npm run translations`. Compare the French route on mobile with its English counterpart. Check that the language switch preserves location and progress.
5. Ask a bilingual reviewer to check meaning, nuance, answer uniqueness and reference relevance. Automatic validation checks structure and keys. It cannot certify linguistic or semantic equivalence.

When retiring a concept, change both locales and document migration or archival behavior for stable IDs.

## Relire le français pour un public qui découvre l’IA

Commencez par lire la leçon en français, sans consulter l’anglais. Pouvez-vous expliquer ce qui s’est passé, ce que vous devez faire et ce qui vous permettra de vérifier votre réponse ? Si vous avez besoin du texte anglais pour répondre, reprenez le passage. Comparez ensuite les deux versions pour vérifier le sens technique.

- Adressez-vous à l’analyste en le vouvoyant. Nommez la personne, le logiciel ou le service qui prend chaque décision. Distinguez ce que le modèle propose de ce que le serveur autorise.
- Décrivez le cas avant de présenter la notion. Dans une alerte, précisez le sens des identifiants, les champs disponibles et les informations manquantes. Situez les heures et les unités.
- Développez les sigles à leur première occurrence utile. Pour un terme anglais courant, expliquez le mécanisme en français. Par exemple, un *token* est un fragment de texte que le modèle traite comme une unité. Gardez les alias anglais dans le glossaire.
- Privilégiez « modèle de langage », « jeu de test », « données fictives » et « solution commentée ». Écrivez « le modèle invente une cause » avant d’introduire le terme « hallucination ». Évitez les suites de noms sans verbe et les pronoms dont le référent est incertain.
- Testez les questions hors contexte dans les révisions. Vérifiez que chaque énoncé fournit les données nécessaires, qu’aucune option imprévue n’est défendable et que le corrigé indique le raisonnement. Évitez de renvoyer à « la ligne ci-dessus » si elle n’est visible que dans la leçon.
- Insérez une espace insécable avant le signe de pourcentage et entre un nombre et son unité. Utilisez une espace fine insécable avant un point d’interrogation. Préservez les valeurs et la ponctuation du code, des journaux et des exemples de requêtes.

### Exemple de correction

L’ancienne consigne « Vérifiez type et appartenance » laisse deux questions ouvertes. De quelle valeur parle-t-on ? À quel ensemble doit-elle appartenir ?

« Vérifiez que le champ `evidence` contient une liste. Cherchez ensuite chaque identifiant de la liste dans le dossier. Ici, le dossier contient uniquement l’événement A4. La liste `["Z9"]` a le bon format, mais elle désigne un événement absent. »

### Contrôle avant publication

Relisez l’énoncé, la simulation et son corrigé sur téléphone. Faites résoudre le cas à une autre personne sans lui montrer l’anglais. Si la correction ne concerne que la formulation française, conservez la version anglaise, les identifiants et les réponses. Toute modification du raisonnement ou d’une donnée de référence doit être revue dans les deux langues. Le contrôle automatique de parité complète la relecture bilingue.
