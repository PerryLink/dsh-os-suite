# dsh-os-eval

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> Regressions-Eval-Gates für DSH-Agenten: Falldefinitionen, Baseline-Vergleich und CI-Urteile.
> Aktuelle Repository-Version `0.2.7` (noch unveröffentlicht); neueste npm-Version `0.2.6` · Apache-2.0 · Unabhängiges Community-Projekt, nicht mit DeepSeek verbunden.

## Warum

Änderungen an Prompts oder Tools können stille Regressionen auslösen. `dsh-os-eval` bietet deklarative Testfälle, Replay-Bewertung aufgezeichneter oder Live-Sessions, p50-Baselines und ein `PASS`/`WARN`/`FAIL`-Urteil.

## Installation

Veröffentlichte npm-Version (`0.2.6`) installieren:

```sh
dsh plugin --profile <name> add dsh-os-eval
```

Oder lokal aus diesem Repository (`0.2.7`, noch unveröffentlicht):

```sh
npm install
node --test packages/dsh-os-eval/test/*.test.js
dsh plugin --profile <name> add ./packages/dsh-os-eval
```

Konfigurationsschlüssel: `cases`, `baselines`.

## Tools

Registriert vier Tools: `eval_run`, `eval_watch`, `eval_gate`, `eval_report`.

## Recorded-Session-API (`dsh-os-eval/session`)

Exportiert `evaluate`, `parseSessionJsonl`, `readSessionFile`, `replay` und `trajectoryOf`.

## Live-Session-API (`dsh-os-eval/live`)

Exportiert `attach`, `evaluateLive`, `readLiveSession` und `snapshotToJsonl` für einen exakten Leseaufruf über `ctx.sessionQuery.readSession(sessionId)`.

## Live-Watcher-API (`dsh-os-eval/watch`)

Exportiert `createWatcher({ ctx, sessionId })` und abonniert `session/event` im Speicher erst nach explizitem `attach()`.

## Bewertung

Alle Prüfungen in `expect` (`contains`, `equals`, `maxSteps`, `maxTokens`) müssen erfüllt sein; Runner-Fehler werden als `FAIL` erfasst.

## Berechtigungen und Daten

Keine Modell-, Netzwerk- oder Shell-Aufrufe; `eval_report` enthält nur Zusammenfassungen und der Zustand bleibt im Speicher.

## Einschränkungen (0.2.7)

Kein `.jsonl.zstd`, kein Verzeichnis-Scan, nur synchrone Runner; pro Fall wird nur der letzte Lauf gespeichert.

## Namensprüfung (2026-11-14)

Vor der Erstimplementierung auf npm und GitHub geprüft.

## Entwicklung

```sh
node --test packages/dsh-os-eval/test/*.test.js
node --check packages/dsh-os-eval/src/*.js
```

## Lizenz

Apache-2.0. Siehe [LICENSE](./LICENSE). Unabhängiges Community-Projekt, kein offizielles DeepSeek-Produkt.

## DSH-Kompatibilität

Kompatibel mit DeepSeek Harness `0.4.0-rc.1` (`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
