# 카카오톡 클론코딩
<desc>개발 기간|2025-02-01 ~ 2025-03-07</desc>
<desc>프레임워크|NestJS</desc>
<desc>프로젝트 유형|사이드 프로젝트</desc>
<desc>역할|백엔드, 프론트엔드</desc>
<desc>소스코드|<a>https://github.com/Function1790/KakaoTalk-Clonecoding</a></desc>
## 소개
이 프로젝트는 웹 환경에서 카카오톡과 유사한 1:1, 1:N 실시간 채팅 서비스를 구현한 클론 코딩 프로젝트입니다. 친구 추가, 채팅방 생성 및 입장, 그리고 WebSocket을 활용해 실시간 메시지 송수신 기능을 제공하며, JWT 기반 인증과 MySQL 데이터베이스 연동을 통해 보안과 데이터 관리를 강화했습니다. 특히 WebSocket의 한계점들을 극복하기 위해 Room 관리 시스템을 직접 설계 및 구현함으로써 안정적이고 확장 가능한 채팅 환경을 구축한 것이 특징입니다.

## 기술
---
- NestJS
- MySQL
- TypeORM
- **WebSocket**(1:1, 1:N)
- WebSocket의 한계를 보완하는 Room 관리 시스템을 직접 설계
- 채팅 방 단위로 클라이언트 관리
- 친구 추가 및 방 생성 기능 구현