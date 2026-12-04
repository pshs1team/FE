import * as mock from './mock/reportMock';

// 학생 · 시설 고장 신고 API
// 사용 화면: MyPage, ReportDetail, ReportCreate
// 연동 규칙: 프로젝트 루트 CLAUDE.md 참고
//
// 각 함수는 아래 둘 중 하나의 상태입니다.
//   [mock]  연동 전 — mock 함수를 그대로 반환
//   [api]   연동 완료 — axiosInstance로 서버 호출 (USE_MOCK이면 mock 반환)

/** @typedef {import('./reportMapper').Report} Report */

/**
 * [mock] 내 신고 목록 조회
 * @returns {Promise<Report[]>} 최신순
 */
export const getMyReports = async () => mock.getMyReports();

/**
 * [mock] 신고 상세 조회
 * @param {string} id 신고번호
 * @returns {Promise<Report | null>} 없는 신고면 null
 */
export const getReport = async (id) => mock.getReport(id);

/**
 * [mock] 신고 작성
 * @param {{ building: string, floor: string, place: string, facility: string, content: string,
 *           photos: { name: string, dataUrl: string }[] }} form
 * @returns {Promise<Report>} 생성된 신고 (id 필수: 작성 후 상세 페이지로 이동)
 */
export const createReport = async (form) => mock.createReport(form);
