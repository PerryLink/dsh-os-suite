# dsh-os-catalog

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **Projeto comunitário. Sem afiliação, patrocínio ou endosso da DeepSeek.** Apache-2.0. Sem SLA nem garantia.
> Última versão publicada no npm: `0.2.7`. Versão atual do repositório: `0.2.8` (pendente de publicação).

`dsh-os-catalog` é um plugin DSH que fornece um catálogo local de capacidades orientado por intenção para ferramentas, plugins, MCP, skills e comandos.

## Por quê

Quando um perfil carrega dezenas de plugins, o gargalo passa a ser descobrir qual capacidade atende a uma intenção. O pacote indexa manifestos compactos (`id`, `intents`, `inputs`, `outputs`, `permissions`, `cost`, `health`) para busca por intenção e pré-verificação antes da chamada.

## Instalação

Instalar a versão publicada no npm (`0.2.7`):

```sh
dsh plugin --profile <name> add dsh-os-catalog
```

Ou instalar a partir deste repositório (versão atual `0.2.8`, pendente de publicação):

```sh
npm install
node --test packages/dsh-os-catalog/test/*.test.js
dsh plugin --profile dev add ./packages/dsh-os-catalog
```

Requisitos: Node `^24.22.3 || >=26.13.1`, DSH `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`. Popule via `capability_register` em execução ou pré-carregue via chave `capabilities`.

## Três ferramentas

- `capability_search`: busca manifestos por intenção e filtros, retornando ranking e motivos.
- `capability_preflight`: valida registro, saúde e permissões antes da execução.
- `capability_register`: registra ou atualiza um manifesto em memória em tempo de execução.

## Permissões e dados

- Índice em memória (`src/core.js` sem imports de `@deepseek-ai/*`); sem rede, sem gravação em disco e sem segredos.
- Reiniciar o DSH limpa registros dinâmicos e recarrega `capabilities` da configuração.

## Limitações

- Pontuação determinística por palavras-chave/intenção, sem busca vetorial.
- Preflight apenas consultivo; não executa ferramentas nem substitui políticas do host.
- Processo único em memória, sem persistência.

## Verificação de nome

Verificado no npm e no GitHub antes da publicação inicial.

## License

Apache-2.0. Veja [LICENSE](./LICENSE).

## Projeto comunitário

Projeto comunitário independente, sem afiliação com a DeepSeek. Sem SLA nem garantia.

## Compatibilidade com DSH

Compatível com DeepSeek Harness `0.4.0-rc.1` (`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
