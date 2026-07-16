# 학습 관리 허브 — PWA 설치 안내

이 폴더는 기존 Streamlit 앱을 감싸서 **아이폰 홈 화면에 제대로 설치되는 앱**처럼 만들어주는
작은 정적 웹사이트입니다. Streamlit 코드는 전혀 안 건드리고, 이 폴더만 별도로 배포합니다.

## 1. config.js 수정 (딱 하나만 하면 됨)
`config.js`를 열어서 `iframeUrl` 값을 실제 배포된 Streamlit 앱 주소로 바꾸세요:
```js
iframeUrl: "https://본인앱주소.streamlit.app/?embed=true",
```

## 2. GitHub Pages로 배포 (무료)
1. GitHub에 **새 repository** 하나 만들기 (예: `study-hub-pwa`)
2. 이 `pwa` 폴더 안의 파일 전부(`index.html`, `manifest.json`, `config.js`,
   `service-worker.js`, `icons/` 폴더)를 그 repo 루트에 업로드
3. repo → **Settings → Pages**
4. **Source**를 "Deploy from a branch" → Branch: `main`, 폴더: `/ (root)` 선택 → Save
5. 몇 분 기다리면 `https://본인아이디.github.io/study-hub-pwa/` 같은 주소가 생깁니다

## 3. 아이폰에서 설치
1. 아이폰 **Safari**(꼭 Safari여야 함, Chrome 등에서는 "홈 화면에 추가"가 다르게 동작)로
   2번에서 만든 GitHub Pages 주소 접속
2. 하단 공유 버튼(⬆️) → **"홈 화면에 추가"**
3. 홈 화면에 로고 아이콘과 "학습허브"라는 이름으로 설치됩니다
4. 실행하면 주소창 없이 전체화면으로 열려요

## 참고
- 이 방식은 여전히 인터넷 연결이 필요합니다 (Streamlit 앱 자체가 서버에서 돌아가기 때문에
  완전한 오프라인 사용은 불가능해요). 연결이 끊기면 상단에 빨간 경고 배너가 뜹니다.
- Streamlit 앱 쪽 코드/DB는 전혀 안 바뀌었으니, 이번에 만든 페이지 4개 파일과는 완전히 무관하게
  독립적으로 진행하시면 됩니다.
- 나중에 앱 이름/색상을 바꾸고 싶으면 `manifest.json`과 `index.html`의 관련 값들을 수정하면 됩니다.
