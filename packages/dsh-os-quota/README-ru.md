# dsh-os-quota

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> Проект сообщества, не связан с DeepSeek. Apache-2.0, без SLA.
> Текущая версия репозитория `0.2.7` (ещё не опубликована); последняя версия в npm `0.2.6`.

Бюджеты токенов, задач и диска по областям для агентов DSH с решениями допуска, опциональной блокировкой до выполнения, автоучётом сессий и шлюзом давления контекста.

## Зачем

Ведёт журнал расхода по областям и выдаёт решения `ok`/`soft`/`hard`. По умолчанию рекомендательный режим; хуки хоста подключаются только по явному включению.

## Установка

Установка опубликованной версии из npm (`0.2.6`):

```sh
dsh plugin --profile <name> add dsh-os-quota
```

Локальная установка из репозитория (`0.2.7`, ещё не опубликована):

```sh
npm install
node --test packages/dsh-os-quota/test/*.test.js
dsh plugin --profile <name> add ./packages/dsh-os-quota
```

Ключи конфигурации: `limits`, `softRatio`, `windowMs`, `scopes`, `enforce`, `autoMeter`, `scopeOf`, `pressureLimit`, `killJobs`.

## Инструменты

Регистрирует семь инструментов: `quota_status`, `quota_set`, `quota_admit`, `quota_consume`, `quota_enforce_status`, `quota_meter_status`, `quota_pressure_status`.

## Блокировка до выполнения (опционально)

При `enforce: true` (и опциональном `scopeOf`) подключается шлюз `tools/pre-execute`.

## Автоматический учёт сессии (опционально)

При `autoMeter: true` расход токенов из событий сессии учитывается с дедупликацией.

## Шлюз давления контекста (опционально)

При `pressureLimit` перед вызовом инструмента проверяется `ctx.tokenMeter.contextPressure`, а `killJobs: true` запрашивает остановку активных задач.

## Права и данные

Журнал в памяти; без сети, записи на диск и секретов.

## Ограничения (MVP)

По умолчанию рекомендательный режим; не заменяет песочницу или авторизацию; очищается при перезапуске.

## Проверка имени (2026-11-14)

Проверено в npm и GitHub перед первичным релизом.

## Разработка

```sh
node --test packages/dsh-os-quota/test/*.test.js
node --check packages/dsh-os-quota/src/*.js
```

## Лицензия

Apache-2.0 ([LICENSE](./LICENSE)). Независимый проект сообщества, не официальный продукт DeepSeek.

## Совместимость с DSH

Совместим с DeepSeek Harness `0.4.0-rc.1` (`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
