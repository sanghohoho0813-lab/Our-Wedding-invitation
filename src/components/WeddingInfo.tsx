import { AddToCalendar } from "@/components/AddToCalendar";
import { PhotoSlot } from "@/components/PhotoSlot";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { wedding } from "@/config/wedding";
import { buildMonthGrid, getMonth, weekdayKo } from "@/lib/date";
import { venueLine } from "@/lib/venue";

const WEEKDAY_KO_SHORT = ["일", "월", "화", "수", "목", "금", "토"];

/** 예식 안내 — 일시·장소 + 사진 + 종이 달력. */
export function WeddingInfo() {
  const date = wedding.wedding.date;
  const [year, month, day] = date.split("-").map(Number);
  const cells = buildMonthGrid(date);

  // 신혼여행 기간 — "YYYY-MM-DD" 문자열은 그대로 비교해도 날짜 순서와 같다.
  const { weddingLabel, honeymoon } = wedding.calendar;
  const ymd = (d: number) => `${year}-${String(month).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  const inTrip = (d: number) => Boolean(honeymoon.from) && ymd(d) >= honeymoon.from && ymd(d) <= honeymoon.to;

  return (
    <section className="edge pb-24" aria-labelledby="weddinginfo-heading">
      <SectionHeading id="weddinginfo-heading" icon="info" title="예식 안내" />

      <Reveal className="mt-8 text-center">
        <p className="text-[length:calc(16px*var(--fs))] leading-relaxed tracking-[-0.01em] text-[#4a473f]">
          {year}년 {month}월 {day}일 {weekdayKo(date)} {wedding.wedding.timeLabel}
        </p>
        <p className="mt-1.5 text-[length:calc(16px*var(--fs))] leading-relaxed tracking-[-0.01em] text-[#4a473f]">
          {venueLine()}
        </p>
      </Reveal>

      <Reveal delay={0.06} className="mt-9">
        <PhotoSlot src={wedding.wedding.image} alt={wedding.wedding.imageAlt} ratio="4 / 5" />
      </Reveal>

      {/* 달력 */}
      <Reveal delay={0.08}>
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
            const label = cell.isWedding
              ? weddingLabel
              : trip && ymd(cell.day) === honeymoon.from
                ? honeymoon.label
                : "";

            return (
              <span
                key={i}
                className="relative flex h-[52px] flex-col items-center"
                aria-label={
                  cell.isWedding
                    ? `${cell.day}일 ${weddingLabel}`
                    : trip
                      ? `${cell.day}일 ${honeymoon.label}`
                      : undefined
                }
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
                      ? "rounded-full bg-accent-soft text-white"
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
                      cell.isWedding ? "text-accent-deep" : "text-trip-ink"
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
          <p className="text-accent-deep">
            <span aria-hidden="true" className="mr-2 inline-block h-3 w-3 rounded-full bg-accent-soft align-[-1px]" />
            {month}월 {day}일 {weddingLabel}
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
      </Reveal>

      <Reveal delay={0.1}>
        <AddToCalendar />
      </Reveal>
    </section>
  );
}
