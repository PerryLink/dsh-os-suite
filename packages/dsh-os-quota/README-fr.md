# dsh-os-quota

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> Projet communautaire non affilié à DeepSeek. Apache-2.0, sans SLA.
> Version actuelle du dépôt `0.2.8` (en attente de publication) ; dernière version npm `0.2.7`.

Budgets tokens, jobs et disque par portée pour agents DSH avec décisions d'admission, blocage optionnel avant exécution, comptage automatique et porte de pression de contexte.

## Pourquoi

Fournit un registre par portée et des décisions `ok`/`soft`/`hard`. Consultatif par défaut, il ne se branche sur les hooks hôte que sur activation explicite.

## Installation

Installer la version publiée sur npm (`0.2.7`) :

```sh
dsh plugin --profile <name> add dsh-os-quota
```

Ou installer localement depuis ce dépôt (`0.2.8`, non encore publiée) :

```sh
npm install
node --test packages/dsh-os-quota/test/*.test.js
dsh plugin --profile <name> add ./packages/dsh-os-quota
```

Clés de configuration : `limits`, `softRatio`, `windowMs`, `scopes`, `enforce`, `autoMeter`, `scopeOf`, `pressureLimit`, `killJobs`.

## Outils

Enregistre sept outils : `quota_status`, `quota_set`, `quota_admit`, `quota_consume`, `quota_enforce_status`, `quota_meter_status`, `quota_pressure_status`.

## Blocage pré-exécution (optionnel)

Avec `enforce: true` (et `scopeOf` optionnel), branche `tools/pre-execute` pour refuser les appels hors budget.

## Comptage automatique de session (optionnel)

Avec `autoMeter: true`, comptabilise les tokens des événements de session avec déduplication.

## Porte de pression de contexte (optionnelle)

Avec `pressureLimit`, vérifie `ctx.tokenMeter.contextPressure` avant les appels d'outils et, avec `killJobs: true`, demande l'arrêt des jobs actifs.

## Permissions et données

Registre en mémoire ; aucun réseau, aucune écriture disque, aucun secret.

## Limites (MVP)

Consultatif par défaut ; ne remplace ni un sandbox ni une autorisation ; réinitialisé au redémarrage.

## Vérification du nom (2026-11-14)

Vérifié sur npm et GitHub avant la publication initiale.

## Développement

```sh
node --test packages/dsh-os-quota/test/*.test.js
node --check packages/dsh-os-quota/src/*.js
```

## Licence

Apache-2.0 ([LICENSE](./LICENSE)). Projet communautaire indépendant, non officiel DeepSeek.

## Compatibilité DSH

Compatible avec DeepSeek Harness `0.4.0-rc.1` (`engines.dsh` : `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
