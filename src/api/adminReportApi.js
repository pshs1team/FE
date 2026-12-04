import * as mock from './mock/adminReportMock';

// 관리자 · 신고 관리 API
// 사용 화면: AdminDashboard, AdminReportList, AdminReportDetail
// 연동 규칙: 프로젝트 루트 CLAUDE.md 참고

/** @typedef {import('./reportMapper').AdminReport} AdminReport */
/** @typedef {{ total: number, pending: number, inProgress: number, done: number }} ReportStats */

/**
 * [mock] 전체 신고 목록 (검색·상태 필터는 화면에서 처리)
 * @returns {Promise<AdminReport[]>} 최신순
 */
export const getAdminReports = async () => mock.getAdminReports();

/**
 * [mock] 신고 상세
 * @param {string} id 신고번호
 * @returns {Promise<AdminReport | null>} 없는 신고면 null
 */
export const getAdminReport = async (id) => mock.getAdminReport(id);

/**
 * [mock] 신고 현황 통계 (통계 API가 없으면 getAdminReports 결과로 계산)
 * @returns {Promise<ReportStats>}
 */
export const getReportStats = async () => mock.getReportStats();

/**
 * [mock] 처리 상태 변경
 * @param {string} id 신고번호
 * @param {'처리 중' | '처리 완료'} status REPORT_STATUS 값
 * @returns {Promise<AdminReport>} 변경된 신고
 */
export const updateReportStatus = async (id, status) => mock.updateReportStatus(id, status);
