"use client";

import Image from "next/image";
import { useState } from "react";

import { Modal } from "@/components/Modal";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { wedding, type InterviewAnswer } from "@/config/wedding";

/**
 * 답변이 이어지면 누가 한 말인지 놓치기 쉬워서,
 * 신랑은 옅은 파랑, 신부는 옅은 분홍 칸에 같은 색 테두리를 네 면 모두 두르고,
 * 이름 앞에 두 사람의 동그란 얼굴 사진을 붙여 한눈에 알아보게 한다. (톤은 globals.css)
 */
const WHO = {
  groom: {
    label: "신랑",
    avatar: wedding.groom.avatar,
    box: "border-[1.5px] border-tint-groom-line bg-tint-groom",
    ink: "text-tint-groom-ink",
  },
  bride: {
    label: "신부",
    avatar: wedding.bride.avatar,
    box: "border-[1.5px] border-tint-bride-line bg-tint-bride",
    ink: "text-tint-bride-ink",
  },
  both: { label: "", avatar: "", box: "border border-line bg-white", ink: "" },
} satisfies Record<InterviewAnswer["who"], { label: string; avatar: string; box: string; ink: string }>;

/** 웨딩 인터뷰 — 버튼을 누르면 질문·답변이 모달로 열린다. */
export function Interview() {
  const { interview } = wedding;
  const [open, setOpen] = useState(false);

  if (!interview.enabled || interview.qa.length === 0) return null;

  return (
    <section className="edge pb-24" aria-labelledby="interview-heading">
      <SectionHeading id="interview-heading" icon="interview" title={interview.heading} body={interview.intro} />

      <Reveal delay={0.06} className="mt-8 text-center">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="btn-solid glow-hint active:btn-solid-active"
        >
          {interview.buttonLabel}
        </button>
      </Reveal>

      <Modal open={open} onClose={() => setOpen(false)} title={interview.heading}>
        <dl>
          {interview.qa.map((item, i) => (
            <div key={i} className={i === 0 ? "" : "mt-8 border-t border-line pt-8"}>
              <dt className="flex gap-2 text-[length:calc(15.5px*var(--fs))] font-medium leading-[1.6] tracking-[-0.015em] text-ink">
                <span className="latin shrink-0 text-accent-deep" aria-hidden="true">
                  Q.
                </span>
                <span>{item.q}</span>
              </dt>
              {item.answers
                .filter((answer) => answer.text)
                .map((answer, j) => {
                  const who = WHO[answer.who];

                  return (
                    <dd key={j} className={`mt-3 rounded-[10px] px-4 py-3.5 ${who.box}`}>
                      {who.label && (
                        <span className="flex items-center gap-2">
                          {who.avatar && (
                            <Image
                              src={who.avatar}
                              alt=""
                              width={38}
                              height={38}
                              className="h-[38px] w-[38px] shrink-0 rounded-full object-cover ring-2 ring-white"
                            />
                          )}
                          <span
                            className={`text-[length:calc(13px*var(--fs))] font-medium tracking-[0.02em] ${who.ink}`}
                          >
                            {who.label}
                          </span>
                        </span>
                      )}
                      <span
                        className={`block text-[length:calc(15px*var(--fs))] leading-[1.85] tracking-[-0.015em] text-ink ${
                          who.label ? "mt-2" : ""
                        }`}
                      >
                        {answer.text}
                      </span>
                    </dd>
                  );
                })}
            </div>
          ))}
        </dl>

        {/* 신랑 답변이 모두 채워지면 config 의 pendingNote 를 비우세요. */}
        {interview.pendingNote && (
          <p className="mt-9 border-t border-line pt-6 text-center text-[length:calc(12px*var(--fs))] leading-relaxed text-faint">
            {interview.pendingNote}
          </p>
        )}
      </Modal>
    </section>
  );
}
