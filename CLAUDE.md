# CLAUDE.md

풍생고 시설 고장 신고 시스템 프론트엔드. React 19 + Vite 8 + React Router 7 + axios, 스타일은 `src/styles/*.css`, 린트는 oxlint.

```bash
npm run dev      # 개발 서버 (5173)
npm run lint     # oxlint
npm run build    # 빌드 확인
```

## API 구조 (고등학생 빈칸 채우기 실습용)

API 파일의 함수마다 학생이 노션 API 명세서(풍생고 2팀 / API 명세서)를 보고 채우는 빈칸이 두 개 있습니다.

```js
const method = ''; // ✏️ HTTP Method
const url = '';    // ✏️ Endpoint ({reportId}는 그대로 두면 코드가 신고번호로 바꿈)
if (USE_MOCK || !method || !url) return mock.xxx();
```

빈칸이 비어 있거나 `VITE_USE_MOCK=true`면 `src/api/mock/*`의 mock으로 동작합니다. 그 밖의 요청 데이터, 응답 처리, 토큰, 세션, 에러 처리는 이미 작성되어 있습니다.

| 파일 | 역할 |
| --- | --- |
| `src/api/reportApi.js` | 학생 신고: `getMyReports`(MyPage), `getReport`(ReportDetail), `createReport`(ReportCreate) |
| `src/api/adminReportApi.js` | 관리자 신고: `getAdminReports`(AdminDashboard, AdminReportList), `getAdminReport`·`updateReportStatus`(AdminReportDetail), `getReportStats`(AdminDashboard) |
| `src/api/adminAuthApi.js` | 관리자 `login`(AdminLogin), `logout`(AdminLayout) |
| `src/api/authApi.js` | 학생 `login`, `logout` (화면 미구현), `getMe`(Layout, 명세에 API가 없어 mock 고정) |
| `src/api/reportMapper.js` | 서버 응답 → 화면 데이터 변환, 상태값(`처리대기` ↔ `처리 대기`) |
| `src/api/axiosInstance.js` | baseURL(`VITE_API_URL`), Bearer 토큰 자동 첨부, 에러 메시지(`message`) 통일, 401 처리 |
| `src/api/tokenStorage.js`, `src/api/adminSession.js` | 토큰 / 관리자 로그인 정보 저장 |

페이지의 호출 위치는 `// [API] 파일.함수` 주석으로 표시되어 있습니다.

## 작업 규칙

- 학생이 요청하지 않으면 빈칸(`method`, `url`)을 대신 채우지 않는다. 완성 예시는 README의 `getMyReports` 하나뿐이다.
- 모든 API 함수는 위와 같은 형식을 유지한다. 학생이 빈칸 외의 코드를 작성할 필요가 없어야 한다.
- 요청·응답 구조는 노션 API 명세서를 기준으로 하고, 명세에 없는 내용은 추측하지 않고 사용자에게 알린다.
- 기존 UI, 디자인, 라우팅, 기능은 변경하지 않는다. mock 파일은 삭제하지 않는다.
- 작업 후 `npm run lint`, `npm run build`를 통과시킨다.
