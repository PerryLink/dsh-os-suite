# dsh-os-catalog

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **Projet communautaire. Non affilié, non sponsorisé et non approuvé par DeepSeek.** Apache-2.0. Sans SLA ni garantie.
> Dernière version publiée sur npm : `0.2.7`. Version actuelle du dépôt : `0.2.8` (en attente de publication).

`dsh-os-catalog` est un plugin DSH offrant un catalogue local de capacités par intention pour outils, plugins, serveurs MCP, skills et commandes.

## Pourquoi

Avec des dizaines de plugins chargés, savoir quelle capacité correspond à une intention devient difficile. Ce paquet indexe des manifestes compacts (`id`, `intents`, `inputs`, `outputs`, `permissions`, `cost`, `health`) pour la recherche par intention et la pré-vérification.

## Installation

Installer la version publiée sur npm (`0.2.7`) :

```sh
dsh plugin --profile <name> add dsh-os-catalog
```

Ou installer depuis ce dépôt (version actuelle `0.2.8`, non encore publiée) :

```sh
npm install
node --test packages/dsh-os-catalog/test/*.test.js
dsh plugin --profile dev add ./packages/dsh-os-catalog
```

Prérequis : Node `^24.22.3 || >=26.13.1`, DSH `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`. Alimentez le catalogue via `capability_register` ou la clé de configuration `capabilities`.

## Trois outils

- `capability_search` : recherche les manifestes par intention et filtres, avec score et raisons.
- `capability_preflight` : vérifie l'enregistrement, l'état de santé et les permissions avant appel.
- `capability_register` : enregistre ou met à jour un manifeste en mémoire à l'exécution.

## Permissions et données

- Index purement en mémoire (`src/core.js` sans import `@deepseek-ai/*`) ; aucun appel réseau, aucune écriture disque, aucun secret.
- Un redémarrage efface les entrées dynamiques et recharge `capabilities`.

## Limites

- Scoring déterministe par mots-clés/intention, sans recherche vectorielle.
- Pré-vérification consultative uniquement ; n'exécute pas les outils.
- Mémoire d'un seul processus, sans persistance.

## Vérification du nom

Vérifié sur npm et GitHub avant la publication initiale.

## License

Apache-2.0. Voir [LICENSE](./LICENSE).

## Projet communautaire

Projet communautaire indépendant, non affilié à DeepSeek. Sans SLA ni garantie.

## Compatibilité DSH

Compatible avec DeepSeek Harness `0.4.0-rc.1` (`engines.dsh` : `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
