# FE

풍생고 시설 고장 신고 시스템 프론트엔드 (React + Vite)

```bash
npm install
cp .env.example .env   # VITE_API_URL에 백엔드 서버 주소 입력
npm run dev
```

## API 연동

API 연동 규칙과 기능별 관련 파일은 [CLAUDE.md](CLAUDE.md)에 정리되어 있습니다.
연동 전인 API는 mock 데이터로 동작하므로, 담당 기능만 하나씩 연동하면 됩니다.

Claude Code에 아래처럼 Swagger 링크와 담당 기능만 전달하세요.

```text
Swagger: http://localhost:8080/swagger-ui/index.html
담당 기능: 관리자 신고 관리 (신고 목록, 신고 상세, 통계, 처리 상태 변경)

CLAUDE.md의 API 연동 규칙에 따라 위 Swagger 명세를 확인하고 담당 기능의 API를 연동해줘.
명세에 없는 내용은 추측하지 말고 물어봐 주고, 기존 UI와 기능은 바꾸지 마.
끝나면 lint와 build를 확인하고, 연동한 API와 바뀐 파일을 정리해줘.
```

담당 기능 이름은 CLAUDE.md의 "기능별 관련 파일" 표에 있는 이름을 쓰면 됩니다.
서버 없이 화면만 볼 때는 `.env`에 `VITE_USE_MOCK=true`를 넣으세요.
