"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import { DraftMark } from "@/components/DraftMark";
import { GalleryViewer } from "@/components/GalleryViewer";
import { PhotoSlot } from "@/components/PhotoSlot";
import { Reveal } from "@/components/Reveal";
import { RichText } from "@/components/RichText";
import { blurBackground } from "@/config/blur";
import { wedding, type InfoTab } from "@/config/wedding";
import { bringIntoView, useShortcut } from "@/lib/shortcuts";

/**
 * 예식 안내 사항.
 * 항목이 둘 이상이면 탭으로 묶고, 하나뿐이면 탭 없이 제목만 보여준다.
 */
export function InfoTabs() {
  const { infoTabs } = wedding;
  const [active, setActive] = useState(0);
  /** 본문 속 작은 사진을 눌렀을 때 크게 보기 */
  const [viewer, setViewer] = useState<NonNullable<InfoTab["figure"]> | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // 바로가기 창의 "주차 · 식사 안내" — 주차 탭을 펼친 채로 이 섹션을 보여준다.
  useShortcut("show-parking", () => {
    const i = infoTabs.items.findIndex((t) => t.key === "parking");
    setActive(i < 0 ? 0 : i);
    bringIntoView(sectionRef.current);
  });

  if (!infoTabs.enabled || infoTabs.items.length === 0) return null;

  const current: InfoTab = infoTabs.items[active];
  const single = infoTabs.items.length === 1;

  return (
    <section ref={sectionRef} className="scroll-mt-4 pb-24" aria-label="예식 안내 사항">
      {single ? (
        <Reveal className="edge text-center">
          <h2 className="section-title">{current.label}</h2>
        </Reveal>
      ) : (
        <Reveal className="edge">
          <div role="tablist" aria-label="안내 항목" className="flex border-b border-line">
          {infoTabs.items.map((tab, i) => (
            <button
              key={tab.key}
              role="tab"
              type="button"
              id={`tab-${tab.key}`}
              aria-selected={i === active}
              aria-controls={`panel-${tab.key}`}
              onClick={() => setActive(i)}
              className={`tap relative flex-1 text-[length:calc(14.5px*var(--fs))] tracking-[-0.01em] transition-colors ${
                i === active ? "text-accent" : "text-faint"
              }`}
            >
              {tab.label}
              {i === active && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-px h-[1.5px] bg-accent"
                />
              )}
            </button>
            ))}
          </div>
        </Reveal>
      )}

      <Reveal delay={0.06} className="edge mt-7">
        <div
          {...(single
            ? {}
            : { role: "tabpanel", id: `panel-${current.key}`, "aria-labelledby": `tab-${current.key}` })}
        >
          {current.image && (
            <PhotoSlot src={current.image} alt={current.imageAlt} ratio="4 / 3" />
          )}

          <div className={`text-center ${current.image ? "mt-7" : ""}`}>
            {current.body.map((line, i) =>
              line === "" ? (
                <div key={i} className="h-4" aria-hidden="true" />
              ) : line === "{{figure}}" ? (
                current.figure ? (
                  <InfoFigure key={i} figure={current.figure} onOpen={() => setViewer(current.figure!)} />
                ) : null
              ) : (
                <p
                  key={i}
                  className="text-[length:calc(14.5px*var(--fs))] leading-[1.9] tracking-[-0.01em] text-[#4a473f]"
                >
                  <RichText text={line} />
                </p>
              ),
            )}

            {/* 시간표 — 시간이 채워진 항목만 보여준다. */}
            {(current.schedule ?? []).map((group) =>
              group.times.length === 0 ? null : (
                <div key={group.label} className="mt-7">
                  <p className="text-[length:calc(13px*var(--fs))] tracking-[0.02em] text-accent">{group.label}</p>
                  {/* 셔틀 시간은 그 자체가 핵심이라 굵게 */}
                  <p className="mt-2 text-[length:calc(15px*var(--fs))] font-bold leading-[1.9] tracking-[0.01em] text-ink">
                    {group.times.join("  ·  ")}
                  </p>
                </div>
              ),
            )}

            {current.note && (
              <p className="mt-6 text-[length:calc(12.5px*var(--fs))] leading-relaxed text-faint">{current.note}</p>
            )}

            {current.draft && <DraftMark status={current.draft} className="mt-3" />}
          </div>
        </div>
      </Reveal>
      {viewer && (
        <GalleryViewer images={[{ src: viewer.src, alt: viewer.alt }]} startIndex={0} onClose={() => setViewer(null)} />
      )}
    </section>
  );
}

/**
 * 본문 사이의 작은 사진 + 설명 — 예: 주차 등록기.
 * 왼쪽에 조그만 사진(누르면 크게), 오른쪽에 위치 · 순서를 짧게.
 */
function InfoFigure({ figure, onOpen }: { figure: NonNullable<InfoTab["figure"]>; onOpen: () => void }) {
  return (
    <div className="mx-auto my-3 flex max-w-[320px] items-center gap-3.5 rounded-[12px] bg-paper-soft p-3 text-left">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`${figure.title} 사진 크게 보기`}
        className="relative w-[78px] shrink-0 overflow-hidden rounded-[8px] ring-1 ring-line"
        style={{ aspectRatio: "3 / 4.7", ...blurBackground(figure.src) }}
      >
        <Image src={figure.src} alt={figure.alt} fill sizes="80px" className="object-cover object-top" />
      </button>
      <div className="min-w-0">
        <p className="text-[length:calc(14px*var(--fs))] font-bold leading-snug text-ink">
          {figure.title}
          <span className="ml-1.5 text-[length:calc(12px*var(--fs))] font-normal text-faint">{figure.caption}</span>
        </p>
        <ul className="mt-1.5 space-y-0.5 text-[length:calc(12.5px*var(--fs))] leading-[1.6] text-[#4a473f]">
          {figure.lines.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
        <p className="mt-1 text-[length:calc(11px*var(--fs))] text-faint">사진을 누르면 크게 보여요</p>
      </div>
    </div>
  );
}
