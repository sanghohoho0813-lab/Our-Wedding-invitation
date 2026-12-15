"use client";

import { useEffect, useState } from "react";

/** 한국 시간 기준 오늘 — "YYYY-MM-DD" (한국은 서머타임이 없어 항상 UTC+9) */
export function koreaToday(now: Date = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** 다음 한국 자정까지 남은 시간(ms) */
function msUntilKoreaMidnight(now = Date.now()) {
  const KST = 9 * 3_600_000;
  const DAY = 86_400_000;
  const nextMidnight = (Math.floor((now + KST) / DAY) + 1) * DAY - KST;
  return nextMidnight - now;
}

/**
 * 오늘 날짜를 실시간으로 — 한국 자정이 되면 저절로 다음 날로 넘어간다.
 * 휴대폰이 잠들었다 깨거나 다른 앱에 갔다 오면 그때 다시 확인한다. (타이머가 멈췄을 수 있으므로)
 * 서버 HTML 에는 날짜를 넣지 않는다 — 배포한 날이 "오늘"로 굳어 버리기 때문. 첫 화면에서는 null.
 */
export function useKoreaToday() {
  const [today, setToday] = useState<string | null>(null);

  useEffect(() => {
    let timer = 0;
    const tick = () => {
      setToday(koreaToday());
      window.clearTimeout(timer);
      timer = window.setTimeout(tick, msUntilKoreaMidnight() + 500);
    };
    const onVisible = () => {
      if (document.visibilityState === "visible") tick();
    };

    tick();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  return today;
}
