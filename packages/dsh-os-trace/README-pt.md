# dsh-os-trace

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **Projeto comunitário. Sem afiliação, patrocínio ou endosso da DeepSeek.** Apache-2.0. Sem SLA nem garantia.
> Última versão publicada no npm: `0.2.7`. Versão atual do repositório: `0.2.8` (pendente de publicação).

Auditoria causal e pacotes de evidência à prova de adulteração para execuções de agentes DSH: encadeia spans via `parentId`, sela cadeia SHA-256 e oferece exportação, redação, assinatura HMAC-SHA256 e verificação.

## Por quê

Logs planos de sessão não revelam grafos causais entre ferramentas, subagentes e jobs nem geram evidência verificável. `dsh-os-trace` entrega essa camada com interoperabilidade offline de OTLP/JSON e W3C `traceparent`.

## Instalação

Requisitos: Node.js `^24.22.3 || >=26.13.1`, DSH `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`.

Instalar a versão publicada no npm (`0.2.7`):

```sh
dsh plugin --profile <name> add dsh-os-trace
```

Ou instalar localmente deste repositório (`0.2.8`, pendente de publicação):

```sh
dsh plugin --profile <name> add ./packages/dsh-os-trace
```

Chaves de configuração: `ingest` (padrão `true`), `dataFile`, `spans` e `secret` (ou `TESTATUM_KEY`).

## Cinco ferramentas

- `trace_query`: filtra spans por sessão, tipo, status, agentPath ou intervalo.
- `trace_why`: percorre `parentId` para explicar a cadeia causal de um span.
- `trace_export`: exporta bundle v1 encadeado com `redact` opcional e `sign: true`.
- `trace_verify`: verifica integridade da cadeia e assinatura, indicando o primeiro span inválido.
- `trace_live_status`: mostra status da coleta em tempo real, total ingerido e spans ativos.

## Interoperabilidade offline OTLP/JSON e W3C `traceparent`

Expõe `./otlp`, `./w3c` e a CLI `dsh-os-trace` para conversão offline; não inclui OTLP/gRPC, protobuf ou coletores OTel.

## Formato de evidência

Cada span concluído calcula `sha256(prevHash + canonicalJson(spanWithoutHash))` na ordem de ingestão; `sign: true` adiciona assinatura HMAC-SHA256.

## Permissões e dados

- Assinatura somente leitura (`ingest`) e leitura opcional na inicialização de `dataFile` ou `spans`.
- Ferramentas do plugin não gravam arquivos nem acessam rede; a CLI grava apenas com `--out`.
- `secret` / `TESTATUM_KEY` nunca é exposto em logs ou bundles.

## Limitações

- Apenas interoperabilidade offline OTLP/JSON e `traceparent`, sem runtime OTel.
- Spans em execução entram na cadeia apenas ao finalizar; memória de processo único.
- HMAC com segredo compartilhado não substitui log público de transparência.

## Verificação de nome

Verificado no npm e no GitHub antes da publicação inicial.

## Desenvolvimento

```sh
node --test packages/dsh-os-trace/test/*.test.js
node --check packages/dsh-os-trace/src/*.js
```

## Licença

Apache-2.0. Veja [LICENSE](./LICENSE). Projeto comunitário, não oficial da DeepSeek.

## Compatibilidade com DSH

Compatível com DeepSeek Harness `0.4.0-rc.1` (`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
