DYNAMOS HOCKEY STATS — VERSION 1.9.75

Base: code source v1.9.72 fourni par l’utilisateur.

Export Excel multi-match — feuille Joueurs :
- `ExpectedGoals` : somme du xG des tirs cadrés et des buts attribués au joueur, en cohérence avec les statistiques affichées dans l’application.
- `PowerPlayGoals` : buts attribués au joueur avec la situation `powerplay` (avantage numérique).
- `ShortHandedGoals` : buts attribués au joueur avec la situation `shorthanded` (désavantage numérique).

Ces trois colonnes sont ajoutées après les colonnes d’origine, sans déplacer leur position. Les buts à filet désert ne sont pas comptés comme buts en avantage ou désavantage numérique.

Le xG par événement était déjà présent dans l’onglet Événements de l’export v1.9.72; cette révision ajoute aussi les totaux xG, PPG et SHG par joueur.

Le rétablissement du mode de calcul après import doit être fait dans la macro VBA du classeur GameRoster; cette archive de l’application ne contient pas cette macro.

Faire une sauvegarde JSON avant une mise à jour et déployer les fichiers selon la procédure existante.

Calcul du +/- : les buts à égalité numérique et les buts marqués en désavantage comptent +1; les buts encaissés à égalité numérique et en avantage comptent -1. Les buts marqués en avantage, encaissés en désavantage, les filets déserts et les gardiens sont exclus.

