"use client";

import { useEffect, useRef } from "react";

/**
 * 휴대폰 "뒤로" 를 누르면 열린 창(사진 크게 보기 · 모달)만 닫히게 한다.
 *
 * 창을 열 때 같은 주소로 기록을 하나 쌓아 두면, 뒤로 가기가 그 기록을 먼저 되돌리므로
 * 청첩장을 떠나지 않고 창만 닫힌다. (그러지 않으면 뒤로 = 청첩장 밖으로 나가 버린다)
 * X 나 바깥을 눌러 닫았을 때는 쌓아 둔 기록을 스스로 지워서,
 * 그다음 뒤로 가기는 평소처럼 동작한다.
 */

/** 지금 이 화면에 실제로 열려 있는 창들 — 새로고침 전에 쌓였던 기록 칸과 구별하려고 */
const live = new Set<string>();

/** 기록 칸에 붙이는 표시 중, 다른 창 칸으로 따라 넘어가면 안 되는 것 */
type HistoryState = Record<string, unknown> & { overlay?: string; shortcutSheet?: boolean; shortcutReturn?: unknown };

let chainUntil = 0;
/**
 * 바로가기 버튼이 곧 여는 창(축하 메시지 · 사진 올리기)에 표시를 해 둔다.
 * 그 창에서 뒤로 가기를 누르면 창만 닫히는 게 아니라 한 번 더 뒤로 가서
 * 바로가기 창까지 곧장 돌아간다. (하객 입장에서는 "방금 그 화면" 으로 돌아가는 것)
 */
export function chainNextOverlay(ms = 1500) {
  chainUntil = Date.now() + ms;
}

export function useBackToClose(active: boolean, onClose: () => void, extraState?: Record<string, unknown>) {
  const onCloseRef = useRef(onClose);
  const extraRef = useRef(extraState);
  useEffect(() => {
    onCloseRef.current = onClose;
    extraRef.current = extraState;
  });

  useEffect(() => {
    if (!active) return;

    const id = Math.random().toString(36).slice(2);
    const cur = (window.history.state ?? {}) as HistoryState;
    // 바로가기 창 표시는 그 칸에만 — 위에 쌓이는 다른 창 칸으로 옮겨 붙지 않게 뺀다.
    // ("돌아올 자리" 표시 shortcutReturn 은 일부러 남긴다: 그 위에 연 창을 닫아도 같은 자리로 본다)
    const prevOverlay = cur.overlay;
    const base: HistoryState = { ...cur };
    delete base.shortcutSheet;
    const next = { ...base, ...extraRef.current, overlay: id };
    // 새로고침 · 다른 페이지에서 돌아오기 전에 쌓였던 창 칸 위라면, 새로 쌓지 않고 그 칸을 다시 쓴다.
    // (안 그러면 아무 일도 안 일어나는 "빈 뒤로 가기" 가 한 번 생긴다)
    const stale = typeof prevOverlay === "string" && !live.has(prevOverlay);
    // 바로가기 버튼이 방금 연 창이면, 뒤로 가기 한 번에 바로가기 창까지 돌아간다.
    const chain = Date.now() < chainUntil && Boolean(cur.shortcutReturn);
    if (chain) chainUntil = 0;

    live.add(id);
    // 주소는 그대로 두고 기록만 하나 더한다. (Next.js 가 자기 정보를 함께 붙여 준다)
    if (stale) window.history.replaceState(next, "");
    else window.history.pushState(next, "");

    let closedByBack = false;
    const onPop = () => {
      if (closedByBack) return;
      closedByBack = true;
      onCloseRef.current();
      const now = (window.history.state ?? {}) as HistoryState;
      if (chain && now.shortcutReturn && !now.overlay) window.history.back();
    };
    window.addEventListener("popstate", onPop);

    return () => {
      live.delete(id);
      window.removeEventListener("popstate", onPop);
      // X · 바깥 누르기로 닫혔으면 쌓아 둔 기록을 되돌려 둔다.
      if (!closedByBack && window.history.state?.overlay === id) window.history.back();
    };
  }, [active]);
}
