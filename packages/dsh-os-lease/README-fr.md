# dsh-os-lease

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **Projet communautaire. Non affilié, non sponsorisé et non approuvé par DeepSeek.** Apache-2.0. Sans SLA ni garantie.
> Dernière version publiée sur npm : `0.2.7`. Version actuelle du dépôt : `0.2.8` (en attente de publication).

Baux de chemins d'espace de travail, verrous enfichables et plans de transaction multi-fichiers pour agents DSH parallèles : mode dry-run par défaut, avec écriture atomique par fichier et rollback par journal via `apply: true` et `root`.

## Pourquoi : les worktrees isolent mais ne coordonnent pas

`git worktree` résout l'isolation de build, pas la coordination sur un espace partagé. Les baux TTL et les patchsets en deux phases apportent cette coordination.

## Installation

Installer la version publiée sur npm (`0.2.7`) :

```sh
dsh plugin --profile <name> add dsh-os-lease
```

Ou installer localement depuis ce dépôt (`0.2.8`, non encore publiée) :

```sh
npm install
node --test packages/dsh-os-lease/test/*.test.js
dsh plugin --profile <name> add ./packages/dsh-os-lease
```

Clés de configuration : `apply`, `root`, `verifyBefore`, `lockProvider`, `lockTtlMs`, `lockOwner`.

## Outils

Enregistre quatre outils et expose `./apply` et `./lock` :

- `workspace_lease` : acquiert, renouvelle ou libère des baux exclusifs par segment de chemin avec TTL.
- `workspace_apply` : prépare et valide des patchsets multi-fichiers (dry-run par défaut ; écriture atomique + journal avec `apply: true` et `root`).
- `workspace_rollback` : restaure les sauvegardes de manière idempotente depuis un journal.
- `workspace_status` : affiche l'état des baux et patchsets sans exposer le contenu des fichiers.

## Permissions et données

- Aucune E/S disque par défaut ; lorsque activé, écrit uniquement sous `root` et `<root>/.dsh-os-lease/` en refusant les liens symboliques.
- Les baux résident en mémoire ; les journaux et verrous persistent sur disque.

## Limites

- Mode plan uniquement par défaut ; voir [`docs/cross-host-locks.md`](docs/cross-host-locks.md) pour le verrouillage multi-hôtes.
- Atomique par fichier et non multi-fichiers en cas de crash ; les journaux annulés sont supprimés manuellement.

## Vérification du nom

Vérifié le 2026-11-14 sur npm et GitHub.

## Tests

```sh
node --test packages/dsh-os-lease/test/*.test.js
```

## Licence

[Apache-2.0](./LICENSE). Projet communautaire indépendant, non officiel DeepSeek.

## Compatibilité DSH

Compatible avec DeepSeek Harness `0.4.0-rc.1` (`engines.dsh` : `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
