# dsh-os-registry

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **Projet communautaire. Non affilié, non sponsorisé et non approuvé par DeepSeek.** Apache-2.0. Sans SLA ni garantie.
> Dernière version publiée sur npm : `0.2.7`. Version actuelle du dépôt : `0.2.8` (en attente de publication).

Registre local de services et de ports pour les serveurs de développement lancés par les agents DSH : allocation de ports, baux TTL et récupération automatique à l'expiration.

## Pourquoi

Lorsque les agents lancent plusieurs serveurs de développement, les conflits de ports et les serveurs oubliés sont fréquents. `dsh-os-registry` réserve un port via `service_register`, le libère via `service_stop` et recycle automatiquement les baux expirés par TTL.

## Installation

Prérequis : Node.js `^24.22.3 || >=26.13.1`, DSH `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0` (ESM pur + JSDoc).

Installer la version publiée sur npm (`0.2.7`) :

```sh
dsh plugin --profile <name> add dsh-os-registry
```

Ou installer localement depuis ce dépôt (`0.2.8`, non encore publiée) :

```sh
dsh plugin --profile <name> add ./packages/dsh-os-registry
```

## Trois outils

- `service_register` : réserve un port ou alloue le plus petit port libre de la plage `4100-4199` avec `name`, `owner`, `ttlMs` (`1800000`) et `pid` optionnel.
- `service_list` : liste les services actifs après nettoyage des baux expirés.
- `service_stop` : libère un bail enregistré par `id` ou `port`.

## Permissions et données

- Registre en mémoire (`src/core.js` sans import `@deepseek-ai/*`) ; aucun contrôle de processus OS, aucun réseau, aucune écriture disque, aucun secret.
- Redémarrer DSH vide les baux en mémoire.

## Limites

- Registre consultatif uniquement ; n'ouvre pas de socket et ne tue pas les processus.
- Mémoire d'un seul processus, non partagée entre instances DSH.
- Expiration basée sur l'horloge locale, sans heartbeat.

## Vérification du nom

Vérifié sur npm et GitHub avant la publication initiale.

## Licence

Apache-2.0. Voir [LICENSE](./LICENSE). Projet communautaire indépendant, non officiel DeepSeek.

## Compatibilité DSH

Compatible avec DeepSeek Harness `0.4.0-rc.1` (`engines.dsh` : `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
