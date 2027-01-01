# OSQZ Security Portfolio

보안 컨설턴트 김주형의 개인 포트폴리오입니다. 웹·앱 취약점 진단 경험을 바탕으로 직접 개발하는 보안 도구, 공개 활동과 학습 기록을 소개합니다.

배포 주소: https://o-sqz.github.io/portfolio/

## 구성

- **Intro**: 현재 직무, 소개, 모의해킹·웹/앱 취약점 진단·AI/LLM 보안·Red Team 관심 영역
- **Experience & Research**: 앞으로 공개할 경험·개인 연구 기록을 위한 구역
- **Projects**: PenTri, OvenForge, OWASP Top 10 한국어 번역, Top10 Mapping Reporter
- **Learning**: 기존 교육·실습 기록과 BHPT 학습 현황
- **Certificates**: TOEIC 900, 네트워크 관리사 2급, 정보처리기사의 이름과 취득일

회사·고객사 컨설팅 내역은 공개하지 않습니다. 현재 수행한 업무와 학습·관심 영역을 구분하여 기록합니다.

## 로컬 미리보기와 배포

별도 빌드 도구가 없는 HTML/CSS/JavaScript 정적 사이트입니다. `index.html`, `styles.css`, `script.js` 및 `assets/`가 함께 있어야 합니다.

저장소 루트에서 다음 명령으로 미리볼 수 있습니다.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

브라우저에서 http://127.0.0.1:8000 을 엽니다. GitHub Pages의 저장소 하위 경로(`/portfolio/`)에서도 동작하도록 로컬 파일은 상대 경로를 사용합니다. 배포 소스는 저장소의 **Settings → Pages**에서 확인합니다.

콘텐츠는 `index.html`, 색상·레이아웃은 `styles.css`에서 관리합니다. 모바일 메뉴와 현재 섹션 표시는 `script.js`에서 처리합니다. JavaScript 없이도 모든 콘텐츠와 탐색 링크를 사용할 수 있습니다.

## 공개 프로젝트

- **[PenTri](https://github.com/O-SQZ/pentri)**: 웹 보안 수동 진단 중 필요한 정보를 수집하고 정리하는 Chrome 확장 프로그램 (v1.10)
- **OvenForge**: ADB 연결·프로젝트 관리·기초 정적 분석을 지원하는 비공개 Android 보안 진단 도구 (개발 중)
- **[Top10 Mapping Reporter](https://github.com/O-SQZ/Top10-Mapping-Reporter)**: 관찰 가능한 웹 보안 설정의 근거를 OWASP Top 10 2025에 매핑하는 CLI 도구 (v0.1)
- **[OWASP Top 10 2025 한국어 번역](https://github.com/O-SQZ/Top10-ko)**: 포크 저장소를 통한 번역·검수 기여

## 저작권과 라이선스

별도 명시가 없는 한 소스코드, 마크업, 스타일시트와 포트폴리오 텍스트의 저작권은 OSQZ에게 있습니다. 소스코드는 [MIT License](./LICENSE)를 따릅니다.

`assets/OSQZ_logo.png` 및 개인 브랜딩 이미지 자산은 MIT License에 포함되지 않습니다. 포트폴리오·개인 브랜딩 용도로만 사용 가능하며 사전 동의 없이 재사용, 2차 배포, 상업적 이용을 금합니다. 외부 교육 서비스의 이미지와 상표는 각 권리자에게 귀속됩니다.
