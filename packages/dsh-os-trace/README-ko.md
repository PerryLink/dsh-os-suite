# dsh-os-trace

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **커뮤니티 프로젝트입니다. DeepSeek과 제휴, 후원 또는 공식 보증 관계가 없습니다.** Apache-2.0, SLA 없음, 무보증.
> npm 최신 배포 버전: `0.2.6` / 저장소 현재 버전: `0.2.7` (미배포).

DSH 에이전트 실행을 위한 인과 감사 및 변조 방지 증거 번들 플러그인입니다. span을 부모-자식 인과 체인으로 연결하고 SHA-256 해시 체인으로 봉인하며 마스킹·서명·검증을 제공합니다.

## 왜 필요한가

평면 세션 로그만으로는 tool/subagent/job 간 인과 관계와 변조 여부를 증명하기 어렵습니다. `dsh-os-trace`는 오프라인 OTLP/JSON 및 W3C `traceparent` 상호운용과 함께 검증 가능한 감사 계층을 추가합니다.

## 설치

요구 사항: Node.js `^24.22.3 || >=26.13.1`, DSH `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`.

npm 배포판(최신 `0.2.6`) 설치:

```sh
dsh plugin --profile <name> add dsh-os-trace
```

저장소 로컬 설치(현재 버전 `0.2.7`, 미배포):

```sh
dsh plugin --profile <name> add ./packages/dsh-os-trace
```

설정 키는 `ingest`(기본 `true`), `dataFile`, `spans`, `secret`(기본 `TESTATUM_KEY`)을 지원합니다.

## 다섯 가지 도구

- `trace_query`: 세션·종류·상태·agentPath·시간 범위로 span을 조회합니다.
- `trace_why`: `parentId`를 추적해 특정 span의 인과 경로를 설명합니다.
- `trace_export`: v1 해시 체인 번들을 내보내며 `redact` 마스킹과 `sign: true` HMAC 서명을 지원합니다.
- `trace_verify`: 해시 체인과 서명 무결성을 검증하고 첫 번째 손상 span을 보고합니다.
- `trace_live_status`: 실시간 수집 상태, 수집 건수, 실행 중인 span 수를 반환합니다.

## OTLP/JSON 및 W3C `traceparent` 상호운용 (오프라인)

`./otlp`, `./w3c`, `dsh-os-trace` CLI로 오프라인 변환을 제공합니다. OTLP/gRPC, protobuf, OTel Collector는 포함하지 않습니다.

## 증거 형식

완료된 span은 수집 순서대로 `sha256(prevHash + canonicalJson(spanWithoutHash))`로 연결되며, `sign: true` 시 HMAC-SHA256 서명을 추가합니다.

## 권한 및 데이터

- 읽기 전용 이벤트 구독(`ingest`) 및 시작 시 선택적 `dataFile` / `spans` 읽기만 수행합니다.
- 플러그인 도구는 파일 쓰기·네트워크·자식 프로세스를 사용하지 않습니다(CLI는 `--out` 지정 시에만 쓰기).
- `secret` / `TESTATUM_KEY`는 번들이나 로그에 노출되지 않습니다.

## 제한 사항

- 오프라인 OTLP/JSON 및 `traceparent` 문자열 변환만 지원하며 OTel 런타임에 연결되지 않습니다.
- 실행 중인 span은 종료 후에만 체인에 포함되며 단일 프로세스 메모리 저장소입니다.
- 공유 키 HMAC은 공개 투명성 로그가 아닙니다.

## 이름 검증

초기 배포 전 npm 및 GitHub 이름 검증을 완료했습니다.

## 개발

```sh
node --test packages/dsh-os-trace/test/*.test.js
node --check packages/dsh-os-trace/src/*.js
```

## 라이선스

Apache-2.0 ([LICENSE](./LICENSE) 참조). 독립 커뮤니티 프로젝트이며 DeepSeek 공식 제품이 아닙니다.

## DSH 호환성

DeepSeek Harness `0.4.0-rc.1` 호환 (`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
