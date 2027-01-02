# dsh-os-lease

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **커뮤니티 프로젝트입니다. DeepSeek과 제휴, 후원 또는 공식 보증 관계가 없습니다.** Apache-2.0, SLA 없음, 무보증.
> npm 최신 배포 버전: `0.2.6` / 저장소 현재 버전: `0.2.7` (미배포).

병렬 DSH 에이전트를 위한 워크스페이스 경로 리스, 교체 가능한 파일 락, 다중 파일 트랜잭션 계획 플러그인입니다. 기본값은 dry-run이며 `apply: true`와 `root` 설정 시에만 원자적 파일 쓰기와 저널 롤백을 수행합니다.

## 왜 필요한가: worktree는 격리이지 조율이 아니다

`git worktree`는 빌드 격리를 제공하지만 공유 워크스페이스 내 동시 편집을 조율하지 못합니다. 경로 리스와 2단계 패치셋 계획으로 이를 보완합니다.

## 설치

npm 배포판(최신 `0.2.6`) 설치:

```sh
dsh plugin --profile <name> add dsh-os-lease
```

저장소 로컬 설치(`0.2.7`, 미배포):

```sh
npm install
node --test packages/dsh-os-lease/test/*.test.js
dsh plugin --profile <name> add ./packages/dsh-os-lease
```

설정 키: `apply`, `root`, `verifyBefore`, `lockProvider`, `lockTtlMs`, `lockOwner`.

## 도구

4개 도구를 등록하며 `./apply`와 `./lock` 서브패스를 제공합니다:

- `workspace_lease`: TTL 기반 경로 세그먼트 배타 리스 획득/갱신/해제.
- `workspace_apply`: 다중 파일 패치셋 준비 및 커밋(기본 dry-run, `apply: true` + `root` 시 파일별 원자 쓰기 및 저널 기록).
- `workspace_rollback`: 저널 기반 멱등 롤백 수행.
- `workspace_status`: 파일 본문을 노출하지 않고 활성 리스와 패치셋 상태 조회.

## 권한 및 데이터

- 기본 모드에서는 디스크 I/O가 없습니다. 쓰기 활성화 시 정규화된 `root`와 `<root>/.dsh-os-lease/`만 사용하며 심볼릭 링크를 거부합니다.
- 리스는 메모리에, 저널과 락은 디스크에 유지됩니다.

## 제한 사항

- 기본은 계획 전용이며 크로스 호스트 락은 [`docs/cross-host-locks.md`](docs/cross-host-locks.md)를 참고하세요.
- 파일 단위 원자성만 보장하며 다중 파일 크래시 원자성은 아닙니다. 롤백 후 저널은 수동 정리해야 합니다.

## 이름 검증

2026-11-14 npm 및 GitHub 이름 검증 완료.

## 테스트

```sh
node --test packages/dsh-os-lease/test/*.test.js
```

## 라이선스

[Apache-2.0](./LICENSE). 독립 커뮤니티 프로젝트이며 DeepSeek 공식 제품이 아닙니다.

## DSH 호환성

DeepSeek Harness `0.4.0-rc.1` 호환 (`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
