# dsh-os-trace

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **Proyecto comunitario. Sin afiliación, patrocinio ni respaldo de DeepSeek.** Apache-2.0. Sin SLA ni garantía.
> Última versión publicada en npm: `0.2.6`. Versión actual del repositorio: `0.2.7` (pendiente de publicación).

Auditoría causal y paquetes de evidencia a prueba de manipulación para ejecuciones de agentes DSH: enlaza spans por `parentId`, sella una cadena SHA-256 y permite exportar, redactar, firmar con HMAC-SHA256 y verificar.

## Por qué

Los registros planos de sesión no muestran grafos causales entre herramientas, subagentes y jobs ni ofrecen exportación verificable. `dsh-os-trace` añade esa capa verificable junto con interoperabilidad offline de OTLP/JSON y W3C `traceparent`.

## Instalación

Requisitos: Node.js `^24.22.3 || >=26.13.1`, DSH `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`.

Instalar la versión publicada en npm (`0.2.6`):

```sh
dsh plugin --profile <name> add dsh-os-trace
```

O instalar localmente desde este repositorio (`0.2.7`, pendiente de publicación):

```sh
dsh plugin --profile <name> add ./packages/dsh-os-trace
```

Claves de configuración: `ingest` (por defecto `true`), `dataFile`, `spans` y `secret` (o `TESTATUM_KEY`).

## Cinco herramientas

- `trace_query`: consulta spans por sesión, tipo, estado, agentPath o rango temporal.
- `trace_why`: recorre `parentId` para explicar la cadena causal de un span.
- `trace_export`: exporta un bundle v1 encadenado con `redact` opcional y firma `sign: true`.
- `trace_verify`: valida la cadena de hashes y la firma, señalando el primer span alterado.
- `trace_live_status`: informa el estado del colector en vivo, spans ingeridos y en curso.

## Interoperabilidad offline OTLP/JSON y W3C `traceparent`

Expone `./otlp`, `./w3c` y la CLI `dsh-os-trace` para conversión offline; no incluye OTLP/gRPC, protobuf ni colectores OTel.

## Formato de evidencia

Cada span finalizado calcula `sha256(prevHash + canonicalJson(spanWithoutHash))` en orden de ingesta; con `sign: true` añade una firma HMAC-SHA256.

## Permisos y datos

- Suscripción de solo lectura (`ingest`) y lectura opcional al inicio de `dataFile` o `spans`.
- Las herramientas del plugin no escriben archivos ni usan red; la CLI solo escribe con `--out`.
- `secret` / `TESTATUM_KEY` nunca se registra ni se incluye en el bundle.

## Limitaciones

- Solo interoperabilidad offline con OTLP/JSON y `traceparent`, sin runtime OTel.
- Los spans en ejecución entran a la cadena al finalizar; almacenamiento en memoria de un solo proceso.
- HMAC de clave compartida no equivale a un log público de transparencia.

## Verificación de nombre

Verificado en npm y GitHub antes de la publicación inicial.

## Desarrollo

```sh
node --test packages/dsh-os-trace/test/*.test.js
node --check packages/dsh-os-trace/src/*.js
```

## Licencia

Apache-2.0. Consulta [LICENSE](./LICENSE). Proyecto comunitario, no oficial de DeepSeek.

## Compatibilidad con DSH

Compatible con DeepSeek Harness `0.4.0-rc.1` (`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
