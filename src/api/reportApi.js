import * as mock from './mock/reportMock';
import { toReport } from './reportMapper';
import { isReady, notImplemented, request } from './request';

// ─────────────────────────────────────────────────────────────
// 학생 · 시설 고장 신고 API
// 사용 화면: MyPage(내 신고), ReportDetail(신고 상세), ReportCreate(신고 작성)
//
// 연동 방법
//   1) 아래 ENDPOINTS에 백엔드 명세의 method와 url을 채운다. (경로 변수는 ':id' 형태로)
//   2) 각 함수의 TODO 부분에 요청/응답 처리 코드를 작성하고 throw notImplemented(...)를 지운다.
//      → getMyReports가 실제로 작성된 예시이니 그대로 따라 하면 됩니다.
//   ENDPOINTS가 비어 있으면 기존 임시 데이터(mock/reportMock.js)로 동작합니다.
// ─────────────────────────────────────────────────────────────

/** @typedef {import('./request').Endpoint} Endpoint */
/** @typedef {import('./reportMapper').Report} Report */

/** @type {Record<string, Endpoint>} */
const ENDPOINTS = {
  // TODO(학생 신고 담당): 내 신고 목록 조회
  getMyReports: { method: '', url: '' },
  // TODO(학생 신고 담당): 신고 상세 조회 (예: url에 ':id' 포함)
  getReport: { method: '', url: '' },
  // TODO(학생 신고 담당): 신고 작성
  createReport: { method: '', url: '' },
};

const byNewest = (a, b) => new Date(b.createdAt) - new Date(a.createdAt);

/**
 * [연동 예시] 내 신고 목록 조회 — MyPage에서 사용
 * @returns {Promise<Report[]>} 최신순 신고 목록
 */
export const getMyReports = async () => {
  // 1) ENDPOINTS가 비어 있으면 임시 데이터 사용
  if (!isReady(ENDPOINTS.getMyReports)) return mock.getMyReports();

  // 2) 서버 호출
  //    TODO(학생 신고 담당): 쿼리스트링이 필요하면 두 번째 인자로 전달
  //    예) request(ENDPOINTS.getMyReports, { params: { ____: ____ } })
  const data = await request(ENDPOINTS.getMyReports);

  // 3) 응답에서 목록 꺼내기
  //    TODO(학생 신고 담당): 응답이 배열이 아니라 객체로 감싸져 있으면 여기서 꺼내기 (예: data.____)
  const list = data;
  if (!Array.isArray(list)) {
    throw new Error('신고 목록 응답 형식이 예상과 다릅니다. reportApi.js의 getMyReports를 확인해 주세요.');
  }

  // 4) 화면에서 쓰는 형태(Report)로 변환 후 최신순 정렬
  return list.map(toReport).sort(byNewest);
};

/**
 * 신고 상세 조회 — ReportDetail에서 사용
 * @param {string} id 신고번호
 * @returns {Promise<Report | null>} 없는 신고면 null (화면에서 '신고를 찾을 수 없습니다' 표시)
 */
export const getReport = async (id) => {
  if (!isReady(ENDPOINTS.getReport)) return mock.getReport(id);

  // TODO(학생 신고 담당): 상세 조회 구현 후 아래 throw 삭제
  //   - 요청: request(ENDPOINTS.getReport, { pathParams: { id } })
  //   - 응답: toReport(...)로 변환해서 반환
  //   - 없는 신고(예: 404)는 null 반환 → catch에서 error.status 확인
  throw notImplemented('reportApi.getReport');
};

/**
 * 신고 작성 — ReportCreate에서 사용
 * @param {{ building: string, floor: string, place: string, facility: string, content: string,
 *           photos: { name: string, dataUrl: string }[] }} form 신고 작성 폼 값
 * @returns {Promise<Report>} 생성된 신고 (화면은 report.id로 상세 페이지로 이동)
 */
export const createReport = async (form) => {
  if (!isReady(ENDPOINTS.createReport)) return mock.createReport(form);

  // TODO(학생 신고 담당): 신고 작성 구현 후 아래 throw 삭제
  //   - 요청 body 필드명 확인 (form의 필드명과 다르면 변환)
  //   - 사진 업로드 방식 확인 (multipart/form-data 이면 FormData 사용, 별도 업로드 API인지 등)
  //     ※ 현재 form.photos는 미리보기용 축소 이미지(dataUrl)입니다.
  //       원본 파일이 필요하면 ReportCreate.jsx의 handleFiles TODO 참고
  //   - 응답: toReport(...)로 변환해서 반환 (id 필수)
  throw notImplemented('reportApi.createReport');
};
