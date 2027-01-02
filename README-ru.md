<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-os-suite-hero-en-dark.webp">
  <img src="docs/assets/dsh-os-suite-hero-en-light.webp" width="100%" alt="dsh-os-suite: шесть плагинов управления для DSH">
</picture>

# dsh-os-suite

**Шесть плагинов управления для слоёв, которых нет в DeepSeek Harness (DSH): причинный аудит, аренда рабочей области, рекомендательные квоты, шлюз оценки регрессий, каталог возможностей и реестр локальных сервисов.**

*Кто работает, что потребляется, почему это произошло, как продолжить после сбоя, что может выполнить X и не ухудшило ли изменение систему — 26 инструментов в шести пакетах `defineTool`, офлайн-тестируемое ядро, 5 интеграционных тестов хоста, текущая версия репозитория `0.2.7`.*

Последняя проверка: DeepSeek Harness `dsh-v0.4.1-alpha.1` (2026-12-29, Node `^24.22.3 || >=26.13.1`).

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[Безопасность](SECURITY.md) · [Участие](CONTRIBUTING.md) · [Журнал изменений](CHANGELOG.md) · [Лицензия](LICENSE)

</div>

> **Проект сообщества. Не связан с DeepSeek, не спонсируется и не одобрен официально.**
> Apache-2.0, без SLA и гарантий. Ранний MVP; последняя опубликованная версия в npm — `0.2.6` (2026-12-19), текущая версия репозитория — `0.2.7` (ещё не опубликована).

У DSH уже есть основные органы Agent OS — сессии, инструменты, цикл агента, песочница, подтверждения, задачи, команды, worktree и MCP. Не хватает **нервной системы** — именно этот слой закрывают шесть пакетов.

## Входящие пакеты

| Пакет | Закрываемая задача | Инструменты |
|---|---|---|
| [`dsh-os-trace`](packages/dsh-os-trace/) | Причинный аудит и защищённые от подделки пакеты доказательств | `trace_query`, `trace_why`, `trace_export`, `trace_verify`, `trace_live_status` |
| [`dsh-os-lease`](packages/dsh-os-lease/) | Аренда рабочей области и многофайловые планы транзакций | `workspace_lease`, `workspace_apply`, `workspace_rollback`, `workspace_status` |
| [`dsh-os-quota`](packages/dsh-os-quota/) | Рекомендательные бюджеты token/job/диска и допуск | `quota_status`, `quota_set`, `quota_admit`, `quota_consume`, `quota_enforce_status`, `quota_meter_status`, `quota_pressure_status` |
| [`dsh-os-eval`](packages/dsh-os-eval/) | Шлюз оценки регрессий: кейсы, базовые линии, вердикт CI | `eval_run`, `eval_watch`, `eval_gate`, `eval_report` |
| [`dsh-os-catalog`](packages/dsh-os-catalog/) | Каталог возможностей по намерениям для инструментов/плагинов/MCP | `capability_search`, `capability_preflight`, `capability_register` |
| [`dsh-os-registry`](packages/dsh-os-registry/) | Локальный реестр сервисов и портов для dev-серверов | `service_register`, `service_list`, `service_stop` |

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-os-suite-flow-v5-dark.svg">
  <img src="docs/assets/dsh-os-suite-flow-v5-light.svg" width="100%" alt="Архитектура dsh-os-suite: 6 пакетов, 26 инструментов">
</picture>

*Архитектура: шесть пакетов → 26 инструментов → единый слой наблюдения.*

## Статус (2026-12-29)

- **288/288 тестов пройдено** (`npm test`; шесть пакетов).
- **Защита ветки**: `main` требует PR и прохождения CI/CodeQL; force-push запрещён.
- **Подтверждение происхождения**: релизы GitHub содержат `.intoto.jsonl` из npm attestation.
- **Публикация**: npm Trusted Publishing (OIDC), проверено на `v0.2.6` ([`docs/trusted-publishing.md`](docs/trusted-publishing.md)).
- **Интеграция с хостом**: 5 тестов на реальных сервисах DSH `0.3.0-rc.4` (`npm run test:integration`).
- **Пороги покрытия**: строки 85% / функции 80% / ветви 70% (`npm run test:coverage`).
- **26 инструментов** зарегистрированы через `defineTool`; все шесть точек входа проходят `apply()` в фиктивном контексте Cordis.
- **Проверка имён**: см. [NAME-CHECK.md](NAME-CHECK.md).
- **Предаудит**: [AUDIT.md](AUDIT.md) (архив; три замечания исправлены в `0.2.x`).
- **Статус версий**: последняя версия в npm — `0.2.6` (2026-12-19); текущая версия репозитория `0.2.7` подготовлена, но ещё не опубликована.

## Установка

```sh
dsh plugin --profile web add dsh-os-trace
dsh plugin --profile web add dsh-os-lease
dsh plugin --profile web add dsh-os-quota
dsh plugin --profile web add dsh-os-eval
dsh plugin --profile web add dsh-os-catalog
dsh plugin --profile web add dsh-os-registry
```

## Быстрый старт

![Демонстрация тестов dsh-os-suite](docs/assets/dsh-os-suite-demo.gif)

```sh
npm install
npm test

# Проверить содержимое tarball без публикации
cd packages/dsh-os-trace && npm pack --dry-run
```

Каждый пакет включает `src/`, `cordis.patch.yml`, 11 стандартных README, `DESIGN.md`, `LICENSE` и объявляет `dsh.bundle.patch` и `engines.dsh`.

## Правила проектирования

- Ядро (`src/core.js`) **не** импортирует `@deepseek-ai/*`; тесты выполняются офлайн.
- Точка входа плагина только регистрирует инструменты и вызывает ядро.
- Каждый инструмент явно задаёт схемы `parameters` и `output`.
- Документация описывает только реально реализованное поведение; ограничения указаны в README пакетов.
- Ядро не обращается к сети, файловой системе и секретам.

## Лицензия

Apache-2.0. См. файл `LICENSE` в каталоге каждого пакета.
