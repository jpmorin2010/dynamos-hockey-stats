DYNAMOS HOCKEY STATS — VERSION 1.9.73

Base: code source v1.9.72 fourni par l’utilisateur.
Correctif: l’onglet Joueurs de l’export Excel ajoute la colonne ExpectedGoals à la fin, sans déplacer les autres colonnes. La valeur est la somme du xG des événements de type shot et goal associés au joueur, conformément au calcul des statistiques de l’application. Les tirs manqués et bloqués sont exclus.

Le xG par événement était déjà présent dans l’onglet Événements de l’export v1.9.72; cette révision ajoute son total par joueur à l’onglet Joueurs.

Le rétablissement du mode de calcul après import doit être fait dans la macro VBA du classeur GameRoster; cette archive de l’application ne contient pas cette macro.

Faire une sauvegarde JSON avant une mise à jour et déployer les fichiers selon la procédure existante.
