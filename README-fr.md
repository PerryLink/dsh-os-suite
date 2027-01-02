<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-os-suite-hero-en-dark.webp">
  <img src="docs/assets/dsh-os-suite-hero-en-light.webp" width="100%" alt="dsh-os-suite : six plugins de gouvernance pour DSH">
</picture>

# dsh-os-suite

**Six plugins de gouvernance pour les couches absentes de DeepSeek Harness (DSH) : trace causale, baux d'espace de travail, quotas consultatifs, portes d'évaluation, catalogue de capacités et registre de services.**

*Qui s'exécute, que consomme-t-il, pourquoi cela s'est produit, comment reprendre après un crash, qui peut faire X et si un changement a dégradé le système — 26 outils dans six paquets `defineTool`, logique cœur hors ligne, 5 tests d'intégration hôte, version actuelle du dépôt `0.2.7`.*

Dernière vérification : DeepSeek Harness `dsh-v0.4.1-alpha.1` (2026-12-29, Node `^24.22.3 || >=26.13.1`).

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[Sécurité](SECURITY.md) · [Contribuer](CONTRIBUTING.md) · [Changelog](CHANGELOG.md) · [Licence](LICENSE)

</div>

> **Projet communautaire. Non affilié, non sponsorisé et non approuvé par DeepSeek.**
> Apache-2.0, sans SLA ni garantie. MVP initial ; la dernière version publiée sur npm est `0.2.6` (2026-12-19), la version actuelle du dépôt est `0.2.7` (non encore publiée).

DSH dispose déjà des organes d'un OS d'agents — sessions, outils, boucle d'agent, sandbox, approbations, jobs, équipes, worktrees, MCP. Il lui manque le **système nerveux** : ces six paquets comblent cette couche.

## Paquets inclus

| Paquet | Couche couverte | Outils |
|---|---|---|
| [`dsh-os-trace`](packages/dsh-os-trace/) | Audit causal et bundles de preuves infalsifiables | `trace_query`, `trace_why`, `trace_export`, `trace_verify`, `trace_live_status` |
| [`dsh-os-lease`](packages/dsh-os-lease/) | Baux d'espace de travail et plans multi-fichiers | `workspace_lease`, `workspace_apply`, `workspace_rollback`, `workspace_status` |
| [`dsh-os-quota`](packages/dsh-os-quota/) | Budgets consultatifs token/job/disque et admission | `quota_status`, `quota_set`, `quota_admit`, `quota_consume`, `quota_enforce_status`, `quota_meter_status`, `quota_pressure_status` |
| [`dsh-os-eval`](packages/dsh-os-eval/) | Porte d'évaluation de régression : cas, bases, CI | `eval_run`, `eval_watch`, `eval_gate`, `eval_report` |
| [`dsh-os-catalog`](packages/dsh-os-catalog/) | Catalogue de capacités par intention (outils/plugins/MCP) | `capability_search`, `capability_preflight`, `capability_register` |
| [`dsh-os-registry`](packages/dsh-os-registry/) | Registre local de services et ports de développement | `service_register`, `service_list`, `service_stop` |

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-os-suite-flow-v5-dark.svg">
  <img src="docs/assets/dsh-os-suite-flow-v5-light.svg" width="100%" alt="Architecture dsh-os-suite : 6 paquets, 26 outils">
</picture>

*Architecture : six paquets → 26 outils → une couche de gouvernance en lecture seule.*

## État (2026-12-29)

- **288/288 tests réussis** (`npm test` ; six paquets).
- **Protection de branche** : `main` exige PR et checks CI/CodeQL ; force-push interdit.
- **Provenance de publication** : les releases GitHub incluent `.intoto.jsonl` via attestation npm.
- **Authentification npm** : Trusted Publishing (OIDC) vérifié sur `v0.2.6` ([`docs/trusted-publishing.md`](docs/trusted-publishing.md)).
- **Intégration services hôte** : 5 tests montés sur DSH `0.3.0-rc.4` (`npm run test:integration`).
- **Seuils de couverture** : lignes 85 % / fonctions 80 % / branches 70 % (`npm run test:coverage`).
- **26 outils** déclarés via `defineTool` ; les six points d'entrée passent `apply()` sur un contexte Cordis simulé.
- **Vérification des noms** : voir [NAME-CHECK.md](NAME-CHECK.md).
- **Audit préalable** : [AUDIT.md](AUDIT.md) (historique ; trois points corrigés en `0.2.x`).
- **Versions** : dernière version publiée sur npm `0.2.6` (2026-12-19) ; version du dépôt `0.2.7` préparée, en attente de publication.

## Installation

```sh
dsh plugin --profile web add dsh-os-trace
dsh plugin --profile web add dsh-os-lease
dsh plugin --profile web add dsh-os-quota
dsh plugin --profile web add dsh-os-eval
dsh plugin --profile web add dsh-os-catalog
dsh plugin --profile web add dsh-os-registry
```

## Démarrage rapide

![Démo des tests dsh-os-suite](docs/assets/dsh-os-suite-demo.gif)

```sh
npm install
npm test

# Inspecter le tarball d'un paquet sans publier
cd packages/dsh-os-trace && npm pack --dry-run
```

Chaque paquet contient `src/`, `cordis.patch.yml`, les 11 README standards, `DESIGN.md`, `LICENSE`, et déclare `dsh.bundle.patch` et `engines.dsh`.

## Règles de conception

- La logique cœur (`src/core.js`) n'importe aucun `@deepseek-ai/*` ; les tests tournent hors ligne.
- Le point d'entrée du plugin enregistre uniquement les outils et appelle le cœur.
- Chaque outil déclare explicitement ses schémas `parameters` et `output`.
- La documentation reflète strictement le périmètre réel ; les limites figurent dans chaque README.
- Le cœur n'accède ni au réseau, ni au disque, ni aux secrets.

## Licence

Apache-2.0. Voir le fichier `LICENSE` dans chaque dossier de paquet.
