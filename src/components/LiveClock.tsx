"use client";

import { useEffect, useRef, useState } from "react";

const FORMAT = new Intl.DateTimeFormat("ko-KR", {
  timeZone: "Asia/Seoul",
  hour: "numeric",
  minute: "2-digit",
  second: "2-digit",
  hour12: true,
});

/**
 * 작은 실시간 시계 — "오후 3:59:12" (한국 시간)
 *
 * 1초에 한 번 글자만 바꾼다. 숫자 폭이 일정한 글꼴(tabular-nums)이라
 * 초가 바뀌어도 가운데 정렬된 줄이 좌우로 흔들리지 않는다.
 * 화면 밖에 있거나 다른 앱에 가 있으면 멈춰 배터리를 아낀다.
 */
export function LiveClock({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [text, setText] = useState("");

  useEffect(() => {
    let timer = 0;
    let visible = true;

    const tick = () => {
      window.clearTimeout(timer);
      if (!visible || document.hidden) return;
      setText(FORMAT.format(new Date()));
      // 다음 초가 시작되는 순간에 맞춰 다시 그린다.
      timer = window.setTimeout(tick, 1000 - (Date.now() % 1000) + 15);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      tick();
    });
    if (ref.current) io.observe(ref.current);
    document.addEventListener("visibilitychange", tick);
    tick();

    return () => {
      window.clearTimeout(timer);
      io.disconnect();
      document.removeEventListener("visibilitychange", tick);
    };
  }, []);

  return (
    <span ref={ref} className={`font-sans tabular-nums ${className}`} aria-label={text ? `지금 ${text}` : undefined}>
      {text && `(${text})`}
    </span>
  );
}
