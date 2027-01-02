# dsh-os-catalog

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **커뮤니티 프로젝트입니다. DeepSeek과 제휴, 후원 또는 공식 보증 관계가 없습니다.** Apache-2.0, SLA 없음, 무보증.
> npm 최신 배포 버전: `0.2.6` / 저장소 현재 버전: `0.2.7` (미배포).

`dsh-os-catalog`는 DSH 에이전트가 이름 대신 **의도(intent)**로 도구·플러그인·MCP·Skill·명령을 찾고 호출 전 사전 점검을 수행할 수 있는 로컬 역량 카탈로그 플러그인입니다.

## 왜 필요한가

플러그인이 수십 개로 늘어나면 에이전트는 어떤 도구가 목적에 맞는지 파악하기 어렵습니다. 본 플러그인은 각 역량을 매니페스트(`id`, `intents`, `inputs`, `outputs`, `permissions`, `cost`, `health`)로 인덱싱하여 의도 기반 검색과 사전 점검을 제공합니다.

## 설치

npm 배포판(최신 `0.2.6`) 설치:

```sh
dsh plugin --profile <name> add dsh-os-catalog
```

저장소 로컬 설치(현재 저장소 버전 `0.2.7`, 미배포):

```sh
npm install
node --test packages/dsh-os-catalog/test/*.test.js
dsh plugin --profile dev add ./packages/dsh-os-catalog
```

요구 사항: Node `^24.22.3 || >=26.13.1`, DSH `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`. 런타임 `capability_register` 또는 설정 키 `capabilities`로 항목을 채웁니다.

## 세 가지 도구

- `capability_search`: 의도 쿼리와 필터로 역량을 검색하고 점수 및 매칭 사유를 반환합니다.
- `capability_preflight`: 호출 전 등록 여부, 상태(health), 권한 충족 여부를 검증합니다.
- `capability_register`: 런타임에 역량 매니페스트를 등록하거나 갱신합니다.

## 권한 및 데이터

- 순수 메모리 기반 인덱스(`src/core.js`는 `@deepseek-ai/*` 미의존)로 네트워크·파일 쓰기·비밀 키 접근이 없습니다.
- 재시작 시 런타임 등록 항목은 초기화되며 설정의 `capabilities`가 다시 로드됩니다.

## 제한 사항

- 결정론적 키워드/의도 점수 계산이며 임베딩 검색이 아닙니다.
- 사전 점검은 권고용이며 도구를 직접 실행하거나 호스트 정책을 대체하지 않습니다.
- 단일 프로세스 메모리 저장으로 영속화되지 않습니다.

## 이름 검증

초기 배포 전 npm 및 GitHub 이름 중복 검증을 완료했습니다.

## License

Apache-2.0 ([LICENSE](./LICENSE) 참조).

## 커뮤니티 프로젝트

독립 커뮤니티 프로젝트이며 DeepSeek 공식 제품이 아닙니다. SLA 및 보증 없이 제공됩니다.

## DSH 호환성

DeepSeek Harness `0.4.0-rc.1` 호환 (`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
