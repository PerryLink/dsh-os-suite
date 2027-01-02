<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-os-suite-hero-en-dark.webp">
  <img src="docs/assets/dsh-os-suite-hero-en-light.webp" width="100%" alt="dsh-os-suite: DSH용 6개 거버넌스 플러그인">
</picture>

# dsh-os-suite

**DeepSeek Harness(DSH)에 부족한 거버넌스 계층을 보완하는 6개 플러그인: 인과 추적, 워크스페이스 리스, 권고형 쿼터, 평가 게이트, 역량 카탈로그, 서비스 레지스트리.**

*누가 실행 중인지, 무엇을 소비했는지, 왜 발생했는지, 장애 후 어떻게 재개할지, 무엇이 X를 수행할 수 있는지, 변경으로 악화되지 않았는지 — 6개 `defineTool` 패키지의 총 26개 도구, 오프라인 코어 테스트 및 5개 호스트 통합 테스트 제공. 저장소 현재 버전 `0.2.8`.*

최근 검증: DeepSeek Harness `dsh-v0.4.1-alpha.1` (2027-01-02, Node `^24.22.3 || >=26.13.1`).

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[보안](SECURITY.md) · [기여](CONTRIBUTING.md) · [변경 이력](CHANGELOG.md) · [라이선스](LICENSE)

</div>

> **커뮤니티 프로젝트입니다. DeepSeek과 제휴, 후원 또는 공식 보증 관계가 없습니다.**
> Apache-2.0, SLA 없음, 무보증. 초기 MVP; npm 최신 배포 버전은 `0.2.7`(2026-12-29), 저장소 현재 버전은 `0.2.8`(미배포)입니다.

DSH는 세션, 도구, 에이전트 루프, 샌드박스, 승인, 잡, 팀, 워크트리, MCP를 이미 갖추고 있습니다. 부족한 부분은 **신경계**이며, 이 6개 패키지가 해당 거버넌스 계층을 채웁니다.

## 포함 패키지

| 패키지 | 보완 영역 | 도구 |
|---|---|---|
| [`dsh-os-trace`](packages/dsh-os-trace/) | 인과 감사 및 변조 방지 증거 번들 | `trace_query`, `trace_why`, `trace_export`, `trace_verify`, `trace_live_status` |
| [`dsh-os-lease`](packages/dsh-os-lease/) | 워크스페이스 리스 및 다중 파일 트랜잭션 계획 | `workspace_lease`, `workspace_apply`, `workspace_rollback`, `workspace_status` |
| [`dsh-os-quota`](packages/dsh-os-quota/) | 권고형 token/job/디스크 예산 및 허용 결정 | `quota_status`, `quota_set`, `quota_admit`, `quota_consume`, `quota_enforce_status`, `quota_meter_status`, `quota_pressure_status` |
| [`dsh-os-eval`](packages/dsh-os-eval/) | 회귀 평가 게이트: 케이스, 베이스라인, CI 판정 | `eval_run`, `eval_watch`, `eval_gate`, `eval_report` |
| [`dsh-os-catalog`](packages/dsh-os-catalog/) | 도구·플러그인·MCP 의도 기반 역량 카탈로그 | `capability_search`, `capability_preflight`, `capability_register` |
| [`dsh-os-registry`](packages/dsh-os-registry/) | 개발 서버용 로컬 서비스 및 포트 레지스트리 | `service_register`, `service_list`, `service_stop` |

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-os-suite-flow-v5-dark.svg">
  <img src="docs/assets/dsh-os-suite-flow-v5-light.svg" width="100%" alt="dsh-os-suite 구조도: 6개 패키지 26개 도구">
</picture>

*구조: 6개 패키지 → 26개 도구 → 통합 읽기 전용 거버넌스 뷰.*

## 상태 (2027-01-02)

- **288/288 테스트 통과** (`npm test`; 6개 패키지).
- **브랜치 보호**: `main`은 PR 및 CI/CodeQL 통과 필수, 강제 푸시 금지.
- **출시 출처 증명**: 배포된 GitHub 릴리스에 npm attestation 기반 `.intoto.jsonl` 첨부.
- **배포 인증**: npm Trusted Publishing(OIDC), `v0.2.7`에서 검증 완료([`docs/trusted-publishing.md`](docs/trusted-publishing.md)).
- **호스트 서비스 통합**: 실제 DSH `0.3.0-rc.4` 서비스 패키지 대상 5개 통합 테스트(`npm run test:integration`).
- **커버리지 게이트**: 행 85% / 함수 80% / 분기 70%(`npm run test:coverage`).
- **26개 도구**를 `defineTool`로 등록하며 6개 진입점 모두 fake Cordis context에서 `apply()` 가능.
- **이름 검증**: [NAME-CHECK.md](NAME-CHECK.md) 참조.
- **사전 감사**: [AUDIT.md](AUDIT.md)(이력; 3개 항목은 `0.2.x`에서 수정됨).
- **버전 상태**: npm 최신 배포 버전은 `0.2.7`(2026-12-29); 저장소 현재 버전 `0.2.8`은 호환 준비 완료, 미배포.

## 설치

```sh
dsh plugin --profile web add dsh-os-trace
dsh plugin --profile web add dsh-os-lease
dsh plugin --profile web add dsh-os-quota
dsh plugin --profile web add dsh-os-eval
dsh plugin --profile web add dsh-os-catalog
dsh plugin --profile web add dsh-os-registry
```

## 빠른 시작

![dsh-os-suite 테스트 실행 데모](docs/assets/dsh-os-suite-demo.gif)

```sh
npm install
npm test

# 배포 없이 tarball 내용만 확인
cd packages/dsh-os-trace && npm pack --dry-run
```

각 패키지는 `src/`, `cordis.patch.yml`, 11개 언어 README, `DESIGN.md`, `LICENSE`를 포함하며 `dsh.bundle.patch`와 `engines.dsh`를 선언합니다.

## 설계 규칙

- 코어 로직(`src/core.js`)은 `@deepseek-ai/*`를 import하지 않으며 오프라인으로 테스트됩니다.
- 플러그인 진입점은 도구 등록과 코어 호출만 수행합니다.
- 모든 도구는 `parameters`와 `output` 스키마를 명시적으로 선언합니다.
- 실제 구현된 MVP 동작만 문서화하며 제한 사항은 각 패키지 README에 명시합니다.
- 코어는 네트워크 호출, 파일 쓰기, 비밀 키 저장을 수행하지 않습니다.

## 라이선스

Apache-2.0. 각 패키지 디렉터리의 `LICENSE`를 참고하세요.
