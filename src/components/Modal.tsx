"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

import { lockScroll } from "@/lib/scroll";
import { useBackToClose } from "@/lib/useBackToClose";

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  /** 이 창의 뒤로 가기 기록 칸에 함께 적어 둘 표시 (바로가기 창이 새로고침 뒤 다시 열리게) */
  historyState?: Record<string, unknown>;
};

/** 화면 아래에서 올라오는 시트형 모달. ESC / 배경 탭으로 닫힌다. */
export function Modal({ open, onClose, title, children, historyState }: Props) {
  const [mounted, setMounted] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setMounted(true), []);

  // 휴대폰 뒤로 가기 = 이 창만 닫기 (청첩장을 떠나지 않게)
  useBackToClose(open, onClose, historyState);

  /*
   * onClose 는 부르는 쪽에서 매번 새 함수로 넘어온다.
   * 이걸 아래 효과의 조건에 넣으면 글자를 하나 칠 때마다(다시 그릴 때마다)
   * 효과가 처음부터 다시 돌아 X 버튼으로 초점을 옮겨 버린다.
   * → 키보드가 사라지던 원인. 최신 함수만 ref 에 담아 두고 효과는 열릴 때 한 번만 돈다.
   */
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    // 뒤쪽 청첩장만 멈춰 두므로 닫아도 보던 자리 그대로다.
    const unlock = lockScroll();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
    };
    window.addEventListener("keydown", onKeyDown);
    closeRef.current?.focus();

    return () => {
      unlock();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[95] flex items-end justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
        >
          <div
            className="absolute inset-0 bg-ink/45"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className="shell relative max-h-[86svh] w-full overflow-y-auto rounded-t-[16px] bg-paper"
            initial={{ y: 40 }}
            animate={{ y: 0 }}
            exit={{ y: 30 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-paper px-5 py-3">
              <p className="serif text-[length:calc(15px*var(--fs))] text-accent">{title}</p>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="닫기"
                className="tap -mr-2 w-11 text-muted active:text-ink"
              >
                <X size={18} strokeWidth={1.4} aria-hidden="true" />
              </button>
            </div>

            <div
              className="px-6 pt-6"
              style={{ paddingBottom: "max(env(safe-area-inset-bottom), 28px)" }}
            >
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
