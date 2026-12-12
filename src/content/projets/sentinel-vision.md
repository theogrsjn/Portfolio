---
title: Sentinel Vision
eyebrow: Vision par ordinateur · IA · 2026
summary: "Détection automatique d'événements anormaux sur des flux de vidéosurveillance multi-caméras : détection, suivi et ré-identification des personnes et des véhicules, jusqu'à un logiciel temps réel."
status: termine
role: Membre d'une équipe de 6
period: Septembre – décembre 2026
context: Projet pluridisciplinaire en équipe (PPE), ING4, ECE Paris
order: 9
kind: etudes
featured: true
category: Vision par ordinateur
stack: [Python, PyTorch, Ultralytics YOLO26, BoT-SORT, ResNet-50, PySide6 (Qt), Google Colab]
cover: "[Capture : le logiciel Sentinel Vision en fonctionnement]"
image: ../../assets/projets/sentinel-logiciel.jpg
imageAlt: "Le logiciel Sentinel Vision en direct sur une vidéo de foule : chaque personne est encadrée avec son identifiant de suivi, une alerte d'affluence critique s'affiche, et les panneaux latéraux montrent les modèles chargés, leurs latences et les performances"
imagePosition: "center top"
gallery:
  - src: ../../assets/projets/sentinel-leviers-map.png
    alt: "Les trois leviers qui portent la précision du détecteur (mAP50-95) de 0,536 à 0,587 : jeux de données externes, résolution 1280 px et modèle YOLO26m"
download:
  href: /downloads/SentinelVision.exe
  label: Télécharger pour Windows
  size: 10,9 Mo
  requirements: Windows 64 bits, connexion internet au premier lancement pour télécharger le logiciel et les modèles
  sha256: 4cade7eadf5d8819ed5db4e1ceb596f57767ddec1ba59e903374ccec5d124281
facts:
  - { value: "12 000+", label: "images ré-annotées par l'équipe" }
  - { value: "0,587", label: "mAP50-95 du détecteur sur le test commun" }
  - { value: "7,7 ms", label: "par image pour la détection sur GPU" }
---

## Le problème

Comment repérer automatiquement des événements anormaux sur plusieurs caméras de vidéosurveillance, en restant en **temps réel** (moins de 100 ms par image) ? Le sujet vise trois situations :

- un même véhicule qui **réapparaît** sur une ou plusieurs caméras ;
- le **franchissement répété** d'un périmètre ;
- les **pics d'affluence** dans une zone.

## La chaîne de traitement

Le système enchaîne des modèles qui traitent l'image étape par étape. Chaque étape dépend de la précédente : un véhicule mal détecté ne sera ni suivi, ni reconnu.

1. **Détection** : un modèle **YOLO26m** à 1280 px repère les personnes et les véhicules dans chaque image.
2. **Suivi** : **BoT-SORT** attribue à chaque objet un identifiant stable d'une image à l'autre.
3. **Ré-identification** : un réseau **ResNet-50** résume chaque véhicule en un vecteur de 2 048 valeurs, pour reconnaître un véhicule déjà vu.
4. **Multi-caméras** : les passages d'un même véhicule sont reliés d'une caméra à l'autre, par apparence et contraintes d'horaire.

## Les données, premier levier

Les jeux de données publics (MOT17, MOT20, CityFlow) étaient **incomplets** : piétons annotés sans les véhicules, ou l'inverse. Un objet présent mais non annoté apprend au modèle à l'ignorer. L'équipe a donc construit un outil d'annotation assistée et **ré-annoté plus de 12 000 images**.

C'est ce qui a le plus compté : les modèles entraînés sur les anciennes annotations plafonnaient à 0,20 de précision sur les véhicules ; après ré-annotation, tous dépassent 0,52. Trois leviers s'ajoutent ensuite, visibles sur le graphique : les jeux de données externes, la résolution de 1280 px et un modèle plus grand.

## Le logiciel temps réel

Le logiciel de démonstration, écrit en Python avec **PySide6**, analyse jusqu'à **4 flux vidéo** en direct (caméras IP, fichiers, webcam) :

- **Toujours la dernière image** : la capture, l'analyse, la ré-identification et l'écriture sur disque tournent dans des threads séparés. Une image arrivée pendant l'analyse de la précédente est remplacée, donc le retard ne s'accumule jamais.
- **Zones et événements** : lignes de comptage, zones interdites, stationnement prolongé, maraudage, affluence, véhicule déjà vu, perte de flux.
- **Alertes graduées** orange ou rouge, avec capture et description lisible de l'événement.
- **Historique des véhicules** : photo la plus nette, durée, sens, couleur, vitesse, et tous les passages d'un même véhicule.

## Une version que l'on peut essayer

Le logiciel est distribué sous forme d'un **exécutable Windows de seulement 10,9 Mo**. Au lancement, il télécharge le logiciel complet et les modèles de détection, de suivi et de ré-identification depuis **mes serveurs**. L'analyse des vidéos se fait ensuite **entièrement en local**, sur le PC de l'utilisateur.

## Les résultats

- **Détection** : 0,587 de mAP50-95 sur le test commun de l'équipe, à 0,006 du meilleur modèle testé avec **2,6 fois moins de paramètres**, en 7,7 ms par image.
- **Suivi** : HOTA de 54 à 55 sur les séquences MOT de référence.
- **Limites** : l'association entre caméras reste le point faible, et la détection des pics de foule n'a pas été réalisée dans le temps du projet.

<!-- À préciser : ta part exacte dans l'équipe (détecteur, suivi, ré-identification, logiciel, rapport). -->
