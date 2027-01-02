# dsh-os-registry

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **커뮤니티 프로젝트입니다. DeepSeek과 제휴, 후원 또는 공식 보증 관계가 없습니다.** Apache-2.0, SLA 없음, 무보증.
> npm 최신 배포 버전: `0.2.7` / 저장소 현재 버전: `0.2.8` (미배포).

DSH 에이전트가 실행하는 개발 서버를 위한 로컬 서비스 및 포트 레지스트리입니다. 포트 할당, TTL 리스 등록, 만료 시 자동 회수를 제공합니다.

## 왜 필요한가

에이전트가 여러 개발 서버를 동시에 띄우면 포트 충돌과 종료 누락이 자주 발생합니다. `dsh-os-registry`는 실행 전 `service_register`로 포트를 예약하고 완료 후 `service_stop`으로 해제하며, 장애 시 TTL로 자동 회수합니다.

## 설치

요구 사항: Node.js `^24.22.3 || >=26.13.1`, DSH `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0` (순수 ESM + JSDoc, 빌드 단계 없음).

npm 배포판(최신 `0.2.7`) 설치:

```sh
dsh plugin --profile <name> add dsh-os-registry
```

저장소 로컬 설치(현재 버전 `0.2.8`, 미배포):

```sh
dsh plugin --profile <name> add ./packages/dsh-os-registry
```

## 세 가지 도구

- `service_register`: 지정 포트 또는 기본 `4100-4199` 풀의 빈 포트를 예약하고 `name`, `owner`, `ttlMs`(기본 `1800000`), 선택 `pid`를 등록합니다.
- `service_list`: 만료된 항목을 정리한 뒤 활성 서비스 목록을 반환합니다.
- `service_stop`: `id` 또는 `port`로 리스를 해제합니다.

## 권한 및 데이터

- 순수 메모리 레지스트리(`src/core.js`는 `@deepseek-ai/*` 미의존)로 프로세스 제어, 네트워크, 파일 쓰기, 비밀 키 접근이 없습니다.
- DSH 재시작 시 메모리 리스는 초기화됩니다.

## 제한 사항

- 권고형 레지스트리만 제공하며 소켓 바인딩이나 OS 프로세스 종료를 수행하지 않습니다.
- 단일 프로세스 메모리 저장으로 다중 DSH 프로세스 간 공유되지 않습니다.
- TTL은 로컬 시계 기준이며 하트비트가 없습니다.

## 이름 검증

초기 배포 전 npm 및 GitHub 이름 검증을 완료했습니다.

## 라이선스

Apache-2.0 ([LICENSE](./LICENSE) 참조). 독립 커뮤니티 프로젝트이며 DeepSeek 공식 제품이 아닙니다.

## DSH 호환성

DeepSeek Harness `0.4.0-rc.1` 호환 (`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
