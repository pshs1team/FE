// 서버 응답 ↔ 화면 데이터 변환 (학생 reportApi.js와 관리자 adminReportApi.js가 함께 사용)
// 화면 코드는 아래 Report 형태를 기준으로 작성되어 있으므로,
// 백엔드 응답 형태가 다르면 화면을 고치지 말고 이 파일에서 맞춰 주세요.

/**
 * 화면에서 사용하는 신고 데이터 형태 (src/data/mockData.js의 MOCK_REPORTS 기준)
 * @typedef {object} Report
 * @property {string} id         신고번호
 * @property {string} building   건물 (예: '본관')
 * @property {string} floor      층 (예: '1층')
 * @property {string} place      교실/장소 (예: '1-7 교실')
 * @property {string} facility   시설 (예: '책상')
 * @property {string} title      제목
 * @property {string} content    신고 내용
 * @property {{ name: string, dataUrl: string | null }[]} photos  첨부 사진 (dataUrl: 이미지 주소)
 * @property {'처리 대기' | '처리 중' | '처리 완료'} status  REPORT_STATUS 값
 * @property {string} createdAt  작성일시 (ISO 문자열)
 * @property {string} reporterId 작성자 id
 */

// 서버 상태값 → 화면 상태값(REPORT_STATUS)
// TODO(공통): 백엔드가 쓰는 상태값 확인 후 채우기 (비어 있으면 서버 값을 그대로 사용)
// 예) import { REPORT_STATUS } from '../data/mockData'; 후
//     { ____: REPORT_STATUS.PENDING, ____: REPORT_STATUS.IN_PROGRESS, ____: REPORT_STATUS.DONE }
const STATUS_FROM_SERVER = {};

export const toClientStatus = (serverStatus) => STATUS_FROM_SERVER[serverStatus] ?? serverStatus;

export const toServerStatus = (clientStatus) =>
  Object.keys(STATUS_FROM_SERVER).find((key) => STATUS_FROM_SERVER[key] === clientStatus) ??
  clientStatus;

/**
 * 서버 신고 데이터 1건 → 화면용 Report
 * @param {object} raw 서버 응답의 신고 1건
 * @returns {Report}
 */
export const toReport = (raw) => ({
  ...raw,
  // TODO(공통): 응답 필드명이 Report와 다르면 여기서 맞추기 (예: id: raw.____, place: raw.____)
  status: toClientStatus(raw.status),
  // TODO(공통): 사진 응답 형태 확인 후 { name, dataUrl } 형태로 변환 (예: URL 배열이면 map으로 변환)
  photos: raw.photos ?? [],
});
