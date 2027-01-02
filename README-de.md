<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-os-suite-hero-en-dark.webp">
  <img src="docs/assets/dsh-os-suite-hero-en-light.webp" width="100%" alt="dsh-os-suite: sechs Governance-Plugins für DSH">
</picture>

# dsh-os-suite

**Sechs Governance-Plugins für die Schichten, die DeepSeek Harness (DSH) nicht mitliefert: kausales Tracing, Workspace-Leases, beratende Quotas, Eval-Gates, Fähigkeitskatalog und Service-Registry.**

*Wer läuft, was wird verbraucht, warum ist etwas passiert, wie geht es nach einem Absturz weiter, wer kann X ausführen und ob eine Änderung etwas verschlechtert hat — 26 Tools in sechs `defineTool`-Paketen, offline testbare Kernlogik, 5 Host-Integrationstests, aktuelle Repository-Version `0.2.7`.*

Zuletzt verifiziert mit DeepSeek Harness `dsh-v0.4.1-alpha.1` (2026-12-29, Node `^24.22.3 || >=26.13.1`).

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[Sicherheit](SECURITY.md) · [Mitwirken](CONTRIBUTING.md) · [Changelog](CHANGELOG.md) · [Lizenz](LICENSE)

</div>

> **Community-Projekt. Nicht mit DeepSeek verbunden, nicht gesponsert und nicht offiziell unterstützt.**
> Apache-2.0, ohne SLA und ohne Gewährleistung. Frühes MVP; neueste auf npm veröffentlichte Version ist `0.2.6` (2026-12-19), aktuelle Repository-Version ist `0.2.7` (noch unveröffentlicht).

DSH bringt bereits die Organe eines Agent-OS mit — Sessions, Tools, Agent-Loop, Sandbox, Freigaben, Jobs, Teams, Worktrees, MCP. Was fehlt, ist das **Nervensystem**: genau diese Schicht ergänzen die sechs Pakete.

## Enthaltene Pakete

| Paket | Adressierte Lücke | Tools |
|---|---|---|
| [`dsh-os-trace`](packages/dsh-os-trace/) | Kausales Audit und manipulationssichere Evidence-Bundles | `trace_query`, `trace_why`, `trace_export`, `trace_verify`, `trace_live_status` |
| [`dsh-os-lease`](packages/dsh-os-lease/) | Workspace-Leases und Multi-Datei-Transaktionspläne | `workspace_lease`, `workspace_apply`, `workspace_rollback`, `workspace_status` |
| [`dsh-os-quota`](packages/dsh-os-quota/) | Beratende Token-/Job-/Disk-Budgets und Zulassung | `quota_status`, `quota_set`, `quota_admit`, `quota_consume`, `quota_enforce_status`, `quota_meter_status`, `quota_pressure_status` |
| [`dsh-os-eval`](packages/dsh-os-eval/) | Regressions-Eval-Gate: Fälle, Baselines, CI-Urteil | `eval_run`, `eval_watch`, `eval_gate`, `eval_report` |
| [`dsh-os-catalog`](packages/dsh-os-catalog/) | Intent-basierter Fähigkeitskatalog für Tools/Plugins/MCP | `capability_search`, `capability_preflight`, `capability_register` |
| [`dsh-os-registry`](packages/dsh-os-registry/) | Lokale Service- und Port-Registry für Dev-Server | `service_register`, `service_list`, `service_stop` |

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-os-suite-flow-v5-dark.svg">
  <img src="docs/assets/dsh-os-suite-flow-v5-light.svg" width="100%" alt="dsh-os-suite Architektur: 6 Pakete, 26 Tools">
</picture>

*Aufbau: sechs Pakete → 26 Tools → eine schreibgeschützte Governance-Ansicht.*

## Status (2026-12-29)

- **288/288 Tests bestanden** (`npm test`; sechs Pakete).
- **Branch-Schutz**: `main` erfordert PR und grüne CI/CodeQL-Checks; kein Force-Push.
- **Release-Provenance**: Veröffentlichte GitHub-Releases enthalten `.intoto.jsonl` aus npm Attestation.
- **Publish-Auth**: npm Trusted Publishing (OIDC), verifiziert mit `v0.2.6` ([`docs/trusted-publishing.md`](docs/trusted-publishing.md)).
- **Host-Service-Integration**: 5 Tests gegen reale DSH-`0.3.0-rc.4`-Pakete (`npm run test:integration`).
- **Coverage-Gate**: Zeilen 85 % / Funktionen 80 % / Branches 70 % (`npm run test:coverage`).
- **26 Tools** via `defineTool`; alle sechs Einstiegspunkte laufen mit `apply()` auf einem Fake-Cordis-Kontext.
- **Namensprüfung**: siehe [NAME-CHECK.md](NAME-CHECK.md).
- **Pre-Release-Audit**: [AUDIT.md](AUDIT.md) (historisch; drei Punkte in `0.2.x` behoben).
- **Versionsstand**: Neueste npm-Version ist `0.2.6` (2026-12-19); Repository-Version `0.2.7` ist vorbereitet, noch nicht veröffentlicht.

## Installation

```sh
dsh plugin --profile web add dsh-os-trace
dsh plugin --profile web add dsh-os-lease
dsh plugin --profile web add dsh-os-quota
dsh plugin --profile web add dsh-os-eval
dsh plugin --profile web add dsh-os-catalog
dsh plugin --profile web add dsh-os-registry
```

## Schnellstart

![dsh-os-suite Test-Demo](docs/assets/dsh-os-suite-demo.gif)

```sh
npm install
npm test

# Tarball-Inhalt prüfen ohne Veröffentlichung
cd packages/dsh-os-trace && npm pack --dry-run
```

Jedes Paket enthält `src/`, `cordis.patch.yml`, 11 Standard-READMEs, `DESIGN.md` und `LICENSE` sowie `dsh.bundle.patch` und `engines.dsh`.

## Designregeln

- Die Kernlogik (`src/core.js`) importiert kein `@deepseek-ai/*`; Tests laufen vollständig offline.
- Der Plugin-Einstieg registriert nur Tools und delegiert an den Kern.
- Jedes Tool deklariert explizite `parameters`- und `output`-Schemas.
- Beschreibungen decken nur tatsächlich implementierte Funktionen ab; Grenzen stehen im jeweiligen README.
- Der Kern nutzt weder Netzwerk noch Dateisystem oder Geheimnisse.

## Lizenz

Apache-2.0. Siehe `LICENSE` im jeweiligen Paketverzeichnis.
