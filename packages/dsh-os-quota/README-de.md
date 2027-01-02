# dsh-os-quota

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> Community-Projekt, nicht mit DeepSeek verbunden. Apache-2.0, ohne SLA.
> Aktuelle Repository-Version `0.2.7` (noch unveröffentlicht); neueste npm-Version `0.2.6`.

Token-, Job- und Disk-Budgets pro Scope für DSH-Agenten mit Zulassungsentscheidungen, optionaler Pre-Execute-Durchsetzung, automatischem Session-Metering und Context-Pressure-Gate.

## Warum

Stellt pro Scope ein Ledger sowie `ok`/`soft`/`hard`-Entscheidungen bereit. Standardmäßig beratend; Host-Hooks werden nur per Opt-in aktiviert.

## Installation

Veröffentlichte npm-Version (`0.2.6`) installieren:

```sh
dsh plugin --profile <name> add dsh-os-quota
```

Oder lokal aus diesem Repository (`0.2.7`, noch unveröffentlicht):

```sh
npm install
node --test packages/dsh-os-quota/test/*.test.js
dsh plugin --profile <name> add ./packages/dsh-os-quota
```

Konfigurationsschlüssel: `limits`, `softRatio`, `windowMs`, `scopes`, `enforce`, `autoMeter`, `scopeOf`, `pressureLimit`, `killJobs`.

## Tools

Registriert sieben Tools: `quota_status`, `quota_set`, `quota_admit`, `quota_consume`, `quota_enforce_status`, `quota_meter_status`, `quota_pressure_status`.

## Durchsetzung (Opt-in)

Mit `enforce: true` (und optional `scopeOf`) wird das `tools/pre-execute`-Gate aktiviert.

## Automatisches Session-Metering (Opt-in)

Mit `autoMeter: true` wird Token-Verbrauch aus Session-Events dedupliziert gebucht.

## Context-Pressure-Gate (Opt-in)

Mit `pressureLimit` wird vor Tool-Aufrufen `ctx.tokenMeter.contextPressure` geprüft; `killJobs: true` stoppt zusätzlich laufende Jobs.

## Berechtigungen und Daten

Reines In-Memory-Ledger ohne Netzwerk, Dateisystemschreibzugriff oder Geheimnisse.

## Einschränkungen (MVP)

Standardmäßig beratend; ersetzt weder Sandbox noch Autorisierung; wird bei Neustart zurückgesetzt.

## Namensprüfung (2026-11-14)

Vor der Erstveröffentlichung auf npm und GitHub geprüft.

## Entwicklung

```sh
node --test packages/dsh-os-quota/test/*.test.js
node --check packages/dsh-os-quota/src/*.js
```

## Lizenz

Apache-2.0 ([LICENSE](./LICENSE)). Unabhängiges Community-Projekt, kein offizielles DeepSeek-Produkt.

## DSH-Kompatibilität

Kompatibel mit DeepSeek Harness `0.4.0-rc.1` (`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
