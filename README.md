# Function1790.github.io

백엔드 개발자 이재헌(Function1790)의 포트폴리오.

- **디자인**: Obsidian Aurora Glass — 빌드 도구 없는 바닐라 HTML/CSS/JS
- **구조**: `index.html` 메인 + `blog/*.html` 프로젝트 상세 (`data/*.md`를 `src/render.js`가 클라이언트에서 렌더링)
- **디자인 토큰**: `css/tokens.css` 에서 색상·유리 표면·타이포·모션을 관리

## 로컬 실행

정적 사이트이며 절대 경로(`/css/...`)를 사용하므로 루트에서 서버를 띄워 확인합니다.

```bash
python -m http.server 8788
# http://localhost:8788
```
