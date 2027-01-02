# dsh-os-eval

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> Шлюз оценки регрессий для агентов DSH: кейсы, сравнение с базовыми линиями и вердикт CI.
> Текущая версия репозитория `0.2.7` (ещё не опубликована); последняя версия в npm `0.2.6` · Apache-2.0 · Независимый проект сообщества, не связан с DeepSeek.

## Зачем

Изменения промптов или инструментов могут вызывать скрытые регрессии. `dsh-os-eval` предоставляет декларативные кейсы, оценку записанных и живых сессий, базовые линии p50 и единый вердикт `PASS`/`WARN`/`FAIL`.

## Установка

Установка опубликованной версии из npm (`0.2.6`):

```sh
dsh plugin --profile <name> add dsh-os-eval
```

Локальная установка из репозитория (`0.2.7`, ещё не опубликована):

```sh
npm install
node --test packages/dsh-os-eval/test/*.test.js
dsh plugin --profile <name> add ./packages/dsh-os-eval
```

Ключи конфигурации: `cases`, `baselines`.

## Инструменты

Регистрирует четыре инструмента: `eval_run`, `eval_watch`, `eval_gate`, `eval_report`.

## API записанных сессий (`dsh-os-eval/session`)

Экспортирует `evaluate`, `parseSessionJsonl`, `readSessionFile`, `replay` и `trajectoryOf`.

## API живых сессий (`dsh-os-eval/live`)

Экспортирует `attach`, `evaluateLive`, `readLiveSession` и `snapshotToJsonl` для точного чтения через `ctx.sessionQuery.readSession(sessionId)`.

## API живого наблюдателя (`dsh-os-eval/watch`)

Экспортирует `createWatcher({ ctx, sessionId })`, подписываясь на `session/event` в памяти только после явного `attach()`.

## Оценка

Все условия `expect` (`contains`, `equals`, `maxSteps`, `maxTokens`) должны выполняться; исключение runner записывается как `FAIL`.

## Права и данные

Нет вызовов моделей, сети и shell; `eval_report` возвращает только сводку, состояние хранится в памяти.

## Ограничения (0.2.7)

Не поддерживает `.jsonl.zstd`, обход каталогов и асинхронные runner; хранит только последний запуск на кейс.

## Проверка имени (2026-11-14)

Проверено в npm и GitHub перед первой реализацией.

## Разработка

```sh
node --test packages/dsh-os-eval/test/*.test.js
node --check packages/dsh-os-eval/src/*.js
```

## Лицензия

Apache-2.0. См. [LICENSE](./LICENSE). Независимый проект сообщества, не официальный продукт DeepSeek.

## Совместимость с DSH

Совместим с DeepSeek Harness `0.4.0-rc.1` (`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
