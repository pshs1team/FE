# CLAUDE.md

풍생고 시설 고장 신고 시스템 프론트엔드. React 19 + Vite 8 + React Router 7 + axios, 스타일은 `src/styles/*.css`, 린트는 oxlint.

```bash
npm run dev      # 개발 서버 (5173)
npm run lint     # oxlint
npm run build    # 빌드 확인
npm run api:spec -- <Swagger 주소 | 명세 JSON 주소 | JSON 파일> [--tag 태그] [--path 경로] [--out 파일]
```

## API 구조

페이지는 `src/api/*Api.js`의 함수만 호출합니다. 페이지는 axios나 서버 응답 형태를 직접 다루지 않습니다.

| 파일 | 역할 |
| --- | --- |
| `src/api/config.js` | `API_BASE_URL`(`VITE_API_URL`), `USE_MOCK`(`VITE_USE_MOCK`) |
| `src/api/axiosInstance.js` | 공통 axios: baseURL, timeout, `Authorization: Bearer <token>` 자동 첨부, 에러를 `Error(message)`로 통일(`error.status` 포함), 401 시 토큰·관리자 세션 삭제 후 관리자 화면이면 `/admin/login` 이동 |
| `src/api/tokenStorage.js` | 인증 토큰 `getAccessToken` / `setAccessToken` / `clearAccessToken` |
| `src/api/adminSession.js` | 관리자 화면용 로그인 정보(`{ name, role: 'ADMIN' }`) 저장/조회, `isAdminLoggedIn` |
| `src/api/reportMapper.js` | 서버 응답 → 화면 데이터 변환: `toReport`, `toAdminReport`, 상태값 매핑 `STATUS_FROM_SERVER`, 화면 타입 `Report`/`AdminReport` |
| `src/api/reportApi.js` 등 | 기능별 API 함수 (아래 표) |
| `src/api/mock/*` | 연동 전 mock 구현 (localStorage 기반) |

각 API 함수의 JSDoc 첫 줄에 상태 표시가 있습니다.

- `[mock]` 연동 전: `mock.xxx()`만 반환
- `[api] METHOD /path` 연동 완료: 서버 호출, `USE_MOCK`이면 mock 반환

## 기능별 관련 파일

| 기능 | API 함수 | 화면 (호출 위치는 `// [API] 파일.함수` 주석) | 상태 |
| --- | --- | --- | --- |
| 학생 · 내 신고 목록 | `reportApi.getMyReports` | `src/pages/MyPage.jsx` | mock |
| 학생 · 신고 상세 | `reportApi.getReport` | `src/pages/ReportDetail.jsx` | mock |
| 학생 · 신고 작성 (+사진) | `reportApi.createReport` | `src/pages/ReportCreate.jsx` | mock |
| 학생 · 사용자 정보 | `authApi.getMe` | `src/layouts/Layout.jsx` | mock |
| 학생 · 로그인/로그아웃 | `authApi.login`, `authApi.logout` | `src/pages/Login.jsx` (화면 미구현, 연결 안 됨) | mock |
| 관리자 · 로그인 | `adminAuthApi.login` | `src/pages/admin/AdminLogin.jsx` | mock |
| 관리자 · 로그아웃 | `adminAuthApi.logout` | `src/layouts/admin/AdminLayout.jsx` | mock |
| 관리자 · 신고 목록 | `adminReportApi.getAdminReports` | `src/pages/admin/AdminDashboard.jsx`, `src/pages/admin/AdminReportList.jsx` | mock |
| 관리자 · 신고 통계 | `adminReportApi.getReportStats` | `src/pages/admin/AdminDashboard.jsx` | mock |
| 관리자 · 신고 상세 | `adminReportApi.getAdminReport` | `src/pages/admin/AdminReportDetail.jsx` | mock |
| 관리자 · 처리 상태 변경 | `adminReportApi.updateReportStatus` | `src/pages/admin/AdminReportDetail.jsx` | mock |

관련 mock: `src/api/mock/reportMock.js`, `authMock.js`, `adminAuthMock.js`, `adminReportMock.js` / 임시 데이터: `src/data/mockData.js`, `src/data/adminMockData.js`
관리자 화면 권한 확인: `src/components/admin/AdminRoute.jsx` (개발 모드에서는 로그인 체크를 건너뜀)

## API 연동 규칙 (Swagger 링크와 담당 기능을 받았을 때)

### 1. 명세 읽기

1. `npm run api:spec -- <Swagger 링크> --tag <태그>` 또는 `--path <경로 일부>`로 담당 기능의 API를 확인한다. 태그를 모르면 옵션 없이 전체를 출력한다.
   - Swagger UI 주소를 주면 `/v3/api-docs` 등 명세 JSON 주소를 자동으로 찾는다. 실패하면 사용자에게 명세 JSON 주소나 파일을 요청한다.
2. 명세에서 확인할 것: method와 path, path/query 파라미터, 요청 body 스키마와 content-type, 성공 응답 스키마(감싸는 객체 여부 포함), 에러 응답 스키마, `securitySchemes`, `servers`.
3. **명세에 없는 내용은 추측하지 않는다.** 화면에 필요한 필드가 응답에 없거나, 어떤 API가 어떤 함수에 해당하는지 애매하면 작업을 멈추고 사용자에게 묻는다.

### 2. API 함수 작성

- 담당 기능의 `src/api/*Api.js` 함수만 `[mock]` → `[api]`로 바꾼다. **함수 이름, 인자, 반환 형태(JSDoc)는 유지한다.** 화면은 이 계약에 맞춰져 있다.
- 서버 응답 → 화면 형태 변환은 `src/api/reportMapper.js`에서 한다 (`toReport`, `toAdminReport`, `STATUS_FROM_SERVER`에 명세의 상태 enum 매핑). 화면 코드를 응답 형태에 맞춰 고치지 않는다.
- 상태를 서버로 보낼 때는 `toServerStatus(status)`를 사용한다.
- path는 명세의 path를 그대로 쓰고, path 파라미터는 `encodeURIComponent`로 넣는다. `VITE_API_URL`은 명세 `servers`의 주소(공통 prefix 포함)이다.
- 상세 조회에서 없는 데이터(404)는 `null`을 반환한다. 화면이 `null`일 때 "찾을 수 없음"을 보여준다.
- 목록은 기존 mock처럼 최신순으로 반환한다. 서버가 이미 정렬해 준다면 정렬은 생략해도 된다.
- 파일 업로드가 `multipart/form-data`면 `FormData`를 만들어 보내고 `Content-Type`은 직접 지정하지 않는다. 원본 `File`이 필요하면 `ReportCreate.jsx`의 사진 객체에 `file` 필드를 추가한다 (기존 미리보기·mock 동작은 유지).
- 새 라이브러리를 설치하지 않는다. 요청은 항상 `axiosInstance`로 보낸다.

연동 완료 함수 형태:

```js
import axiosInstance from './axiosInstance';
import { USE_MOCK } from './config';
import * as mock from './mock/reportMock';
import { toReport } from './reportMapper';

/**
 * [api] GET /명세의/경로/{id} — 신고 상세 조회
 * @param {string} id 신고번호
 * @returns {Promise<Report | null>} 없는 신고면 null
 */
export const getReport = async (id) => {
  if (USE_MOCK) return mock.getReport(id);

  try {
    const { data } = await axiosInstance.get(`/명세의/경로/${encodeURIComponent(id)}`);
    return toReport(data);
  } catch (error) {
    if (error.status === 404) return null;
    throw error;
  }
};
```

### 3. 인증

- 로그인 API 연동 시 응답의 토큰은 `setAccessToken(token)`으로 저장한다. 이후 요청에는 `axiosInstance`가 자동으로 붙인다.
- 관리자 로그인은 화면용 정보로 `saveAdminSession({ name, role: 'ADMIN' })`도 저장한다. 관리자 여부를 판단할 값은 명세의 응답에서 확인한다.
- 로그아웃은 서버 호출 결과와 관계없이 `clearAccessToken()`, `clearAdminSession()`을 실행한다 (`try/finally`).
- `securitySchemes`가 Bearer가 아니면 (쿠키, 다른 헤더 등) `axiosInstance.js`의 요청 인터셉터만 수정한다. 쿠키 방식이면 `withCredentials: true`를 추가한다.

### 4. 에러 처리

- 에러 메시지는 `axiosInstance.js`가 만든다. 명세의 에러 응답 스키마에서 메시지 필드가 `message`가 아니면 `getServerMessage`만 수정한다.
- 화면은 `catch`에서 `error.message`를 보여준다. 연동한 함수를 쓰는 화면에 실패 처리가 없으면 `src/pages/MyPage.jsx`의 `.then / .catch / .finally` 패턴으로 추가한다. 기존 에러 표시 클래스를 재사용하고 새 UI는 만들지 않는다.

### 5. 지켜야 할 것

- 기존 UI, 스타일, 라우팅, 기능은 변경하지 않는다. 담당 기능과 관련된 파일만 수정한다.
- mock 파일은 삭제하지 않는다. `VITE_USE_MOCK=true`로 언제든 mock으로 돌아갈 수 있어야 한다.
- 연동한 함수의 JSDoc을 `[api] METHOD /path`로 바꾸고, 위 "기능별 관련 파일" 표의 상태를 `api`로 갱신한다.
- 마지막에 `npm run lint`, `npm run build`를 통과시키고, 가능하면 개발 서버에서 해당 화면을 확인한다.
- 브라우저에서 CORS 에러가 나면 백엔드에 `http://localhost:5173` 허용을 요청해야 한다고 사용자에게 알린다. 임의로 프록시 설정을 추가하지 않는다.
