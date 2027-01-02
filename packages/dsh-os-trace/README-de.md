# dsh-os-trace

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **Community-Projekt. Nicht mit DeepSeek verbunden, nicht gesponsert und nicht offiziell unterstützt.** Apache-2.0. Kein SLA, keine Gewährleistung.
> Neueste npm-Version: `0.2.6`. Aktuelle Repository-Version: `0.2.7` (noch unveröffentlicht).

Kausales Audit und manipulationssichere Evidence-Bundles für DSH-Agentenläufe: verknüpft Spans über `parentId`, versiegelt eine SHA-256-Hashkette und ermöglicht Export, Schwärzung, HMAC-SHA256-Signatur und Prüfung.

## Warum

Flache Session-Logs zeigen weder kausale Graphen über Tools, Subagenten und Jobs noch beweisbare Integrität. `dsh-os-trace` ergänzt diese Schicht samt Offline-Interop für OTLP/JSON und W3C `traceparent`.

## Installation

Voraussetzungen: Node.js `^24.22.3 || >=26.13.1`, DSH `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`.

Veröffentlichte npm-Version (`0.2.6`) installieren:

```sh
dsh plugin --profile <name> add dsh-os-trace
```

Oder lokal aus diesem Repository (`0.2.7`, noch unveröffentlicht):

```sh
dsh plugin --profile <name> add ./packages/dsh-os-trace
```

Konfigurationsschlüssel: `ingest` (Standard `true`), `dataFile`, `spans` und `secret` (Fallback `TESTATUM_KEY`).

## Fünf Tools

- `trace_query`: filtert Spans nach Session, Typ, Status, agentPath oder Zeitraum.
- `trace_why`: folgt `parentId` zur Erklärung der Kausalkette eines Spans.
- `trace_export`: exportiert ein v1-Bundle mit optionalem `redact` und `sign: true`.
- `trace_verify`: prüft Hashkette und Signatur und nennt den ersten defekten Span.
- `trace_live_status`: meldet Live-Collector-Status, aufgenommene und laufende Spans.

## Offline-Interop für OTLP/JSON und W3C `traceparent`

Stellt `./otlp`, `./w3c` und die CLI `dsh-os-trace` für Offline-Konvertierung bereit; kein OTLP/gRPC, Protobuf oder OTel Collector.

## Evidence-Format

Jeder abgeschlossene Span berechnet `sha256(prevHash + canonicalJson(spanWithoutHash))` in Ingest-Reihenfolge; `sign: true` ergänzt eine HMAC-SHA256-Signatur.

## Berechtigungen und Daten

- Nur-Lese-Event-Abo (`ingest`) sowie optionales Einlesen von `dataFile` oder `spans` beim Start.
- Plugin-Tools schreiben keine Dateien und nutzen kein Netzwerk; die CLI schreibt nur bei `--out`.
- `secret` / `TESTATUM_KEY` erscheint weder in Logs noch in Bundles.

## Einschränkungen

- Nur Offline-Interop für OTLP/JSON und `traceparent`, keine OTel-Runtime.
- Laufende Spans gelangen erst nach Abschluss in die Kette; Einzelprozess-Speicher.
- Shared-Secret-HMAC ersetzt kein öffentliches Transparenz-Log.

## Namensprüfung

Vor der Erstveröffentlichung auf npm und GitHub geprüft.

## Entwicklung

```sh
node --test packages/dsh-os-trace/test/*.test.js
node --check packages/dsh-os-trace/src/*.js
```

## Lizenz

Apache-2.0. Siehe [LICENSE](./LICENSE). Unabhängiges Community-Projekt, kein offizielles DeepSeek-Produkt.

## DSH-Kompatibilität

Kompatibel mit DeepSeek Harness `0.4.0-rc.1` (`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
