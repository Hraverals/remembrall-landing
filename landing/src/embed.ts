// 임베드 모드(?embed=1). 포트폴리오 사이트가 첫 화면을 iframe 으로 보여 줄 때 쓴다.
// 그쪽 iframe 은 pointer-events: none 이라 눌리지 않으므로, 눌러야 하는 재생 컨트롤만 숨긴다. 나머지 화면은 같다.
// 어떤 사이트가 iframe 으로 넣을 수 있는지는 public/_headers 의 frame-ancestors 가 정한다.
export const EMBED =
    new URLSearchParams(window.location.search).get("embed") === "1";
