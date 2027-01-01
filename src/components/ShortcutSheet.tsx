"use client";

import { Camera, Gift, MapPin, MessageCircleHeart, UtensilsCrossed, type LucideIcon } from "lucide-react";

import { Modal } from "@/components/Modal";
import { wedding } from "@/config/wedding";
import { getDday, weekdayKo } from "@/lib/date";
import { emitShortcut, markShortcutReturn, type ShortcutName } from "@/lib/shortcuts";
import { chainNextOverlay } from "@/lib/useBackToClose";
import { naverMapHref, venueLine } from "@/lib/venue";

/** 네이버 지도 버튼 색 — 보자마자 네이버인 줄 알게 */
const NAVER_GREEN = "#03a94d";

/** opensWindow: 누르면 쓰기 · 올리기 창이 열리는 버튼 — 그 창에서 뒤로 가기 한 번이면 바로가기 창으로 */
const ACTIONS: { name: ShortcutName; icon: LucideIcon; title: string; sub: string; opensWindow?: boolean }[] = [
  { name: "show-parking", icon: UtensilsCrossed, title: "주차 · 식사", sub: "주차 등록 · 뷔페 안내" },
  { name: "show-accounts", icon: Gift, title: "마음 전하실 곳", sub: "계좌 · 혼주 연락처" },
  { name: "open-cheers", icon: MessageCircleHeart, title: "축하 메시지", sub: "남기기", opensWindow: true },
  { name: "open-snap-upload", icon: Camera, title: "사진 올리기", sub: "저희의 사진작가가 되어주세요", opensWindow: true },
];

/** 바로가기 창의 뒤로 가기 기록 칸 표시 — 지도에 갔다 와서 페이지가 새로 열려도 이 창을 다시 띄운다 */
const SHEET_HISTORY = { shortcutSheet: true };

/**
 * 바로가기 창 — 예식이 가까워지면(config shortcuts.from 부터) "청첩장 열기" 직후에 뜬다.
 * 하객이 가장 많이 찾는 것들을 한 번에: 네이버 지도 · 주차와 식사 · 마음 전하실 곳 · 축하 메시지 · 사진 올리기.
 * 예식이 끝난 지금은 config 에서 꺼 두었다.
 */
export function ShortcutSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const date = wedding.wedding.date;
  const [, month, day] = date.split("-").map(Number);
  const dday = getDday(date);
  const headline =
    dday.status === "before"
      ? `결혼식까지 D-${dday.days}`
      : dday.status === "today"
        ? "오늘, 저희 결혼합니다 💍"
        : "와 주셔서 고맙습니다";

  /**
   * 창을 닫고 그 섹션을 연다.
   * 닫기 전에 이 창의 기록 칸을 "돌아올 자리" 로 바꿔 두므로, 그다음 뒤로 가기는 이 창으로 돌아온다.
   */
  const go = (name: ShortcutName, opensWindow?: boolean) => {
    markShortcutReturn();
    onClose();
    window.setTimeout(() => {
      if (opensWindow) chainNextOverlay();
      emitShortcut(name);
    }, 380);
  };

  return (
    <Modal open={open} onClose={onClose} title="바로가기" historyState={SHEET_HISTORY}>
      <div className="text-center">
        <p className="serif text-[length:calc(19px*var(--fs))] text-accent-deep">{headline}</p>
        <p className="mt-2 text-[length:calc(13.5px*var(--fs))] leading-relaxed text-muted">
          {month}월 {day}일 {weekdayKo(date)} {wedding.wedding.timeLabel}
          <br />
          {venueLine()}
        </p>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-2.5">
        {/* 네이버 지도 — 바깥 앱으로 나가므로 이 창은 그대로 둔다.
            돌아왔을 때 페이지가 새로 열려도 이 창이 다시 뜬다 (EntryGate · SHEET_HISTORY) */}
        <a
          href={naverMapHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="col-span-2 flex min-h-[78px] flex-col items-center justify-center gap-1 rounded-[12px] px-3 py-3.5 text-center text-white active:opacity-85"
          style={{ backgroundColor: NAVER_GREEN }}
        >
          <MapPin size={22} strokeWidth={1.8} aria-hidden="true" />
          <span className="text-[length:calc(15px*var(--fs))] font-bold leading-tight">네이버 지도</span>
          <span className="text-[length:calc(11.5px*var(--fs))] leading-tight text-white/90">길찾기 · 바로 연결</span>
        </a>

        {ACTIONS.map((a) => (
          <button
            key={a.name}
            type="button"
            onClick={() => go(a.name, a.opensWindow)}
            className="flex min-h-[96px] flex-col items-center justify-center gap-1.5 rounded-[12px] border border-line bg-paper-soft px-3 py-4 text-center active:bg-paper-deep"
          >
            <a.icon size={22} strokeWidth={1.7} aria-hidden="true" className="text-accent-deep" />
            <span className="text-[length:calc(15px*var(--fs))] font-bold leading-tight text-ink">{a.title}</span>
            <span className="text-[length:calc(11.5px*var(--fs))] leading-tight text-muted">{a.sub}</span>
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={onClose}
        className="tap mx-auto mt-5 flex px-4 text-[length:calc(13.5px*var(--fs))] text-faint underline decoration-line underline-offset-4"
      >
        청첩장 보기
      </button>
    </Modal>
  );
}
