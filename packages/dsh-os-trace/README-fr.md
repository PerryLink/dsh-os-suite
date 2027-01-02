# dsh-os-trace

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **Projet communautaire. Non affilié, non sponsorisé et non approuvé par DeepSeek.** Apache-2.0. Sans SLA ni garantie.
> Dernière version publiée sur npm : `0.2.7`. Version actuelle du dépôt : `0.2.8` (en attente de publication).

Audit causal et bundles de preuves infalsifiables pour les exécutions d'agents DSH : relie les spans via `parentId`, scelle une chaîne SHA-256 et permet export, masquage, signature HMAC-SHA256 et vérification.

## Pourquoi

Les journaux de session linéaires ne montrent pas les graphes causaux entre outils, sous-agents et jobs ni ne prouvent l'intégrité des exports. `dsh-os-trace` ajoute cette couche vérifiable ainsi que l'interopérabilité hors ligne OTLP/JSON et W3C `traceparent`.

## Installation

Prérequis : Node.js `^24.22.3 || >=26.13.1`, DSH `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`.

Installer la version publiée sur npm (`0.2.7`) :

```sh
dsh plugin --profile <name> add dsh-os-trace
```

Ou installer localement depuis ce dépôt (`0.2.8`, non encore publiée) :

```sh
dsh plugin --profile <name> add ./packages/dsh-os-trace
```

Clés de configuration : `ingest` (`true` par défaut), `dataFile`, `spans` et `secret` (ou `TESTATUM_KEY`).

## Cinq outils

- `trace_query` : filtre les spans par session, type, statut, agentPath ou plage temporelle.
- `trace_why` : remonte `parentId` pour expliquer la chaîne causale d'un span.
- `trace_export` : exporte un bundle v1 chaîné avec `redact` optionnel et `sign: true`.
- `trace_verify` : vérifie la chaîne de hachage et la signature, et signale le premier span altéré.
- `trace_live_status` : affiche l'état de la collecte en direct, le nombre ingéré et les spans en cours.

## Interopérabilité hors ligne OTLP/JSON et W3C `traceparent`

Expose `./otlp`, `./w3c` et la CLI `dsh-os-trace` pour la conversion hors ligne ; n'inclut ni OTLP/gRPC, ni protobuf, ni collecteur OTel.

## Format des preuves

Chaque span terminé calcule `sha256(prevHash + canonicalJson(spanWithoutHash))` dans l'ordre d'ingestion ; `sign: true` ajoute une signature HMAC-SHA256.

## Permissions et données

- Abonnement en lecture seule (`ingest`) et lecture optionnelle au démarrage de `dataFile` ou `spans`.
- Les outils du plugin n'écrivent aucun fichier et n'utilisent pas le réseau ; la CLI n'écrit qu'avec `--out`.
- `secret` / `TESTATUM_KEY` n'est jamais journalisé ni écrit dans les bundles.

## Limites

- Interopérabilité hors ligne OTLP/JSON et `traceparent` uniquement, sans runtime OTel.
- Les spans en cours n'entrent dans la chaîne qu'une fois terminés ; mémoire d'un seul processus.
- Un HMAC à secret partagé n'est pas un journal public de transparence.

## Vérification du nom

Vérifié sur npm et GitHub avant la publication initiale.

## Développement

```sh
node --test packages/dsh-os-trace/test/*.test.js
node --check packages/dsh-os-trace/src/*.js
```

## Licence

Apache-2.0. Voir [LICENSE](./LICENSE). Projet communautaire indépendant, non officiel DeepSeek.

## Compatibilité DSH

Compatible avec DeepSeek Harness `0.4.0-rc.1` (`engines.dsh` : `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
