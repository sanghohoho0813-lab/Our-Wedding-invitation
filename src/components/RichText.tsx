import { Fragment } from "react";

/**
 * config 문구 안의 **굵게** 표시를 실제 굵은 글씨로 바꿔 준다.
 *   "연세동문회관으로 입·출차하시면 **2시간 무료 주차**가 제공됩니다."
 * 굵게 할 곳만 별표 두 개로 감싸면 되고, 별표가 없으면 그대로 보인다.
 *
 * keepMarks: 개발자 버전(NOTICE.md)처럼 마크다운 원문 느낌을 살릴 때 — 별표를 흐리게 남긴다.
 */
export function RichText({
  text,
  strongClassName = "font-bold text-ink",
  keepMarks = false,
  markClassName = "",
}: {
  text: string;
  strongClassName?: string;
  keepMarks?: boolean;
  markClassName?: string;
}) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 0 ? (
          <Fragment key={i}>{part}</Fragment>
        ) : (
          <Fragment key={i}>
            {keepMarks && <span className={markClassName}>**</span>}
            <strong className={strongClassName}>{part}</strong>
            {keepMarks && <span className={markClassName}>**</span>}
          </Fragment>
        ),
      )}
    </>
  );
}
