# FE

풍생고 시설 고장 신고 시스템 프론트엔드 (React + Vite)

```bash
npm install
cp .env.example .env
npm run dev
```

## API 연동 실습

`src/api/` 폴더의 API 파일에는 API마다 빈칸이 **두 개**씩 있습니다. 노션 **API 명세서**를 보고 채우세요.

```js
const method = ''; // ✏️ HTTP Method를 입력하세요 (노션의 method)
const url = '';    // ✏️ Endpoint를 입력하세요 (노션의 endpoint)
```

| 파일 | 빈칸이 있는 함수 |
| --- | --- |
| `src/api/reportApi.js` | `getMyReports`, `getReport`, `createReport` |
| `src/api/adminReportApi.js` | `getAdminReports`, `getAdminReport`, `getReportStats`, `updateReportStatus` |
| `src/api/adminAuthApi.js` | `login`, `logout` |
| `src/api/authApi.js` | `login`, `logout` |

빈칸이 비어 있는 API는 지금처럼 mock 데이터로 동작하므로, 하나씩 채워도 화면이 깨지지 않습니다.

### 완성 예시 — 내 신고 목록 조회

노션의 "내가 작성한 신고 목록 조회"를 보고 `reportApi.js`의 `getMyReports`를 채우면 이렇게 됩니다.

```js
export const getMyReports = async () => {
  const method = 'GET'; // ✏️ HTTP Method를 입력하세요 (노션의 method)
  const url = '/api/reports/my'; // ✏️ Endpoint를 입력하세요 (노션의 endpoint)
  if (USE_MOCK || !method || !url) return mock.getMyReports();
  // ... 아래 코드는 그대로 둡니다
};
```

`{reportId}`가 들어 있는 Endpoint는 중괄호까지 노션에 적힌 그대로 입력하면 됩니다. 신고번호는 코드가 알아서 넣습니다.

### 실제 API로 전환하기

1. `.env`의 `VITE_API_URL`에 백엔드 서버 주소를 넣습니다. (예: `http://localhost:8080`, 끝에 `/api`는 붙이지 않음)
2. `.env`의 `VITE_USE_MOCK`이 `false`인지 확인합니다.
3. 개발 서버를 껐다가 다시 켭니다. (`npm run dev`)
4. 빈칸을 채운 API부터 실제 서버로 요청을 보냅니다. 관리자 API는 관리자 로그인(`adminAuthApi.login`)을 먼저 채우고 로그인해야 동작합니다.

다시 mock 데이터로 보고 싶으면 `.env`에 `VITE_USE_MOCK=true`를 넣고 개발 서버를 다시 켜세요.
