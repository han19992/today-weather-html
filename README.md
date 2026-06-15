# 오늘 날씨

사용자가 조회자 정보와 위치를 입력해서 오늘의 날씨와 다음 시간대 예보를 볼 수 있는 단일 HTML 페이지입니다.
조회 기록은 브라우저에 저장되고 CSV로 내려받을 수 있으며, Google Apps Script 웹앱 URL을 연결하면 Google Sheet에도 기록됩니다.

## 사용 방법

브라우저에서 `index.html`을 열면 됩니다.

1. `조회자 정보`와 `조회 위치`를 입력합니다.
2. `조회하기`를 누르면 날씨가 표시되고 기록이 남습니다.
3. `CSV 다운로드`를 누르면 조회 기록을 내려받습니다.

## Google Sheet 연결

대상 시트:
https://docs.google.com/spreadsheets/d/1Ei5rmKQk6kZj7Dfj7DRvrDLz20nVuEq3iUglUMeBaGE/edit?gid=0#gid=0

`google-apps-script.js` 내용을 Google Apps Script에 붙여 넣고 웹앱으로 배포한 뒤, 생성된 웹앱 URL을 페이지의 `Apps Script 웹앱 URL` 입력칸에 저장하면 됩니다.

시트 컬럼은 다음 순서로 기록됩니다.

- A열: 조회 시점
- B열: 조회자 정보
- C열: 입력 위치
- D열: 확인 위치
- E열: 온도
- F열: 날씨
