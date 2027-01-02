# dsh-os-quota

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> Proyecto comunitario sin afiliación con DeepSeek. Apache-2.0, sin SLA.
> Versión actual del repositorio `0.2.7` (pendiente de publicación); última versión en npm `0.2.6`.

Presupuestos de tokens, jobs y disco por ámbito para agentes DSH con decisiones de admisión, bloqueo opcional previo a ejecución, medición automática y puerta de presión de contexto.

## Por qué

Aporta un libro contable por ámbito y decisiones `ok`/`soft`/`hard`. Es consultivo por defecto y solo enlaza hooks del host cuando se habilita explícitamente.

## Instalación

Instalar la versión publicada en npm (`0.2.6`):

```sh
dsh plugin --profile <name> add dsh-os-quota
```

O instalar localmente desde este repositorio (`0.2.7`, pendiente de publicación):

```sh
npm install
node --test packages/dsh-os-quota/test/*.test.js
dsh plugin --profile <name> add ./packages/dsh-os-quota
```

Claves de configuración: `limits`, `softRatio`, `windowMs`, `scopes`, `enforce`, `autoMeter`, `scopeOf`, `pressureLimit`, `killJobs`.

## Herramientas

Registra siete herramientas: `quota_status`, `quota_set`, `quota_admit`, `quota_consume`, `quota_enforce_status`, `quota_meter_status`, `quota_pressure_status`.

## Aplicación previa (opcional)

Con `enforce: true` (y `scopeOf` opcional), conecta `tools/pre-execute` para rechazar llamadas que excedan el presupuesto.

## Medición automática de sesión (opcional)

Con `autoMeter: true`, contabiliza tokens de eventos de sesión con deduplicación.

## Puerta de presión de contexto (opcional)

Con `pressureLimit`, comprueba `ctx.tokenMeter.contextPressure` antes de llamadas a herramientas y con `killJobs: true` solicita detener jobs activos.

## Permisos y datos

Libro en memoria; sin red, sin disco y sin secretos.

## Limitaciones (MVP)

Consultivo por defecto; no sustituye sandbox ni autorización; se reinicia al reiniciar el proceso.

## Verificación de nombre (2026-11-14)

Verificado en npm y GitHub antes del lanzamiento inicial.

## Desarrollo

```sh
node --test packages/dsh-os-quota/test/*.test.js
node --check packages/dsh-os-quota/src/*.js
```

## Licencia

Apache-2.0 ([LICENSE](./LICENSE)). Proyecto comunitario independiente, no oficial de DeepSeek.

## Compatibilidad con DSH

Compatible con DeepSeek Harness `0.4.0-rc.1` (`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
