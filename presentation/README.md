# 발표자료 — REMEMBRALL

- **HTML**: `index.html`을 브라우저로 열기. ←/→ 넘기기, N 대본, F 전체화면
- **claude.ai 덱**: https://claude.ai/artifact/JbzHePMX3Trj193Ptj1g8N (공유받은 계정만)

## PDF로 뽑기

- `index.html`을 Edge · Chrome으로 열고 인쇄(Ctrl/Cmd+P) → "PDF로 저장". 한 쪽에 한 슬라이드(1920×1080)로 나옴
- 인쇄 창에서 **배경 그래픽 켜기**, 여백 "없음", 머리글 · 바닥글 끄기. 용지 크기 · 방향은 페이지가 정한 값 그대로 둘 것
- 시나리오 애니메이션 장(아래 6장)은 PDF에서 빠짐. 그래서 쪽 번호가 화면의 장 번호와 다름
- 글꼴(Google Fonts)이 다 뜬 뒤에 인쇄할 것. 네트워크가 없으면 시스템 글꼴로 찍힘

## 수정

- 원본은 `deck/`. 고친 뒤 claude.ai 덱에 publish (`root` = `presentation/deck`)
- `index.html`은 직접 고치지 말고 `python3 presentation/build/build.py`로 생성
  - Windows에서는 `PYTHONUTF8=1 python presentation/build/build.py` (기본 인코딩이 cp949라 한글이 깨짐)

## 시나리오 애니메이션 슬라이드

- `prob-lost` · `scr-share` · `scr-nearby` · `scr-fade` · `tech-find` · `bm-flow` 6장은 `rmd-player.html#S1` ~ `#S6`을 iframe으로 불러 그 장에 들어오면 처음부터 반복 재생 (나가면 멈춤)
- `rmd-player.html`은 demo 시나리오를 한 파일로 빌드한 결과. 직접 고치지 말고 `cd demo && npm install && npm run embed`로 다시 생성 (demo/README 7장)
- `index.html`과 `rmd-player.html`은 같은 폴더에 둘 것. 폰트는 Google Fonts라 네트워크 필요
- claude.ai 덱에서는 이 6장의 애니메이션 칸이 빈 칸으로 보임 (`rmd-player.html`을 부를 수 없음). 발표는 `index.html`로
