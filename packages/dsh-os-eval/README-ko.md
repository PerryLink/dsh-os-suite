# dsh-os-eval

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> DSH 에이전트를 위한 회귀 평가 게이트: 케이스 정의, 베이스라인 비교 및 CI 판정.
> 저장소 현재 버전 `0.2.8`(미배포), npm 최신 배포 버전 `0.2.7` · Apache-2.0 · DeepSeek과 무관한 커뮤니티 프로젝트.

## 왜 필요한가

프롬프트나 도구 변경 시 발생하는 토큰 증가와 지시 손상을 감지하기 위해 선언형 케이스, 녹화/실시간 세션 채점, p50 베이스라인 비교, 단일 `PASS`/`WARN`/`FAIL` 판정을 제공합니다.

## 설치

npm 배포판(최신 `0.2.7`) 설치:

```sh
dsh plugin --profile <name> add dsh-os-eval
```

저장소 로컬 설치(`0.2.8`, 미배포):

```sh
npm install
node --test packages/dsh-os-eval/test/*.test.js
dsh plugin --profile <name> add ./packages/dsh-os-eval
```

설정 키: `cases`, `baselines`.

## 도구

`eval_run`, `eval_watch`, `eval_gate`, `eval_report` 4개 도구를 등록합니다.

## 녹화 세션 API (`dsh-os-eval/session`)

`evaluate`, `parseSessionJsonl`, `readSessionFile`, `replay`, `trajectoryOf`를 제공합니다.

## 실시간 세션 API (`dsh-os-eval/live`)

`attach`, `evaluateLive`, `readLiveSession`, `snapshotToJsonl`을 통해 `ctx.sessionQuery.readSession(sessionId)`를 1회 정확 조회합니다.

## 실시간 워처 API (`dsh-os-eval/watch`)

`createWatcher({ ctx, sessionId })`는 명시적 `attach()` 이후에만 `session/event`를 메모리에 구독합니다.

## 채점 규칙

`expect`의 `contains`, `equals`, `maxSteps`, `maxTokens`를 모두 만족해야 하며 러너 예외는 `FAIL`로 기록됩니다.

## 권한 및 데이터

모델 호출·네트워크·셸 실행이 없으며 리포트는 요약만 포함하고 모든 상태는 메모리에만 유지됩니다.

## 제한 사항 (0.2.8)

`.jsonl.zstd`, 디렉터리 탐색, 비동기 러너를 지원하지 않으며 케이스당 최신 1회 실행만 유지합니다.

## 이름 검증 (2026-11-14)

초기 구현 전 npm 및 GitHub 이름 검증을 완료했습니다.

## 개발

```sh
node --test packages/dsh-os-eval/test/*.test.js
node --check packages/dsh-os-eval/src/*.js
```

## 라이선스

Apache-2.0 ([LICENSE](./LICENSE) 참조). 독립 커뮤니티 프로젝트이며 DeepSeek 공식 제품이 아닙니다.

## DSH 호환성

DeepSeek Harness `0.4.0-rc.1` 호환 (`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
