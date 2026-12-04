# API 연동 가이드

백엔드 API 명세를 받은 뒤, 각자 맡은 API 파일의 **빈칸(`____`, `''`)과 `TODO` 주석**만 채우면 연동되도록 구조를 만들어 두었습니다.
명세가 나오지 않은 API는 그대로 두면 **기존 임시 데이터(Mock)로 계속 동작**하므로, 하나씩 연동해도 다른 화면은 깨지지 않습니다.

## 1. 프로젝트 개요

| 항목 | 내용 |
| --- | --- |
| 기술 스택 | React 19, Vite 8, React Router 7, axios, react-icons, CSS 파일(스타일), oxlint |
| 라우팅 | `src/App.jsx` — 학생(`/`, `/reports/new`, `/reports/:id`, `/mypage`, `/login`), 관리자(`/admin/login`, `/admin/dashboard`, `/admin/reports`, `/admin/reports/:id`) |
| 데이터 흐름 | 페이지 → `src/api/*Api.js` 함수 호출 → (ENDPOINTS 채움) 서버 / (비어 있음) `src/api/mock/*` 임시 데이터 → 페이지 state |

```
src/
├─ api/
│  ├─ axiosInstance.js    공통 axios 설정 (서버 주소, 타임아웃, 토큰/에러 인터셉터)
│  ├─ request.js          공통 헬퍼: isReady(채웠는지 확인), request(호출), fillPath(:id 치환)
│  ├─ reportMapper.js     서버 응답 → 화면 데이터 변환 (상태값, 필드명) + Report 타입
│  ├─ adminSession.js     관리자 로그인 정보 저장/조회 (API 아님)
│  ├─ reportApi.js        학생 · 신고 API          ← 연동 예시(getMyReports) 포함
│  ├─ authApi.js          학생 · 인증/사용자 API
│  ├─ adminReportApi.js   관리자 · 신고 관리 API
│  ├─ adminAuthApi.js     관리자 · 인증 API
│  └─ mock/               API 연동 전 임시 구현 (모두 연동되면 삭제 가능)
├─ data/                  임시 데이터, 상태값(REPORT_STATUS), 위치 목록(LOCATIONS)
├─ pages/, layouts/, components/   화면
```

## 2. 시작하기 (환경변수)

```bash
cp .env.example .env
```

`.env`에서 `VITE_API_URL`에 백엔드 서버 주소를 넣고 개발 서버를 다시 실행합니다.

| 변수 | 설명 |
| --- | --- |
| `VITE_API_URL` | 백엔드 서버 주소. ENDPOINTS의 url 앞에 붙습니다. |
| `VITE_USE_MOCK` | `true`면 ENDPOINTS를 채웠어도 전부 임시 데이터로 동작 (서버가 꺼져 있을 때) |

> 브라우저에서 CORS 에러가 나면 백엔드에 `http://localhost:5173` 허용을 요청하거나, 팀에서 Vite proxy 사용 여부를 정해 주세요.

## 3. 연동 예시 — 내 신고 목록 조회 (`reportApi.getMyReports`)

실제 코드: `src/api/reportApi.js`, 화면: `src/pages/MyPage.jsx`

```js
// 1) ENDPOINTS에 명세 채우기
const ENDPOINTS = {
  getMyReports: { method: '', url: '' },   // ← 예: method: 'get', url: '명세의 경로'
};

// 2) API 함수
export const getMyReports = async () => {
  if (!isReady(ENDPOINTS.getMyReports)) return mock.getMyReports(); // 비어 있으면 임시 데이터

  const data = await request(ENDPOINTS.getMyReports);   // 쿼리가 필요하면 { params: {...} }
  const list = data;                                      // 응답이 감싸져 있으면 data.____
  if (!Array.isArray(list)) throw new Error('신고 목록 응답 형식이 예상과 다릅니다...');
  return list.map(toReport).sort(byNewest);               // 화면용 형태로 변환
};
```

```jsx
// 3) 화면: 성공 / 실패 / 로딩 처리
useEffect(() => {
  getMyReports()
    .then(setReports)
    .catch((err) => setError(err.message))   // 에러 메시지는 axiosInstance가 만들어 줌
    .finally(() => setLoading(false));
}, []);
```

**다른 API에 적용하는 순서**

1. 담당 API 파일의 `ENDPOINTS`에 `method`(`'get'`, `'post'`, `'patch'` …)와 `url`을 채운다. 경로 변수는 `'/.../:id'` 형태로 쓰고 `request(..., { pathParams: { id } })`로 넘긴다.
2. 함수 안의 `TODO`대로 `request(...)` 호출 코드를 작성하고 `throw notImplemented(...)`를 지운다.
   - 쿼리스트링 → `params`, 요청 body → `data`
3. 응답을 화면 형태로 변환한다. 필드명/상태값이 다르면 **화면이 아니라 `reportMapper.js`에서** 맞춘다.
4. 화면의 `// [API]` 주석 위치에 `TODO`로 표시된 실패 처리를 `MyPage.jsx`처럼 추가한다.
5. `npm run lint`, `npm run build` 후 화면에서 확인한다.

> ENDPOINTS만 채우고 코드를 작성하지 않으면 `[API] ○○: 실제 호출 코드가 아직 작성되지 않았습니다.` 에러가 나서 바로 알 수 있습니다.

## 4. 기능별 API 연동 필요 항목

| 파일 | 함수 | 기능 | 사용 화면 | 화면이 기대하는 반환값 |
| --- | --- | --- | --- | --- |
| `reportApi.js` | `getMyReports()` | 내 신고 목록 조회 **(예시 구현됨)** | `MyPage` | `Report[]` 최신순 |
| `reportApi.js` | `getReport(id)` | 신고 상세 조회 | `ReportDetail` | `Report`, 없으면 `null` |
| `reportApi.js` | `createReport(form)` | 신고 작성 (+ 사진 업로드) | `ReportCreate` | 생성된 `Report` (`id` 필수) |
| `authApi.js` | `login(credentials)` | 학생 로그인 | `Login` (화면 미구현) | `{ id, name }` |
| `authApi.js` | `logout()` | 학생 로그아웃 | (사용처 없음) | — |
| `authApi.js` | `getMe()` | 로그인 사용자 정보 | `Layout` 상단 이름 | `{ id, name }` |
| `adminAuthApi.js` | `login({ username, password })` | 관리자 로그인 | `AdminLogin` | `{ token, name, role }` (저장까지) |
| `adminAuthApi.js` | `logout()` | 관리자 로그아웃 | `AdminLayout` | — |
| `adminReportApi.js` | `getAdminReports()` | 전체 신고 목록 | `AdminDashboard`, `AdminReportList` | `AdminReport[]` 최신순 |
| `adminReportApi.js` | `getAdminReport(id)` | 신고 상세 | `AdminReportDetail` | `AdminReport`, 없으면 `null` |
| `adminReportApi.js` | `getReportStats()` | 신고 현황 통계 | `AdminDashboard` | `{ total, pending, inProgress, done }` |
| `adminReportApi.js` | `updateReportStatus(id, status)` | 처리 상태 변경 | `AdminReportDetail` | 변경된 `AdminReport` |
| (선택) | 위치 목록 | 건물·층·장소 목록 (현재 프론트 고정값) | `ReportCreate` | 백엔드 제공 시에만 추가 |

`Report` / `AdminReport` 형태는 `src/api/reportMapper.js`, `src/api/adminReportApi.js` 상단 JSDoc을 참고하세요.

## 5. 팀원이 직접 채워야 하는 부분

**공통 (한 명이 맡아서 먼저)**

- `.env` — `VITE_API_URL`
- `axiosInstance.js` — 토큰 헤더 추가 방식, 에러 메시지 위치(`getServerMessage`), 401/403 처리, 쿠키 인증 여부(`withCredentials`)
- `reportMapper.js` — 서버 상태값 ↔ 화면 상태값(`STATUS_FROM_SERVER`), 응답 필드명 변환, 사진 응답 형태 변환

**기능별**

- 각 API 파일의 `ENDPOINTS` (`method`, `url`)
- 각 함수의 요청 파라미터/body 필드명(`____`), 응답에서 값 꺼내는 위치, 404 처리
- 각 화면의 `// [API]` 위치에 있는 실패 처리 `TODO`

`TODO(공통)`, `TODO(학생 신고 담당)`, `TODO(학생 인증 담당)`, `TODO(관리자 신고 담당)`, `TODO(관리자 인증 담당)`으로 표시해 두었으니 아래 명령으로 담당 부분만 찾을 수 있습니다.

```bash
grep -rn "TODO(학생 신고 담당)" src
```

## 6. 담당별 API 연동 체크리스트

### 공통 — 담당: ________

- [ ] `.env`의 `VITE_API_URL` 설정 (팀원에게 값 공유)
- [ ] 인증 방식 확정 후 `axiosInstance.js` 요청 인터셉터에 토큰 헤더 추가 (또는 `withCredentials`)
- [ ] `axiosInstance.js` `getServerMessage` — 에러 응답 메시지 위치
- [ ] `axiosInstance.js` 401/403 처리
- [ ] `reportMapper.js` `STATUS_FROM_SERVER` 상태값 매핑
- [ ] `reportMapper.js` `toReport` 필드명·사진 형태 변환
- [ ] CORS 확인

### 학생 신고 (`reportApi.js`) — 담당: ________

- [ ] `getMyReports` — ENDPOINTS, 쿼리 파라미터, 응답 목록 위치 (예시 코드 그대로 사용 가능)
- [ ] `getReport` — ENDPOINTS, 구현, 404 → `null`
- [ ] `createReport` — ENDPOINTS, body 필드명, 사진 업로드 방식 (`ReportCreate.jsx` handleFiles TODO)
- [ ] `ReportDetail.jsx` 실패 처리
- [ ] (선택) 위치 목록 API 여부 확인

### 학생 인증 (`authApi.js`) — 담당: ________

- [ ] 로그인 방식 확정 및 `Login.jsx` 화면 연결
- [ ] `login`, `logout`, `getMe` — ENDPOINTS, 구현
- [ ] `Layout.jsx` `getMe` 실패 처리

### 관리자 인증 (`adminAuthApi.js`) — 담당: ________

- [ ] `login` — ENDPOINTS, body 필드명, 응답 → `saveAdminSession({ token, name, role })`
- [ ] `logout` — ENDPOINTS (서버 API 없으면 `clearAdminSession`만)
- [ ] `adminSession.js` 권한 값(`'ADMIN'`) 확인
- [ ] `AdminRoute.jsx` 토큰 만료 처리 (공통 401 처리와 함께)
- [ ] 연동 후 `AdminRoute.jsx`의 개발 모드 로그인 우회(`import.meta.env.DEV`) 유지 여부 결정

### 관리자 신고 (`adminReportApi.js`) — 담당: ________

- [ ] `getAdminReports` — ENDPOINTS, 작성자 이름 필드(`toAdminReport`), 서버 검색/필터·페이지네이션 여부
- [ ] `getAdminReport` — ENDPOINTS, 404 → `null`
- [ ] `getReportStats` — 통계 API 유무 확인 (없으면 목록으로 계산)
- [ ] `updateReportStatus` — ENDPOINTS, body, 응답 형태
- [ ] `AdminDashboard.jsx`, `AdminReportList.jsx`, `AdminReportDetail.jsx` 실패 처리

### 마무리

- [ ] 모든 API 연동 후 `src/api/mock/`과 사용하지 않는 임시 데이터 정리
- [ ] `npm run lint`, `npm run build` 통과
