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
export function useBackToClose(active: boolean, onClose: () => void) {
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!active) return;

    const id = Math.random().toString(36).slice(2);
    // 주소는 그대로 두고 기록만 하나 더한다. (Next.js 가 자기 정보를 함께 붙여 준다)
    window.history.pushState({ ...window.history.state, overlay: id }, "");

    let closedByBack = false;
    const onPop = () => {
      closedByBack = true;
      onCloseRef.current();
    };
    window.addEventListener("popstate", onPop);

    return () => {
      window.removeEventListener("popstate", onPop);
      // X · 바깥 누르기로 닫혔으면 쌓아 둔 기록을 되돌려 둔다.
      if (!closedByBack && window.history.state?.overlay === id) window.history.back();
    };
  }, [active]);
}
