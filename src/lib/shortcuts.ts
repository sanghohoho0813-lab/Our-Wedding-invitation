"use client";

import { useEffect, useRef } from "react";

import { getScrollRoot } from "@/lib/scroll";

/**
 * 바로가기 신호 — 바로가기 창의 버튼이 청첩장 안의 각 섹션을 열게 한다.
 * (축하 메시지 쓰기 창 · 사진 올리기 창 · 주차 안내 탭 · 마음 전하실 곳 · 그날의 사진)
 */
export type ShortcutName = "open-cheers" | "open-snap-upload" | "show-parking" | "show-accounts" | "show-photos";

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

/* ───────────── 뒤로 가기 = 바로가기 창으로 돌아오기 ───────────── */

type ReturnMark = { id: string; scroll: number };
/** 지금 서 있는 기록 칸의 "돌아올 자리" 표시 (없으면 null) */
let lastMark: ReturnMark | null = null;

const readMark = (): ReturnMark | null => {
  const m = window.history.state?.shortcutReturn;
  return m && typeof m.id === "string" ? (m as ReturnMark) : null;
};

/**
 * 바로가기 버튼을 누른 순간 — 바로가기 창이 차지하던 뒤로 가기 기록 칸을 지우지 않고
 * "돌아올 자리" 로 바꿔 둔다. 그래서 그다음 뒤로 가기는 청첩장을 떠나지 않고 바로가기 창을 다시 연다.
 * (창이 닫힐 때 기록을 되돌리지 않도록, 창 표시는 같은 칸에서 지운다)
 */
export function markShortcutReturn() {
  const mark: ReturnMark = { id: Math.random().toString(36).slice(2), scroll: getScrollRoot()?.scrollTop ?? 0 };
  const rest = { ...(window.history.state ?? {}) } as Record<string, unknown>;
  delete rest.overlay;
  delete rest.shortcutSheet;
  window.history.replaceState({ ...rest, shortcutReturn: mark }, "");
  lastMark = mark;
}

/**
 * "돌아올 자리" 칸에서 뒤로 가기로 벗어나면 onReturn(그때의 스크롤 위치) 을 부른다.
 * 그 위에 연 창(사진 · 메시지 쓰기)을 닫는 뒤로 가기는 같은 자리이므로 무시한다.
 */
export function useShortcutReturn(onReturn: (scroll: number) => void) {
  const ref = useRef(onReturn);
  useEffect(() => {
    ref.current = onReturn;
  }, [onReturn]);

  useEffect(() => {
    // 새로고침으로 다시 열렸어도 기록 칸에 남은 표시로 이어 간다.
    lastMark = readMark();
    const onPop = () => {
      const prev = lastMark;
      const now = readMark();
      lastMark = now;
      if (prev && now?.id !== prev.id) ref.current(prev.scroll);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
}

/** 섹션을 화면에 데려온다 — 곧 창이 열리면 스크롤이 막히므로 부드럽게가 아니라 바로 */
export function bringIntoView(el: Element | null) {
  el?.scrollIntoView({ behavior: "instant", block: "start" });
}
