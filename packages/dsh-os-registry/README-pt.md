# dsh-os-registry

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **Projeto comunitário. Sem afiliação, patrocínio ou endosso da DeepSeek.** Apache-2.0. Sem SLA nem garantia.
> Última versão publicada no npm: `0.2.7`. Versão atual do repositório: `0.2.8` (pendente de publicação).

Registro local de serviços e portas para servidores de desenvolvimento iniciados por agentes DSH: alocação de portas, leases com TTL e liberação automática ao expirar.

## Por quê

Quando agentes iniciam vários servidores locais, conflitos de porta e servidores esquecidos são comuns. `dsh-os-registry` reserva portas via `service_register`, libera via `service_stop` e recupera leases expirados automaticamente via TTL.

## Instalação

Requisitos: Node.js `^24.22.3 || >=26.13.1`, DSH `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0` (ESM puro + JSDoc).

Instalar a versão publicada no npm (`0.2.7`):

```sh
dsh plugin --profile <name> add dsh-os-registry
```

Ou instalar localmente a partir deste repositório (`0.2.8`, pendente de publicação):

```sh
dsh plugin --profile <name> add ./packages/dsh-os-registry
```

## Três ferramentas

- `service_register`: reserva uma porta solicitada ou aloca a menor livre do pool `4100-4199` com `name`, `owner`, `ttlMs` (`1800000`) e `pid` opcional.
- `service_list`: lista os serviços ativos após limpar leases expirados.
- `service_stop`: libera o lease registrado por `id` ou `port`.

## Permissões e dados

- Registro em memória (`src/core.js` sem imports de `@deepseek-ai/*`); sem controle de processos do SO, sem rede, sem disco e sem segredos.
- Reiniciar o DSH limpa todos os leases em memória.

## Limitações

- Apenas consultivo; não abre sockets nem encerra processos do sistema.
- Processo único em memória, sem compartilhamento entre processos DSH.
- Expiração por relógio local, sem heartbeat.

## Verificação de nome

Verificado no npm e no GitHub antes da publicação inicial.

## Licença

Apache-2.0. Veja [LICENSE](./LICENSE). Projeto comunitário, não oficial da DeepSeek.

## Compatibilidade com DSH

Compatível com DeepSeek Harness `0.4.0-rc.1` (`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
