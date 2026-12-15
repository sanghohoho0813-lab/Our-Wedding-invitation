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
 *  - 오늘: 검은 동그라미 + 아래 "오늘" + 그 밑에 작은 실시간 시계 — 한국 시간 기준,
 *    자정이 되면 다음 날로 저절로 옮겨 간다. 이 달(예식이 있는 달)이 아닐 때는 표시하지 않는다.
 *    시계는 한 칸보다 조금 넓어서, 일요일 칸은 왼쪽 끝 · 토요일 칸은 오른쪽 끝에 맞춰 달력 밖으로 나가지 않게 한다.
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
                // 오늘 칸만 시계 한 줄만큼 키가 커진다 (그 주의 줄 전체가 함께 늘어난다)
                className={`relative flex flex-col items-center ${isToday ? "min-h-[52px] pb-1.5" : "h-[52px]"}`}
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
                {isToday && (
                  <span
                    aria-hidden="true"
                    // 글자 크기를 바깥 칸에 두어야 줄 높이가 시계 글자에 딱 맞는다 (위에 빈틈이 생기지 않음)
                    className={`relative mt-[3px] whitespace-nowrap text-[length:calc(10px*var(--fs))] leading-none ${
                      cell.weekday === 0 ? "self-start" : cell.weekday === 6 ? "self-end" : ""
                    }`}
                  >
                    <LiveClock className="tracking-[-0.02em] text-muted" />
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
