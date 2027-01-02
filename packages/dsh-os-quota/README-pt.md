# dsh-os-quota

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> Projeto comunitário sem afiliação com a DeepSeek. Apache-2.0, sem SLA.
> Versão atual do repositório `0.2.7` (pendente de publicação); última versão no npm `0.2.6`.

Orçamentos de tokens, jobs e disco por escopo para agentes DSH com decisões de admissão, bloqueio opcional pré-execução, medição automática e portão de pressão de contexto.

## Por quê

Fornece um razão por escopo com decisões `ok`/`soft`/`hard`. É consultivo por padrão e só conecta hooks do host mediante opção explícita.

## Instalação

Instalar a versão publicada no npm (`0.2.6`):

```sh
dsh plugin --profile <name> add dsh-os-quota
```

Ou instalar localmente deste repositório (`0.2.7`, pendente de publicação):

```sh
npm install
node --test packages/dsh-os-quota/test/*.test.js
dsh plugin --profile <name> add ./packages/dsh-os-quota
```

Chaves de configuração: `limits`, `softRatio`, `windowMs`, `scopes`, `enforce`, `autoMeter`, `scopeOf`, `pressureLimit`, `killJobs`.

## Ferramentas

Registra sete ferramentas: `quota_status`, `quota_set`, `quota_admit`, `quota_consume`, `quota_enforce_status`, `quota_meter_status`, `quota_pressure_status`.

## Aplicação pré-execução (opcional)

Com `enforce: true` (e `scopeOf` opcional), conecta `tools/pre-execute` para negar chamadas acima do limite.

## Medição automática de sessão (opcional)

Com `autoMeter: true`, contabiliza tokens de eventos de sessão com deduplicação.

## Portão de pressão de contexto (opcional)

Com `pressureLimit`, verifica `ctx.tokenMeter.contextPressure` antes de chamadas de ferramenta e com `killJobs: true` pede o encerramento de jobs ativos.

## Permissões e dados

Razão em memória; sem rede, sem disco e sem segredos.

## Limitações (MVP)

Consultivo por padrão; não substitui sandbox nem autorização; reinicia ao reiniciar o processo.

## Verificação de nome (2026-11-14)

Verificado no npm e no GitHub antes da publicação inicial.

## Desenvolvimento

```sh
node --test packages/dsh-os-quota/test/*.test.js
node --check packages/dsh-os-quota/src/*.js
```

## Licença

Apache-2.0 ([LICENSE](./LICENSE)). Projeto comunitário independente, não oficial da DeepSeek.

## Compatibilidade com DSH

Compatível com DeepSeek Harness `0.4.0-rc.1` (`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
