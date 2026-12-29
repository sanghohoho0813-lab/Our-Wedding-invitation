"use client";

import { Images } from "lucide-react";
import { useRef } from "react";

import { Reveal } from "@/components/Reveal";
import { RichText } from "@/components/RichText";
import { SectionIcon } from "@/components/SectionIcons";
import { wedding } from "@/config/wedding";
import { bringIntoView, useShortcut } from "@/lib/shortcuts";

/**
 * 그날의 사진 — 예식 날 아이폰 스냅으로 담은 사진을 구글 드라이브 폴더로 나눈다.
 * 드라이브에 올린 파일은 그대로 보관되므로 하객은 원본 그대로 내려받을 수 있다.
 * 링크(config snapAlbum.url)가 비어 있는 동안에는 "정리하고 있어요" 안내만 보인다.
 * 바로 아래는 하객이 올린 사진(GuestSnap) — 같은 색 띠로 이어진다.
 */
export function SnapAlbum() {
  const { snapAlbum } = wedding;
  const sectionRef = useRef<HTMLElement>(null);

  // 바로가기 창의 "사진 보러 가기"
  useShortcut("show-photos", () => bringIntoView(sectionRef.current));

  if (!snapAlbum.enabled) return null;

  return (
    <section ref={sectionRef} className="edge band scroll-mt-4" aria-labelledby="snapalbum-heading">
      <Reveal className="text-center">
        <SectionIcon name="gallery" />
        <h2 id="snapalbum-heading" className="section-title">
          {snapAlbum.heading}
        </h2>
        <p className="mt-4 text-[length:calc(14.5px*var(--fs))] leading-relaxed tracking-[-0.01em] text-muted">
          {snapAlbum.subheading}
        </p>
      </Reveal>

      <Reveal delay={0.08}>
        <div className="card mt-8 px-6 py-8 text-center">
          {snapAlbum.body.map((line, i) =>
            line === "" ? (
              <div key={i} className="h-4" aria-hidden="true" />
            ) : (
              <p key={i} className="text-[length:calc(14px*var(--fs))] leading-[1.85] tracking-[-0.01em] text-[#4a473f]">
                <RichText text={line} />
              </p>
            ),
          )}

          {snapAlbum.url ? (
            <>
              <a
                href={snapAlbum.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-solid glow-hint mt-7 w-full gap-2 active:btn-solid-active"
              >
                <Images size={18} strokeWidth={1.8} aria-hidden="true" />
                {snapAlbum.buttonLabel}
              </a>
              <p className="mt-3 text-[length:calc(12.5px*var(--fs))] tracking-[-0.01em] text-faint">{snapAlbum.note}</p>
            </>
          ) : (
            <>
              {/* 링크가 오기 전 — 눌리는 버튼처럼 보이지 않게 */}
              <p
                aria-disabled="true"
                className="mt-7 w-full rounded-[8px] border border-dashed border-line py-4 text-[length:calc(14.5px*var(--fs))] tracking-[-0.01em] text-faint"
              >
                {snapAlbum.buttonLabel}
              </p>
              <p className="mt-3 text-[length:calc(12.5px*var(--fs))] tracking-[-0.01em] text-accent">
                {snapAlbum.pendingLabel}
              </p>
            </>
          )}
        </div>
      </Reveal>
    </section>
  );
}
