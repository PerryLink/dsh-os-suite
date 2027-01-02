# dsh-os-catalog

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **Community-Projekt. Nicht mit DeepSeek verbunden, nicht gesponsert und nicht offiziell unterstützt.** Apache-2.0. Kein SLA, keine Gewährleistung.
> Neueste npm-Version: `0.2.7`. Aktuelle Repository-Version: `0.2.8` (noch unveröffentlicht).

`dsh-os-catalog` ist ein DSH-Plugin für einen lokalen, intent-basierten Fähigkeitskatalog für Tools, Plugins, MCP-Server, Skills und Befehle.

## Warum

Bei Dutzenden geladenen Plugins ist das Finden der passenden Fähigkeit nach Absicht der Engpass. Dieses Paket indexiert kompakte Manifeste (`id`, `intents`, `inputs`, `outputs`, `permissions`, `cost`, `health`) für Intent-Suche und Preflight-Prüfungen.

## Installation

Veröffentlichte npm-Version (`0.2.7`) installieren:

```sh
dsh plugin --profile <name> add dsh-os-catalog
```

Oder lokal aus diesem Repository (`0.2.8`, noch unveröffentlicht):

```sh
npm install
node --test packages/dsh-os-catalog/test/*.test.js
dsh plugin --profile dev add ./packages/dsh-os-catalog
```

Voraussetzungen: Node `^24.22.3 || >=26.13.1`, DSH `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`. Einträge per `capability_register` oder Konfigurationsschlüssel `capabilities` laden.

## Drei Tools

- `capability_search`: sucht Manifeste nach Intent und Filtern mit Ranking und Begründung.
- `capability_preflight`: prüft Registrierung, Gesundheit und Berechtigungen vor dem Aufruf.
- `capability_register`: registriert oder aktualisiert ein Manifest zur Laufzeit im Speicher.

## Berechtigungen und Daten

- Reiner In-Memory-Index (`src/core.js` ohne `@deepseek-ai/*`-Imports); kein Netzwerk, kein Dateisystemzugriff, keine Geheimnisse.
- Nach einem Neustart werden dynamische Einträge geleert und `capabilities` neu geladen.

## Einschränkungen

- Deterministisches Keyword-/Intent-Scoring, keine Embedding-Suche.
- Preflight ist nur beratend und führt keine Tools aus.
- Einzelprozess-Speicher ohne Persistenz.

## Namensprüfung

Vor der Erstveröffentlichung auf npm und GitHub geprüft.

## License

Apache-2.0. Siehe [LICENSE](./LICENSE).

## Community-Projekt

Unabhängiges Community-Projekt, nicht mit DeepSeek verbunden. Kein SLA, keine Gewährleistung.

## DSH-Kompatibilität

Kompatibel mit DeepSeek Harness `0.4.0-rc.1` (`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
