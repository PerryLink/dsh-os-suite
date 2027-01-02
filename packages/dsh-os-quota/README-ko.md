# dsh-os-quota

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> 커뮤니티 프로젝트(DeepSeek과 무관). Apache-2.0, SLA 없음.
> 저장소 현재 버전 `0.2.8`(미배포), npm 최신 배포 버전 `0.2.7`.

DSH 에이전트용 token·잡·디스크 예산 거버넌스 플러그인: 허용 판정, 선택적 실행 전 차단, 자동 세션 계량, 컨텍스트 압력 게이트를 제공합니다.

## 왜 필요한가

스코프별 예산 원장과 `ok`/`soft`/`hard` 허용 결정을 제공합니다. 기본은 권고 모드이며 옵션 활성화 시에만 호스트 훅에 연결됩니다.

## 설치

npm 배포판(최신 `0.2.7`) 설치:

```sh
dsh plugin --profile <name> add dsh-os-quota
```

저장소 로컬 설치(`0.2.8`, 미배포):

```sh
npm install
node --test packages/dsh-os-quota/test/*.test.js
dsh plugin --profile <name> add ./packages/dsh-os-quota
```

설정 키: `limits`, `softRatio`, `windowMs`, `scopes`, `enforce`, `autoMeter`, `scopeOf`, `pressureLimit`, `killJobs`.

## 도구

7개 도구 등록: `quota_status`, `quota_set`, `quota_admit`, `quota_consume`, `quota_enforce_status`, `quota_meter_status`, `quota_pressure_status`.

## 실행 전 강제 (선택)

`enforce: true`(선택 `scopeOf`)로 `tools/pre-execute` 게이트를 활성화합니다.

## 자동 세션 계량 (선택)

`autoMeter: true`로 세션 이벤트의 토큰 사용량을 중복 제거해 자동 기록합니다.

## 컨텍스트 압력 게이트 (선택)

`pressureLimit` 초과 시 도구 호출을 거부하며 `killJobs: true` 시 실행 중 잡 중단을 요청합니다(LLM 요청은 중단하지 않음).

## 권한 및 데이터

순수 메모리 원장으로 네트워크·디스크 쓰기·비밀 키가 없습니다.

## 제한 사항 (MVP)

기본은 권고 전용이며 샌드박스나 인가 경계를 대체하지 않습니다. 재시작 시 초기화됩니다.

## 이름 검증 (2026-11-14)

초기 배포 전 npm 및 GitHub 이름 검증을 완료했습니다.

## 개발

```sh
node --test packages/dsh-os-quota/test/*.test.js
node --check packages/dsh-os-quota/src/*.js
```

## 라이선스

Apache-2.0 ([LICENSE](./LICENSE) 참조). 독립 커뮤니티 프로젝트이며 DeepSeek 공식 제품이 아닙니다.

## DSH 호환성

DeepSeek Harness `0.4.0-rc.1` 호환 (`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
