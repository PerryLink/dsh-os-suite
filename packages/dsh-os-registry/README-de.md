# dsh-os-registry

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **Community-Projekt. Nicht mit DeepSeek verbunden, nicht gesponsert und nicht offiziell unterstützt.** Apache-2.0. Kein SLA, keine Gewährleistung.
> Neueste npm-Version: `0.2.7`. Aktuelle Repository-Version: `0.2.8` (noch unveröffentlicht).

Lokale Service- und Port-Registry für Dev-Server von DSH-Agenten: Port-Zuweisung, TTL-Leases und automatische Freigabe nach Ablauf.

## Warum

Wenn Agenten mehrere Dev-Server starten, treten häufig Port-Konflikte und vergessene Hintergrundprozesse auf. `dsh-os-registry` reserviert Ports über `service_register`, gibt sie über `service_stop` frei und bereinigt abgelaufene Leases per TTL.

## Installation

Voraussetzungen: Node.js `^24.22.3 || >=26.13.1`, DSH `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0` (reines ESM + JSDoc).

Veröffentlichte npm-Version (`0.2.7`) installieren:

```sh
dsh plugin --profile <name> add dsh-os-registry
```

Oder lokal aus diesem Repository (`0.2.8`, noch unveröffentlicht):

```sh
dsh plugin --profile <name> add ./packages/dsh-os-registry
```

## Drei Tools

- `service_register`: reserviert einen Wunschport oder den kleinsten freien Port aus `4100-4199` mit `name`, `owner`, `ttlMs` (`1800000`) und optionaler `pid`.
- `service_list`: listet aktive Dienste nach Bereinigung abgelaufener Leases auf.
- `service_stop`: gibt ein Lease anhand von `id` oder `port` frei.

## Berechtigungen und Daten

- Reine In-Memory-Registry (`src/core.js` ohne `@deepseek-ai/*`-Imports); keine Prozesssteuerung, kein Netzwerk, kein Dateisystemzugriff, keine Geheimnisse.
- Ein Neustart von DSH leert alle In-Memory-Leases.

## Einschränkungen

- Rein beratende Registry; bindet keine Sockets und beendet keine OS-Prozesse.
- Einzelprozess-Speicher, nicht zwischen DSH-Instanzen geteilt.
- TTL basiert auf der lokalen Uhr ohne Heartbeat.

## Namensprüfung

Vor der Erstveröffentlichung auf npm und GitHub geprüft.

## Lizenz

Apache-2.0. Siehe [LICENSE](./LICENSE). Unabhängiges Community-Projekt, kein offizielles DeepSeek-Produkt.

## DSH-Kompatibilität

Kompatibel mit DeepSeek Harness `0.4.0-rc.1` (`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
