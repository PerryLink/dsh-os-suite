# dsh-os-eval

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> Portões de avaliação de regressão para agentes DSH: casos, comparação com baselines e veredictos de CI.
> Versão atual do repositório `0.2.7` (pendente de publicação); última versão no npm `0.2.6` · Apache-2.0 · Projeto comunitário sem afiliação com a DeepSeek.

## Por que existe

Alterações em prompts ou ferramentas podem causar regressões silenciosas. `dsh-os-eval` oferece casos declarativos, avaliação de sessões gravadas ou ao vivo, baselines p50 e um veredicto único `PASS`/`WARN`/`FAIL`.

## Instalação

Instalar a versão publicada no npm (`0.2.6`):

```sh
dsh plugin --profile <name> add dsh-os-eval
```

Ou instalar localmente deste repositório (`0.2.7`, pendente de publicação):

```sh
npm install
node --test packages/dsh-os-eval/test/*.test.js
dsh plugin --profile <name> add ./packages/dsh-os-eval
```

Chaves de configuração: `cases`, `baselines`.

## Ferramentas

Registra quatro ferramentas: `eval_run`, `eval_watch`, `eval_gate`, `eval_report`.

## API de sessão gravada (`dsh-os-eval/session`)

Exporta `evaluate`, `parseSessionJsonl`, `readSessionFile`, `replay` e `trajectoryOf`.

## API de sessão ao vivo (`dsh-os-eval/live`)

Exporta `attach`, `evaluateLive`, `readLiveSession` e `snapshotToJsonl` para leitura exata via `ctx.sessionQuery.readSession(sessionId)`.

## API de observador ao vivo (`dsh-os-eval/watch`)

Exporta `createWatcher({ ctx, sessionId })`, assinando `session/event` em memória apenas após `attach()` explícito.

## Pontuação

Todas as verificações em `expect` (`contains`, `equals`, `maxSteps`, `maxTokens`) precisam passar; exceções do runner registram `FAIL`.

## Permissões e dados

Sem chamadas a modelos, rede ou shell; `eval_report` emite apenas resumos e o estado permanece apenas em memória.

## Limitações (0.2.7)

Sem `.jsonl.zstd`, varredura de diretórios ou runners assíncronos; mantém apenas a última execução por caso.

## Verificação de nome (2026-11-14)

Verificado no npm e no GitHub antes da implementação inicial.

## Desenvolvimento

```sh
node --test packages/dsh-os-eval/test/*.test.js
node --check packages/dsh-os-eval/src/*.js
```

## Licença

Apache-2.0. Veja [LICENSE](./LICENSE). Projeto comunitário independente, não oficial da DeepSeek.

## Compatibilidade com DSH

Compatível com DeepSeek Harness `0.4.0-rc.1` (`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
