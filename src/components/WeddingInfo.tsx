import { AddToCalendar } from "@/components/AddToCalendar";
import { PhotoSlot } from "@/components/PhotoSlot";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { WeddingCalendar } from "@/components/WeddingCalendar";
import { wedding } from "@/config/wedding";
import { weekdayKo } from "@/lib/date";
import { venueLine } from "@/lib/venue";

/** 예식 안내 — 일시·장소 + 사진 + 종이 달력. */
export function WeddingInfo() {
  const date = wedding.wedding.date;
  const [year, month, day] = date.split("-").map(Number);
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
        <WeddingCalendar />
      </Reveal>

      <Reveal delay={0.1}>
        <AddToCalendar />
      </Reveal>
    </section>
  );
}
