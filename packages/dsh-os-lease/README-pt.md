# dsh-os-lease

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **Projeto comunitário. Sem afiliação, patrocínio ou endosso da DeepSeek.** Apache-2.0. Sem SLA nem garantia.
> Última versão publicada no npm: `0.2.7`. Versão atual do repositório: `0.2.8` (pendente de publicação).

Leases de caminhos de workspace, travas plugáveis e planos de transação multiarquivo para agentes DSH paralelos: dry-run por padrão, com escrita atômica por arquivo e rollback por journal ao ativar `apply: true` e `root`.

## Por quê: worktrees isolam, não coordenam

`git worktree` resolve isolamento de build, não coordenação em um workspace compartilhado. Leases com TTL e patchsets em duas fases fecham essa lacuna.

## Instalação

Instalar a versão publicada no npm (`0.2.7`):

```sh
dsh plugin --profile <name> add dsh-os-lease
```

Ou instalar localmente deste repositório (`0.2.8`, pendente de publicação):

```sh
npm install
node --test packages/dsh-os-lease/test/*.test.js
dsh plugin --profile <name> add ./packages/dsh-os-lease
```

Chaves de configuração: `apply`, `root`, `verifyBefore`, `lockProvider`, `lockTtlMs`, `lockOwner`.

## Ferramentas

Registra quatro ferramentas e expõe `./apply` e `./lock`:

- `workspace_lease`: adquire, renova ou libera leases exclusivos por segmento de caminho com TTL.
- `workspace_apply`: prepara e confirma patchsets multiarquivo (dry-run por padrão; gravação atômica + journal com `apply: true` e `root`).
- `workspace_rollback`: restaura backups de forma idempotente a partir de um journal.
- `workspace_status`: consulta leases e patchsets ativos sem expor o conteúdo dos arquivos.

## Permissões e dados

- Sem E/S em disco por padrão; quando habilitado, grava apenas em `root` e `<root>/.dsh-os-lease/`, recusando symlinks.
- Leases vivem em memória; journals e travas persistem em disco.

## Limitações

- Apenas plano por padrão; veja [`docs/cross-host-locks.md`](docs/cross-host-locks.md) para travas entre hosts.
- Atômico por arquivo, não atômico entre múltiplos arquivos em caso de queda; journals revertidos devem ser removidos manualmente.

## Verificação de nome

Verificado em 2026-11-14 no npm e no GitHub.

## Testes

```sh
node --test packages/dsh-os-lease/test/*.test.js
```

## Licença

[Apache-2.0](./LICENSE). Projeto comunitário independente, não oficial da DeepSeek.

## Compatibilidade com DSH

Compatível com DeepSeek Harness `0.4.0-rc.1` (`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
