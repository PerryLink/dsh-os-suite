# dsh-os-lease

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **Community-Projekt. Nicht mit DeepSeek verbunden, nicht gesponsert und nicht offiziell unterstützt.** Apache-2.0. Kein SLA, keine Gewährleistung.
> Neueste npm-Version: `0.2.6`. Aktuelle Repository-Version: `0.2.7` (noch unveröffentlicht).

Workspace-Pfad-Leases, austauschbare Locks und Multi-Datei-Transaktionspläne für parallele DSH-Agenten: standardmäßig Dry-Run, mit optionalen atomaren Dateischreibvorgängen und Journal-Rollback über `apply: true` und `root`.

## Warum: Worktrees isolieren, koordinieren aber nicht

`git worktree` löst Build-Isolation, nicht aber Koordination in einem gemeinsamen Workspace. Leases mit TTL und zweiphasige Patchsets schließen diese Lücke.

## Installation

Veröffentlichte npm-Version (`0.2.6`) installieren:

```sh
dsh plugin --profile <name> add dsh-os-lease
```

Oder lokal aus diesem Repository (`0.2.7`, noch unveröffentlicht):

```sh
npm install
node --test packages/dsh-os-lease/test/*.test.js
dsh plugin --profile <name> add ./packages/dsh-os-lease
```

Konfigurationsschlüssel: `apply`, `root`, `verifyBefore`, `lockProvider`, `lockTtlMs`, `lockOwner`.

## Tools

Registriert vier Tools und exportiert `./apply` und `./lock`:

- `workspace_lease`: erwirbt, verlängert oder gibt pfadsegment-exklusive Leases mit TTL frei.
- `workspace_apply`: bereitet Multi-Datei-Patchsets vor und führt sie aus (Standard Dry-Run; atomare Writes + Journal bei `apply: true` und `root`).
- `workspace_rollback`: stellt Backups idempotent aus einem Journal wieder her.
- `workspace_status`: zeigt aktive Leases und Patchsets ohne Dateiinhalte anzuzeigen.

## Berechtigungen und Daten

- Standardmäßig kein Festplatten-I/O; im Apply-Modus nur innerhalb von `root` und `<root>/.dsh-os-lease/`, Symlinks werden abgelehnt.
- Leases liegen im Speicher; Journale und Locks bleiben auf der Festplatte erhalten.

## Einschränkungen

- Standardmäßig nur Planungsmodus; siehe [`docs/cross-host-locks.md`](docs/cross-host-locks.md) für Cross-Host-Locks.
- Pro Datei atomar, nicht crash-atomar über mehrere Dateien; zurückgerollte Journale müssen manuell entfernt werden.

## Namensprüfung

Am 2026-11-14 auf npm und GitHub geprüft.

## Tests

```sh
node --test packages/dsh-os-lease/test/*.test.js
```

## Lizenz

[Apache-2.0](./LICENSE). Unabhängiges Community-Projekt, kein offizielles DeepSeek-Produkt.

## DSH-Kompatibilität

Kompatibel mit DeepSeek Harness `0.4.0-rc.1` (`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
