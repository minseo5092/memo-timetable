# Let'sKkikki – GitHub Pages 버전

claude.ai 없이 열리는 플래너예요. 구글로 로그인하면 구글 캘린더 일정이 보이고, 내 구글 드라이브의 비공개 앱 폴더를 통해 폰·아이패드·맥북이 서로 동기화돼요. 홈 화면에 앱처럼 설치할 수도 있어요.

---

## 1. GitHub에 올리기 (약 5분)

1. https://github.com 에서 가입해요. 무료예요.
2. 오른쪽 위 **＋ › New repository**를 눌러요.
   - Repository name: `memo-timetable`
   - **Public**을 골라요. 무료 계정은 공개 저장소만 Pages를 쓸 수 있어요.
   - **Create repository**를 눌러요.
3. 다음 화면에서 **uploading an existing file** 링크를 눌러요.
4. 이 `github-pages` 폴더 **안에 있는 것들을 전부** 끌어다 놓아요. 폴더 자체가 아니라 그 안의 내용물이에요.
   `index.html`, `sw.js`, `manifest.webmanifest`, `char.png`, `README.md`, 그리고 `char`, `font`, `icons` 폴더예요.
5. 맨 아래 **Commit changes**를 눌러요.
6. 저장소의 **Settings › Pages**로 가요.
   - Source: **Deploy from a branch**
   - Branch: **main**, 폴더 **/(root)**를 고르고 **Save**를 눌러요.
7. 1~2분 기다리면 `https://내아이디.github.io/memo-timetable/` 주소가 생겨요.

## 2. Google Cloud에서 클라이언트 ID 만들기 (약 5분)

1. https://console.cloud.google.com 에서 **My First Project**를 골라요.
2. **APIs & Services › Library**에서 `Google Drive API`를 검색해 **Enable**을 눌러요. Calendar API는 이미 켜져 있어요.
3. **Google Auth Platform › Clients › Create client**를 눌러요.
   - Application type: **Web application**
   - **Authorized JavaScript origins › Add URI**: `https://내아이디.github.io`
     뒤에 `/memo-timetable` 같은 경로를 붙이지 마세요.
   - **Create**를 눌러요.
4. 나오는 **Client ID**(`….apps.googleusercontent.com`)를 복사해요.
   함께 나오는 **Client secret**은 필요 없어요. 누구에게도 알려주지 마세요.

## 3. 플래너에 연결하기

1. 1단계에서 생긴 주소를 열어요.
2. 클라이언트 ID는 이미 플래너에 들어 있어요. 다른 ID를 쓰려면 맨 아래 **Client ID settings**에서 바꿔요.
3. **Sign in with Google**을 누르고, 구글 화면에서 **모든 체크박스에 체크**한 뒤 계속해요.
4. 다른 기기에서도 같은 주소를 열고 2~3번을 똑같이 하면 동기화돼요.

> 로그인을 막는 오류(`org_internal`, "액세스 차단됨")가 뜨면: Google Auth Platform › **Audience**에서 **Make external**을 누르고, **Test users**에 내 구글 메일을 추가해요.

## 4. 앱처럼 설치하기

- **안드로이드 (크롬)**: 주소창 옆 메뉴 ⋮ › **앱 설치** 또는 **홈 화면에 추가**
- **아이폰·아이패드 (사파리)**: 공유 버튼 › **홈 화면에 추가**
- **맥북 (크롬)**: 주소창 오른쪽 설치 아이콘. 사파리라면 **파일 › Dock에 추가**

---

### 알아두면 좋은 것
- 구글 로그인은 **약 1시간**마다 풀려요. 그때는 **Reconnect Google**을 한 번 누르면 돼요. 로그인이 풀려도 일정은 기기에 저장돼 있어요.
- 동기화 파일은 내 구글 드라이브의 **숨겨진 앱 전용 폴더**에 저장돼요. 다른 사람은 볼 수 없어요.
- 저장소가 Public이라서 **페이지 파일**(캐릭터 그림, 글꼴, 코드)은 누구나 볼 수 있어요. 내 일정 데이터는 저장소에 올라가지 않아요.
- 글꼴: 온글잎 박다현체 © (주)보이저엑스 · 박다현
