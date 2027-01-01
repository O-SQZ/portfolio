# OSQZ Security Portfolio

보안 컨설턴트 김주형의 개인 포트폴리오입니다. 웹·앱 취약점 진단 경험을 바탕으로 직접 개발하는 보안 도구, 공개 활동과 학습 기록을 소개합니다.

배포 주소: https://o-sqz.github.io/portfolio/

## 구성

- **소개**: 현재 직무, 소개, 학력·교육 기록
- **프로젝트**: PenTri, OvenForge, OWASP Top 10 한국어 번역, Top10 Mapping Reporter
- **경험·연구**: 앞으로 공개할 경험·개인 연구 기록을 위한 구역
- **학습 로드맵**: 구름 → 리눅스 실습 → KnockOn → BHPT의 시간순 가로 로드맵
- **자격**: TOEIC 900, 네트워크 관리사 2급, 정보처리기사의 이름과 취득일

회사·고객사 컨설팅 내역은 공개하지 않습니다. 현재 수행한 업무와 학습·관심 영역을 구분하여 기록합니다.

## 로컬 미리보기와 배포

별도 빌드 도구가 없는 HTML/CSS/JavaScript 정적 사이트입니다. 한국어는 `index.html`, 영어는 `en.html`이며 `styles.css`, `script.js`, `assets/`를 공유합니다.

저장소 루트에서 다음 명령으로 미리볼 수 있습니다.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

브라우저에서 http://127.0.0.1:8000 을 엽니다. GitHub Pages의 저장소 하위 경로(`/portfolio/`)에서도 동작하도록 로컬 파일은 상대 경로를 사용합니다. 배포 소스는 저장소의 **Settings → Pages**에서 확인합니다.

콘텐츠를 수정할 때는 `index.html`과 `en.html`에 함께 반영합니다. 색상·레이아웃은 `styles.css`에서 관리합니다. `script.js`는 목차에서 현재 섹션을 표시하고 언어 전환 시 읽던 섹션을 유지합니다. 목차와 언어 전환은 JavaScript 없이도 사용할 수 있습니다.

학습 로드맵은 좌우 버튼, 터치·트랙패드, 키보드 방향키와 Home/End로 이동합니다. JavaScript 없이도 기본 가로 스크롤을 사용할 수 있습니다. 새 학습 기록은 `.roadmap-track`에 `.roadmap-step` 항목으로 추가합니다. 관심 분야와 향후 계획은 아직 기재하지 않습니다.

## PDF 저장

사이드바의 **PDF로 저장 / Save as PDF** 버튼을 누른 뒤 브라우저 인쇄 창에서 PDF 저장을 선택합니다. `Ctrl+P` 또는 `Cmd+P`로도 같은 인쇄 화면을 사용할 수 있습니다. 현재 선택한 언어가 출력됩니다.

인쇄용 스타일은 A4 세로·흰 바탕으로 구성하며, 학습 로드맵을 가로 스크롤 없이 두 열로 모두 펼칩니다. 화면용 조작 버튼과 장식용 썸네일은 생략하고 본문·프로젝트 링크·학습 기록·자격 정보를 유지합니다. 브라우저의 머리글/바닥글을 끄면 문서가 더 깔끔하게 저장됩니다.

## 디자인 참고

과거 개인 포트폴리오의 문서 구성과 읽기 방식을 참고했습니다.

- [Jason Santa Maria의 v4 포트폴리오 보존본](https://v4.jasonsantamaria.com/portfolio/): 작은 작품 이미지, 명확한 제목, 일반적인 텍스트 링크.
- [Daniel Eden의 2021년 회고에 수록된 과거 사이트 기록](https://daneden.me/blog/2021/redesign): 개인 소개와 작업이 중심이 되는 구성, 간결한 목차와 구분선.

이 사이트는 왼쪽의 원본 삼각형 로고·이름·목차·연락처와 오른쪽의 본문으로 구성합니다. 큰 섹션은 굵은 경계선과 주황색 면 아이콘으로, 개별 기록은 가는 선으로 구분합니다. 화면의 아이콘은 24px로 통일하고 내부의 선과 여백은 실제 투명 영역으로 처리합니다. Tistory만 기존의 두 색을 유지합니다. 연락처는 접근성 이름이 있는 아이콘 링크로 제공하며, 메일 주소와 GitHub·Blog 글자는 화면에 노출하지 않습니다.

프로젝트 썸네일은 각 프로젝트 행의 높이에 맞춘 테두리 안에 평면 로고와 실제 텍스트 이름을 표시합니다. 네온·부제·배경 장식을 제거한 로고는 `assets/projects/*-mark.png`에 있습니다. 원본 파일은 보존했습니다. 로고 정리에는 내장 image_gen 이미지 편집 도구를 사용했습니다. 자격 섹션은 톱니 형태의 원형 인증 마크를 제목에 한 번만 사용하고, 각 항목은 이름과 취득일만 표시합니다.

GitHub·Tistory 아이콘의 기본 경로는 [Simple Icons](https://github.com/simple-icons/simple-icons)의 [CC0 라이선스](https://github.com/simple-icons/simple-icons/blob/develop/LICENSE.md) 자산을 사용했습니다. UI 아이콘 원본은 `assets/icons.svg`에 보관하며, 로딩 시점과 무관하게 표시되도록 각 페이지에 인라인 SVG로 포함합니다. 참고한 포트폴리오의 코드나 이미지 자산은 사용하지 않습니다.

## 공개 프로젝트

- **[PenTri](https://github.com/O-SQZ/pentri)**: 웹 보안 수동 진단 중 필요한 정보를 수집하고 정리하는 Chrome 확장 프로그램 (v1.10)
- **OvenForge**: ADB 연결·프로젝트 관리·기초 정적 분석을 지원하는 비공개 Android 보안 진단 도구 (개발 중)
- **[Top10 Mapping Reporter](https://github.com/O-SQZ/Top10-Mapping-Reporter)**: 관찰 가능한 웹 보안 설정의 근거를 OWASP Top 10 2025에 매핑하는 CLI 도구 (v0.1)
- **[OWASP Top 10 2025 한국어 번역](https://github.com/O-SQZ/Top10-ko)**: 포크 저장소를 통한 번역·검수 기여

## 저작권과 라이선스

별도 명시가 없는 한 소스코드, 마크업, 스타일시트와 포트폴리오 텍스트의 저작권은 OSQZ에게 있습니다. 소스코드는 [MIT License](./LICENSE)를 따릅니다.

`assets/OSQZ_logo.png` 및 개인 브랜딩 이미지 자산은 MIT License에 포함되지 않습니다. 포트폴리오·개인 브랜딩 용도로만 사용 가능하며 사전 동의 없이 재사용, 2차 배포, 상업적 이용을 금합니다. 외부 교육 서비스의 이미지와 상표는 각 권리자에게 귀속됩니다.
