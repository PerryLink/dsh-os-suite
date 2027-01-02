# dsh-os-lease

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **Proyecto comunitario. Sin afiliación, patrocinio ni respaldo de DeepSeek.** Apache-2.0. Sin SLA ni garantía.
> Última versión publicada en npm: `0.2.6`. Versión actual del repositorio: `0.2.7` (pendiente de publicación).

Leases de rutas de workspace, bloqueos conectables y planes de transacción multiarchivo para agentes DSH en paralelo: dry-run por defecto, con escritura atómica por archivo y rollback mediante journal al activar `apply: true` y `root`.

## Por qué: worktrees aíslan, no coordinan

`git worktree` aísla compilaciones, pero no coordina ediciones en un workspace compartido. Los leases con TTL y los patchsets en dos fases cubren esa coordinación.

## Instalación

Instalar la versión publicada en npm (`0.2.6`):

```sh
dsh plugin --profile <name> add dsh-os-lease
```

O instalar localmente desde este repositorio (`0.2.7`, pendiente de publicación):

```sh
npm install
node --test packages/dsh-os-lease/test/*.test.js
dsh plugin --profile <name> add ./packages/dsh-os-lease
```

Claves de configuración: `apply`, `root`, `verifyBefore`, `lockProvider`, `lockTtlMs`, `lockOwner`.

## Herramientas

Registra cuatro herramientas y expone `./apply` y `./lock`:

- `workspace_lease`: adquiere, renueva o libera leases exclusivos por segmento de ruta con TTL.
- `workspace_apply`: prepara y confirma patchsets multiarchivo (plan dry-run por defecto; escritura atómica + journal con `apply: true` y `root`).
- `workspace_rollback`: restaura copias previas de forma idempotente desde un journal.
- `workspace_status`: consulta leases y patchsets activos sin exponer el contenido de archivos.

## Permisos y datos

- Sin E/S de disco por defecto; al activar escritura solo opera bajo `root` y `<root>/.dsh-os-lease/`, rechazando enlaces simbólicos.
- Los leases viven en memoria; los journals y bloqueos persisten en disco.

## Limitaciones

- Modo solo plan por defecto; ver [`docs/cross-host-locks.md`](docs/cross-host-locks.md) para bloqueos entre hosts.
- Atómico por archivo, no transaccional ante fallos entre varios archivos; los journals revertidos se eliminan manualmente.

## Verificación de nombre

Comprobado el 2026-11-14 en npm y GitHub.

## Pruebas

```sh
node --test packages/dsh-os-lease/test/*.test.js
```

## Licencia

[Apache-2.0](./LICENSE). Proyecto comunitario independiente, no oficial de DeepSeek.

## Compatibilidad con DSH

Compatible con DeepSeek Harness `0.4.0-rc.1` (`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
