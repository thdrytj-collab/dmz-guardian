# 2033 DMZ 지킴이 — 안드로이드 앱

`www/index.html` 하나를 안드로이드 앱(APK)으로 감싼 프로젝트예요.
`main` 브랜치에 올리면 GitHub Actions가 자동으로 APK를 만들어 **Releases**에 올려 줘요.

- 가로 화면 고정 · 전체화면 · 글꼴 내장(인터넷 없이 실행 가능)
- 게임 내용을 고치려면 `www/index.html`만 바꿔서 다시 올리면 됨 → 새 APK 자동 생성
- 아이콘을 바꾸려면 `assets/` 안의 png(1024×1024)를 교체
