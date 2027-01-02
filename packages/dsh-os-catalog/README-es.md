# dsh-os-catalog

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **Proyecto comunitario. Sin afiliación, patrocinio ni respaldo de DeepSeek.** Apache-2.0. Sin SLA ni garantía.
> Última versión publicada en npm: `0.2.6`. Versión actual del repositorio: `0.2.7` (pendiente de publicación).

`dsh-os-catalog` es un plugin de DSH que ofrece un catálogo local de capacidades orientado por intención para herramientas, plugins, MCP, skills y comandos.

## Por qué

Cuando un perfil carga decenas de plugins, el cuello de botella es saber qué capacidad responde a una intención. Este paquete indexa manifiestos compactos (`id`, `intents`, `inputs`, `outputs`, `permissions`, `cost`, `health`) para buscar por intención y validar requisitos antes de invocar.

## Instalación

Instalar la versión publicada en npm (`0.2.6`):

```sh
dsh plugin --profile <name> add dsh-os-catalog
```

O instalar desde este repositorio (versión actual `0.2.7`, pendiente de publicación):

```sh
npm install
node --test packages/dsh-os-catalog/test/*.test.js
dsh plugin --profile dev add ./packages/dsh-os-catalog
```

Requisitos: Node `^24.22.3 || >=26.13.1`, DSH `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`. Rellena el catálogo en ejecución con `capability_register` o precárgalo mediante la clave de configuración `capabilities`.

## Tres herramientas

- `capability_search`: busca manifiestos por intención y filtros, devolviendo resultados ordenados con motivos.
- `capability_preflight`: verifica registro, salud y permisos antes de ejecutar.
- `capability_register`: registra o actualiza un manifiesto en memoria en tiempo de ejecución.

## Permisos y datos

- Índice puramente en memoria (`src/core.js` sin imports de `@deepseek-ai/*`); sin red, sin escritura en disco y sin secretos.
- Al reiniciar DSH se pierden los registros dinámicos y se recargan las entradas de `capabilities`.

## Limitaciones

- Puntuación determinista por palabras clave/intención, no búsqueda semántica por embeddings.
- Preflight solo consultivo; no ejecuta herramientas ni sustituye políticas del host.
- Memoria de un solo proceso, sin persistencia.

## Verificación de nombre

Comprobado en npm y GitHub antes del lanzamiento inicial.

## License

Apache-2.0. Consulta [LICENSE](./LICENSE).

## Proyecto comunitario

Proyecto comunitario independiente, no afiliado a DeepSeek. Sin SLA ni garantía.

## Compatibilidad con DSH

Compatible con DeepSeek Harness `0.4.0-rc.1` (`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
