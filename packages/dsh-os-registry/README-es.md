# dsh-os-registry

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **Proyecto comunitario. Sin afiliación, patrocinio ni respaldo de DeepSeek.** Apache-2.0. Sin SLA ni garantía.
> Última versión publicada en npm: `0.2.6`. Versión actual del repositorio: `0.2.7` (pendiente de publicación).

Registro local de servicios y puertos para servidores de desarrollo iniciados por agentes de DSH: asignación de puertos, leases con TTL y recuperación automática al expirar.

## Por qué

Cuando un agente inicia varios servidores de desarrollo, los conflictos de puertos y procesos olvidados son frecuentes. `dsh-os-registry` permite reservar puertos con `service_register`, liberarlos con `service_stop` y recuperar automáticamente los leases expirados por TTL.

## Instalación

Requisitos: Node.js `^24.22.3 || >=26.13.1`, DSH `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0` (ESM puro + JSDoc, sin compilación).

Instalar la versión publicada en npm (`0.2.6`):

```sh
dsh plugin --profile <name> add dsh-os-registry
```

O instalar localmente desde este repositorio (versión actual `0.2.7`, pendiente de publicación):

```sh
dsh plugin --profile <name> add ./packages/dsh-os-registry
```

## Tres herramientas

- `service_register`: reserva un puerto específico o asigna el menor libre del rango `4100-4199` con `name`, `owner`, `ttlMs` (`1800000` por defecto) y `pid` opcional.
- `service_list`: lista los servicios activos tras limpiar los leases expirados.
- `service_stop`: libera un lease registrado por `id` o `port`.

## Permisos y datos

- Registro en memoria (`src/core.js` sin imports de `@deepseek-ai/*`); sin control de procesos del SO, sin red, sin disco y sin secretos.
- Reiniciar DSH borra todos los leases en memoria.

## Limitaciones

- Registro meramente consultivo; no abre sockets ni detiene procesos del sistema.
- Memoria de un solo proceso, sin compartición entre procesos de DSH.
- Expiración TTL basada en reloj local, sin heartbeat.

## Verificación de nombre

Verificado en npm y GitHub antes del lanzamiento inicial.

## Licencia

Apache-2.0. Consulta [LICENSE](./LICENSE). Proyecto comunitario, no oficial de DeepSeek.

## Compatibilidad con DSH

Compatible con DeepSeek Harness `0.4.0-rc.1` (`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
