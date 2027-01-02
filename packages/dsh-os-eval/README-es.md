# dsh-os-eval

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> Puertas de evaluación de regresión para agentes DSH: casos, comparación con líneas base y veredictos de CI.
> Versión actual del repositorio `0.2.8` (pendiente de publicación); última versión en npm `0.2.7` · Apache-2.0 · Proyecto comunitario sin afiliación con DeepSeek.

## Por qué existe

Los cambios de prompts o herramientas pueden introducir regresiones silenciosas. `dsh-os-eval` añade casos declarativos, calificación de sesiones grabadas o en vivo, líneas base p50 y un veredicto `PASS`/`WARN`/`FAIL`.

## Instalación

Instalar la versión publicada en npm (`0.2.7`):

```sh
dsh plugin --profile <name> add dsh-os-eval
```

O instalar localmente desde este repositorio (`0.2.8`, pendiente de publicación):

```sh
npm install
node --test packages/dsh-os-eval/test/*.test.js
dsh plugin --profile <name> add ./packages/dsh-os-eval
```

Claves de configuración: `cases`, `baselines`.

## Herramientas

Registra cuatro herramientas: `eval_run`, `eval_watch`, `eval_gate`, `eval_report`.

## API de sesión grabada (`dsh-os-eval/session`)

Exporta `evaluate`, `parseSessionJsonl`, `readSessionFile`, `replay` y `trajectoryOf`.

## API de sesión en vivo (`dsh-os-eval/live`)

Exporta `attach`, `evaluateLive`, `readLiveSession` y `snapshotToJsonl` para lectura exacta mediante `ctx.sessionQuery.readSession(sessionId)`.

## API de observador en vivo (`dsh-os-eval/watch`)

Exporta `createWatcher({ ctx, sessionId })`, suscribiéndose a `session/event` en memoria solo tras `attach()` explícito.

## Puntuación

Todas las comprobaciones de `expect` (`contains`, `equals`, `maxSteps`, `maxTokens`) deben cumplirse; una excepción del runner se registra como `FAIL`.

## Permisos y datos

Sin llamadas a modelos, red ni shell; `eval_report` solo expone resúmenes y el estado vive únicamente en memoria.

## Limitaciones (0.2.8)

No admite `.jsonl.zstd`, recorrido de directorios ni runners asíncronos; conserva solo la última ejecución por caso.

## Verificación de nombre (2026-11-14)

Comprobado en npm y GitHub antes de la implementación inicial.

## Desarrollo

```sh
node --test packages/dsh-os-eval/test/*.test.js
node --check packages/dsh-os-eval/src/*.js
```

## Licencia

Apache-2.0. Consulta [LICENSE](./LICENSE). Proyecto comunitario independiente, no oficial de DeepSeek.

## Compatibilidad con DSH

Compatible con DeepSeek Harness `0.4.0-rc.1` (`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
