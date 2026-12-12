---
title: Anomalies thermiques
eyebrow: Vision par ordinateur · infrarouge
summary: Détection d'anomalies sur des images infrarouges, en comparant un modèle maison à un détecteur Ultralytics YOLO.
status: termine
role: Projet d'école
period: Septembre → décembre 2025
context: Échange universitaire · Hanyang University, Corée du Sud
order: 19
kind: etudes
category: Vision par ordinateur
stack: [Python, PyTorch, Ultralytics YOLO, Images infrarouges]
cover: "[Visuel : une image infrarouge avec les anomalies détectées]"
---

## Le principe

Une caméra thermique mesure la chaleur émise par chaque point de la scène. Une zone anormalement chaude ou froide peut signaler un défaut : surchauffe d'un équipement, fuite, isolation défaillante. L'objectif était de repérer automatiquement ces **anomalies thermiques** sur des images infrarouges.

## La démarche

- **Un modèle maison** conçu et entraîné avec **PyTorch**.
- **Une référence** : un détecteur **Ultralytics YOLO** entraîné sur les mêmes données.
- **La comparaison** des deux approches, pour mesurer ce qu'apporte un modèle dédié face à un détecteur généraliste.

Ce projet a été réalisé pendant mon semestre d'échange à Hanyang University.

<!-- À compléter : le type d'anomalies, le jeu de données, l'architecture du modèle maison, les résultats de la comparaison, une image. -->
