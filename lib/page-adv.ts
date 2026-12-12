/** [유재석홍길동 2026-12-13] 이 쪽에만 붙는 예약담당 연락처(장부 광고주 아님)
 *  「광고」 라벨 0 · 고정 바 = 번호만 · 관계 고지 = rel · 손님을 besta12 로 보내는 문장 → 예약담당 번호로 */
export type 쪽광고 = { nick: string; phone: string; tel: string; rel: string };
export const PAGE_ADV: Record<string, 쪽광고> = {
  "/access/dapsimni-miracle-night/": {"nick":"유재석","phone":"010-8156-6558","tel":"01081566558","rel":"이 페이지의 예약 연락처는 답십리미라클나이트 예약담당 유재석이 직접 낸 번호로, 업소 제공 정보를 그대로 실었습니다(확인일 2026-12-13). 현장 상황과 다를 수 있으니 방문 전에 확인이 필요합니다."},
  "/access/daejeon-one-night-5/": {"nick":"홍길동","phone":"010-3242-1504","tel":"01032421504","rel":"이 페이지의 예약 연락처는 대전원나이트 예약담당 홍길동이 직접 낸 번호로, 업소 제공 정보를 그대로 실었습니다(확인일 2026-12-13). 현장 상황과 다를 수 있으니 방문 전에 확인이 필요합니다."},
  "/club/daejeon-one-night-2/": {"nick":"홍길동","phone":"010-3242-1504","tel":"01032421504","rel":"이 페이지의 예약 연락처는 대전원나이트 예약담당 홍길동이 직접 낸 번호로, 업소 제공 정보를 그대로 실었습니다(확인일 2026-12-13). 현장 상황과 다를 수 있으니 방문 전에 확인이 필요합니다."},
};
export const pageAdvOf = (p: string): 쪽광고 | undefined => PAGE_ADV[String(p).replace(/\/?$/, "/")];
/** 쪽광고 쪽 본문 문장 고치기 */
export function 쪽광고글(a: 쪽광고 | undefined) {
  if (!a) return (t: string) => t;
  return (t: string) => String(t ?? "")
    .split("광고문의 창구로").join(`예약담당 ${a.nick} 번호로`)
    .split("카카오톡 아이디 besta12 는 화면 아래 문의 줄에 있습니다.").join("번호는 화면 아래 전화 줄에 있습니다.")
    .split("이 페이지는 지역 안내 목적이라 손님 예약 창구를 따로 두고 있지 않습니다.").join(`예약 문의는 예약담당 ${a.nick} 번호로 하면 됩니다.`);
}
/** 쪽광고 쪽 장부 값(전화 · 담당) */
export function 쪽광고장부<T extends object>(L: T | undefined, a: 쪽광고 | undefined): T | undefined {
  if (!a) return L;
  return { ...(L ?? {}), isAdvertiser: true, telephone: a.phone, nickname: `예약담당 ${a.nick}` } as unknown as T;
}
