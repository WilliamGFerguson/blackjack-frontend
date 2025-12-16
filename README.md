# Jeu de Blackjack – Application Web

## Description du projet

Ce projet est une application web de Blackjack développée avec Vue.js et TypeScript.  
Elle permet aux utilisateurs de jouer une partie de Blackjack directement dans le navigateur.  
L’objectif principal est de démontrer mes compétences en développement frontend moderne, en programmation orientée composant et en gestion de la logique de jeu côté client.

Le projet est fonctionnel mais comporte encore quelques petits bugs mineurs.

## Fonctionnalités principales

- Parties de Blackjack : le joueur peut tirer des cartes, rester ou doubler sa mise selon les règles classiques du jeu
- Calcul automatique des scores et gestion des valeurs spéciales des cartes (as, figures)
- Interface interactive avec mise à jour dynamique du plateau de jeu
- Système de banque : le joueur peut gérer son argent avec des dépôts et des retraits pour jouer
- Logique de jeu complète côté frontend : distribution des cartes, tour du joueur, tour du croupier, détection des gagnants/perdants
- Gestion des parties et du flow du jeu, tout en maintenant l’état du joueur et de sa banque

## Technologies utilisées

- Vue.js 3
- TypeScript
- CSS / Tailwind
- Pinia

## Installation et lancement

Pour installer et lancer l’application :  

```bash
git clone https://github.com/WilliamGFerguson/blackjack-frontend
cd blackjack-frontend
npm install
npm run app