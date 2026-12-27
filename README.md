# 아르델 대륙 연대기 시뮬레이터 v0.9.2 — Android APK 빌드 패키지

안드로이드 게임기(레트로이드 포켓, 오딘, 앤버닉, 레기온 Y700 등)와 스마트폰에 바로 설치할 수 있는 **전체화면 + 게임패드 최적화 WebView APK 프로젝트**입니다.

---

## 방법 1. GitHub 무료 자동 빌드 (PC에 프로그램 설치 불필요 · 약 2~3분)

1. GitHub에 로그인하고 새 저장소(Repository)를 하나 만듭니다(비공개 Private 가능).
2. 이 ZIP 파일의 압축을 푼 뒤, 내부 파일들을 그대로 저장소에 업로드합니다(`.github/workflows/build-apk.yml` 폴더 포함).
3. 저장소 상단 **Actions** 탭을 클릭합니다.
4. `Build Ardel Chronicle APK` 워크플로우가 자동으로 실행됩니다(또는 우측 `Run workflow` 클릭).
5. 약 2분 뒤 녹색 체크가 뜨면 해당 실행 기록 맨 아래 **Artifacts**에서 **`ArdelChronicle-v0.9.2-APK`**를 다운로드합니다.
6. 압축을 풀면 나오는 `app-debug.apk`를 안드로이드 게임기에 옮겨 바로 설치하면 됩니다.

---

## 방법 2. PC Android Studio 로컬 빌드

1. Android Studio에서 압축을 푼 `ardel-chronicle-android` 폴더를 **Open** 합니다.
2. Gradle 동기화가 끝나면 상단 메뉴 **`Build > Build Bundle(s) / APK(s) > Build APK(s)`** 클릭.
3. 생성된 `app/build/outputs/apk/debug/app-debug.apk`를 기기에 설치합니다.

---

## 포함 기능
- **v0.9.2 전체 HTML 내장 (`app/src/main/assets/index.html`)**: 4:5 지도·고지도·14종 애니메이션 포함, 인터넷 없이 완전 오프라인 실행
- **HTTPS 가상 출처 (`WebViewAssetLoader`)**: 세이브 5슬롯, 엔딩 도감 16종, 커스텀 에셋(IndexedDB) 영구 보존
- **게임패드 풀 대응**: D-Pad/좌스틱 이동, 우스틱 스크롤, A/B(Xbox↔Switch 반전 지원), X(1턴), Y(+1년), L1/R1(탭), L2(지표), R2(로그모드), Start(10년), Select(키 안내)
- **파일 저장 브리지**: 후기 카드 PNG·세이브 JSON 백업을 안드로이드 `Downloads/ArdelChronicle/` 폴더에 직접 저장
