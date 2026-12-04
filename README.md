# FloraDesk
FloraDesk est une application web destinée à faciliter la gestion des stocks d'une pépinière et à consulter les conditions météorologiques en temps réel.

Ce projet est réalisé dans le cadre de la formation Développement Front-End à YouCode Safi, avec pour objectif de digitaliser la gestion quotidienne d'une pépinière grâce à une interface intuitive, interactive et responsive.


🎯 Objectifs principaux

Digitaliser la gestion de l'inventaire des plantes.

Faciliter le suivi des quantités disponibles.

Détecter automatiquement les stocks critiques.

Consulter la météo en temps réel selon la ville sélectionnée.

Afficher des indicateurs statistiques dynamiques.

Améliorer la recherche et l'organisation des plantes.

 fetch(url) : envoie une requête pour récupérer des données (ici data.json). Retourne une promesse .

. .then() : s'exécute quand la promesse est terminée. Tout code qui utilise les données doit être placé dedans.

. response.json() : transforme la réponse du serveur en objet JavaScript.

. JSON.stringify() : transforme un objet ou tableau en texte JSON (sérialisation).

. JSON.parse() : transforme un texte JSON en objet ou tableau (désérialisation).

. Date.now() : donne un nombre unique basé sur l'heure. Sert d'id pour un nouveau produit.

. Math.ceil() : arrondit vers le haut. Sert à calculer le nombre de pages : Math.ceil(total / parPage).

. export : rend une fonction ou une variable utilisable dans un autre fichier.