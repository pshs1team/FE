import { REPORT_STATUS } from '../data/mockData';

// 서버 응답 → 화면 데이터 변환 (노션 API 명세서 기준, 학생들이 수정할 필요 없음)

// 서버 상태값('처리대기') ↔ 화면 상태값('처리 대기')
const STATUS_FROM_SERVER = {
  처리대기: REPORT_STATUS.PENDING,
  처리중: REPORT_STATUS.IN_PROGRESS,
  처리완료: REPORT_STATUS.DONE,
};

export const toClientStatus = (serverStatus) => STATUS_FROM_SERVER[serverStatus] ?? serverStatus;

export const toServerStatus = (clientStatus) =>
  Object.keys(STATUS_FROM_SERVER).find((key) => STATUS_FROM_SERVER[key] === clientStatus) ??
  clientStatus;

// 첨부 사진: imageUrls(상세 조회)는 주소, images(신고 등록)는 파일 이름만 옵니다.
const toPhotos = (raw) => {
  if (raw.imageUrls) return raw.imageUrls.map((url) => ({ name: url.split('/').pop(), dataUrl: url }));
  if (raw.images) return raw.images.map((name) => ({ name, dataUrl: null }));
  return [];
};

/** 서버 신고 1건 → 화면에서 쓰는 신고 데이터 (응답에 없는 항목은 빈 값) */
export const toReport = (raw) => ({
  id: String(raw.reportId),
  building: raw.building ?? '',
  floor: raw.floor ?? '',
  place: raw.place ?? raw.location ?? '',
  facility: raw.facility ?? '',
  title: raw.title ?? '',
  content: raw.content ?? '',
  photos: toPhotos(raw),
  status: toClientStatus(raw.status),
  createdAt: raw.createdAt,
  reporterName: raw.reporterName ?? '',
});

export const byNewest = (a, b) => new Date(b.createdAt) - new Date(a.createdAt);
