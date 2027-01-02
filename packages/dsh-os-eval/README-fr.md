# dsh-os-eval

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> Portes d'évaluation de régression pour agents DSH : cas, comparaison de baselines et verdicts CI.
> Version actuelle du dépôt `0.2.8` (en attente de publication) ; dernière version npm `0.2.7` · Apache-2.0 · Projet communautaire non affilié à DeepSeek.

## Pourquoi

Les évolutions de prompts ou d'outils peuvent provoquer des régressions silencieuses. `dsh-os-eval` apporte des cas déclaratifs, la notation de sessions enregistrées ou en direct, des baselines p50 et un verdict `PASS`/`WARN`/`FAIL`.

## Installation

Installer la version publiée sur npm (`0.2.7`) :

```sh
dsh plugin --profile <name> add dsh-os-eval
```

Ou installer localement depuis ce dépôt (`0.2.8`, non encore publiée) :

```sh
npm install
node --test packages/dsh-os-eval/test/*.test.js
dsh plugin --profile <name> add ./packages/dsh-os-eval
```

Clés de configuration : `cases`, `baselines`.

## Outils

Enregistre quatre outils : `eval_run`, `eval_watch`, `eval_gate`, `eval_report`.

## API de session enregistrée (`dsh-os-eval/session`)

Exporte `evaluate`, `parseSessionJsonl`, `readSessionFile`, `replay` et `trajectoryOf`.

## API de session en direct (`dsh-os-eval/live`)

Exporte `attach`, `evaluateLive`, `readLiveSession` et `snapshotToJsonl` pour une lecture exacte via `ctx.sessionQuery.readSession(sessionId)`.

## API de watcher en direct (`dsh-os-eval/watch`)

Exporte `createWatcher({ ctx, sessionId })`, qui s'abonne à `session/event` en mémoire uniquement après un `attach()` explicite.

## Notation

Chaque contrôle de `expect` (`contains`, `equals`, `maxSteps`, `maxTokens`) doit réussir ; toute exception du runner donne `FAIL`.

## Permissions et données

Aucun appel modèle, réseau ou shell ; `eval_report` ne renvoie que des résumés et l'état reste en mémoire.

## Limites (0.2.8)

Pas de `.jsonl.zstd`, de parcours de répertoires ni de runners asynchrones ; une seule dernière exécution par cas.

## Vérification du nom (2026-11-14)

Vérifié sur npm et GitHub avant la première implémentation.

## Développement

```sh
node --test packages/dsh-os-eval/test/*.test.js
node --check packages/dsh-os-eval/src/*.js
```

## Licence

Apache-2.0. Voir [LICENSE](./LICENSE). Projet communautaire indépendant, non officiel DeepSeek.

## Compatibilité DSH

Compatible avec DeepSeek Harness `0.4.0-rc.1` (`engines.dsh` : `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
