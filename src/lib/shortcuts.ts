"use client";

import { useEffect, useRef } from "react";

/**
 * 바로가기 신호 — 바로가기 창의 버튼이 청첩장 안의 각 섹션을 열게 한다.
 * (축하 메시지 쓰기 창 · 사진 올리기 창 · 주차 안내 탭 · 마음 전하실 곳)
 */
export type ShortcutName = "open-cheers" | "open-snap-upload" | "show-parking" | "show-accounts";

const EVENT = "wedding:shortcut";

export function emitShortcut(name: ShortcutName) {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: name }));
}

export function useShortcut(name: ShortcutName, handler: () => void) {
  const ref = useRef(handler);
  useEffect(() => {
    ref.current = handler;
  }, [handler]);

  useEffect(() => {
    const on = (e: Event) => {
      if ((e as CustomEvent).detail === name) ref.current();
    };
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, [name]);
}

/** 섹션을 화면에 데려온다 — 곧 창이 열리면 스크롤이 막히므로 부드럽게가 아니라 바로 */
export function bringIntoView(el: Element | null) {
  el?.scrollIntoView({ behavior: "instant", block: "start" });
}
