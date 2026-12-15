"use client";

import { LiveClock } from "@/components/LiveClock";
import { wedding } from "@/config/wedding";
import { buildMonthGrid, getMonth } from "@/lib/date";
import { useKoreaToday } from "@/lib/useKoreaToday";

const WEEKDAY_KO_SHORT = ["일", "월", "화", "수", "목", "금", "토"];

/**
 * 예식 안내의 종이 달력.
 *
 *  - 예식일: 핫핑크 동그라미 + 아래 손글씨 "결혼식"
 *  - 신혼여행: 아쿠아 띠 + 시작일 아래 "신혼여행"
 *  - 오늘: 검은 동그라미 — 한국 시간 기준, 자정이 되면 다음 날로 저절로 옮겨 간다.
 *    이 달(예식이 있는 달)이 아닐 때는 표시하지 않는다. (달력은 그대로)
 */
export function WeddingCalendar() {
  const date = wedding.wedding.date;
  const [year, month, day] = date.split("-").map(Number);
  const cells = buildMonthGrid(date);
  const today = useKoreaToday();

  // 신혼여행 기간 — "YYYY-MM-DD" 문자열은 그대로 비교해도 날짜 순서와 같다.
  const { weddingLabel, honeymoon } = wedding.calendar;
  const ymd = (d: number) => `${year}-${String(month).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  const inTrip = (d: number) => Boolean(honeymoon.from) && ymd(d) >= honeymoon.from && ymd(d) <= honeymoon.to;

  // 오늘이 이 달 안에 있을 때만 그 날짜 (예: 12월이 지나면 null → 표시 없음)
  const todayDay = today && today.startsWith(ymd(1).slice(0, 8)) ? Number(today.slice(8)) : null;

  return (
    <>
        <p className="serif mt-12 text-center text-[length:calc(17px*var(--fs))] text-accent">{getMonth(date)}월</p>

        <div className="mx-auto mt-6 grid max-w-[320px] grid-cols-7 text-center">
          {WEEKDAY_KO_SHORT.map((label, i) => (
            <span
              key={i}
              className={`pb-3 text-[length:calc(13px*var(--fs))] ${i === 0 ? "text-accent-soft" : "text-faint"}`}
              aria-hidden="true"
            >
              {label}
            </span>
          ))}

          {cells.map((cell, i) => {
            if (cell.day === null) return <span key={i} className="h-[52px]" aria-hidden="true" />;

            const trip = inTrip(cell.day);
            const tripStart = trip && (!inTrip(cell.day - 1) || cell.weekday === 0);
            const tripEnd = trip && (!inTrip(cell.day + 1) || cell.weekday === 6);
            const isToday = today === ymd(cell.day);
            // 아래 작은 글씨 — 결혼식 · 신혼여행 표시가 먼저, 아무것도 없는 날에만 "오늘"
            const label = cell.isWedding
              ? weddingLabel
              : trip && ymd(cell.day) === honeymoon.from
                ? honeymoon.label
                : isToday
                  ? "오늘"
                  : "";

            return (
              <span
                key={i}
                className="relative flex h-[52px] flex-col items-center"
                aria-label={
                  [
                    `${cell.day}일`,
                    isToday && "오늘",
                    cell.isWedding && weddingLabel,
                    trip && honeymoon.label,
                  ]
                    .filter(Boolean)
                    .join(" ") || undefined
                }
                aria-current={isToday ? "date" : undefined}
              >
                {/* 신혼여행 띠 — 한 주가 끝나거나 기간이 끝나는 곳에서 둥글게 닫힌다 */}
                {trip && (
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-[3px] h-[30px] bg-trip ${tripStart ? "ml-1 rounded-l-full" : ""} ${
                      tripEnd ? "mr-1 rounded-r-full" : ""
                    }`}
                  />
                )}
                <span
                  className={`relative flex h-9 w-9 items-center justify-center text-[length:calc(14px*var(--fs))] ${
                    cell.isWedding
                      ? `rounded-full bg-wed font-medium text-white ${isToday ? "ring-2 ring-ink ring-offset-2 ring-offset-paper" : ""}`
                      : isToday
                        ? "rounded-full bg-ink font-medium text-white"
                        : trip
                          ? "font-medium text-trip-ink"
                          : "text-muted"
                  }`}
                >
                  {cell.day}
                </span>
                {label && (
                  <span
                    aria-hidden="true"
                    className={`relative mt-0.5 whitespace-nowrap font-cute text-[length:calc(13.5px*var(--fs))] leading-none ${
                      cell.isWedding ? "text-wed-ink" : trip ? "text-trip-ink" : "text-ink"
                    }`}
                  >
                    {label}
                  </span>
                )}
              </span>
            );
          })}
        </div>

        {/* 달력 아래 한눈에 보는 안내 */}
        {/* 색 점은 글자와 한 줄로 흘러서, 글자가 커져 줄이 바뀌어도 가운데 정렬이 흐트러지지 않는다 */}
        <div className="mx-auto mt-5 space-y-1.5 text-center font-cute text-[length:calc(16.5px*var(--fs))] leading-snug">
          <p className="text-wed-ink">
            <span aria-hidden="true" className="mr-2 inline-block h-3 w-3 rounded-full bg-wed align-[-1px]" />
            {month}월 {day}일 {weddingLabel} ({wedding.wedding.timeLabel})
          </p>
          {todayDay !== null && (
            <p className="text-ink">
              <span aria-hidden="true" className="mr-2 inline-block h-3 w-3 rounded-full bg-ink align-[-1px]" />
              오늘 {month}월 {todayDay}일 {WEEKDAY_KO_SHORT[new Date(year, month - 1, todayDay).getDay()]}요일{" "}
              <LiveClock className="text-[length:calc(13px*var(--fs))] tracking-[-0.01em] text-muted" />
            </p>
          )}
          {honeymoon.from && (
            <p className="text-trip-ink">
              <span
                aria-hidden="true"
                className="mr-2 inline-block h-3 w-5 rounded-full bg-trip align-[-1px] ring-1 ring-trip-ink/25"
              />
              {honeymoon.note}
            </p>
          )}
        </div>
    </>
  );
}
