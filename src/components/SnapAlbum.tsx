"use client";

import { ChevronDown, FolderDown } from "lucide-react";
import { useMemo, useState } from "react";

import { GalleryViewer } from "@/components/GalleryViewer";
import { RichText } from "@/components/RichText";
import { SectionIcon } from "@/components/SectionIcons";
import albumData from "@/config/album.json";
import { wedding, type GalleryImage } from "@/config/wedding";
import { INVITATION_ID } from "@/lib/scroll";
import { bringIntoView } from "@/lib/shortcuts";

type AlbumPhoto = { id: string; name: string; w: number; h: number; color: string };
const photos: readonly AlbumPhoto[] = albumData;

const toInvitation = () => bringIntoView(document.getElementById(INVITATION_ID));

/**
 * 그날의 사진 — 예식이 끝난 뒤 청첩장 맨 위에 놓이는 사진첩.
 *
 * 사진은 scripts/build-album.mjs 가 구글 드라이브 폴더에서 가져와 만든다. (config/album.json)
 * 네 칸 격자에 번호를 붙여 한눈에 훑고, 누르면 자르지 않은 사진을 크게 보며 넘긴다.
 * 칸 크기가 정해져 있어 사진이 늦게 떠도 화면이 밀리지 않고, 보이는 곳의 사진만 내려받는다.
 */
export function SnapAlbum() {
  const { snapAlbum } = wedding;
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const images = useMemo<GalleryImage[]>(
    () =>
      photos.map((p, i) => ({
        src: `/images/album/${p.name}-l.webp`,
        alt: `예식 사진 ${i + 1}`,
        width: p.w,
        height: p.h,
        original: true,
        downloadUrl: `https://drive.google.com/uc?export=download&id=${p.id}`,
      })),
    [],
  );

  if (!snapAlbum.enabled) return null;

  const empty = photos.length === 0;

  return (
    <section
      className="pb-20 pt-[calc(env(safe-area-inset-top)+64px)]"
      aria-labelledby="snapalbum-heading"
    >
      <div className="edge text-center">
        <SectionIcon name="gallery" />
        <h2 id="snapalbum-heading" className="section-title">
          {snapAlbum.heading}
        </h2>
        <div className="mt-5 text-[length:calc(14.5px*var(--fs))] leading-[1.85] tracking-[-0.01em] text-muted">
          {snapAlbum.body.map((line, i) => (
            <p key={i}>
              <RichText text={line} />
            </p>
          ))}
        </div>

        {empty ? (
          <p className="mt-8 rounded-[8px] border border-dashed border-line py-5 text-[length:calc(14px*var(--fs))] tracking-[-0.01em] text-accent">
            {snapAlbum.pendingLabel}
          </p>
        ) : (
          <>
            {snapAlbum.request.length > 0 && (
              <div className="mt-6 rounded-[8px] border border-line px-4 py-4 text-[length:calc(13.5px*var(--fs))] leading-[1.8] tracking-[-0.01em] text-muted">
                {snapAlbum.request.map((line, i) => (
                  <p key={i}>
                    <RichText text={line} />
                  </p>
                ))}
              </div>
            )}
            <p className="mt-5 text-[length:calc(13px*var(--fs))] tracking-[-0.01em] text-accent">
              사진 {photos.length}장 · 누르면 크게 볼 수 있어요
            </p>
          </>
        )}

        <button
          type="button"
          onClick={toInvitation}
          className="tap mx-auto mt-2 gap-1 px-4 text-[length:calc(13px*var(--fs))] text-faint underline decoration-line underline-offset-4"
        >
          청첩장 보기
          <ChevronDown size={14} strokeWidth={1.6} aria-hidden="true" />
        </button>
      </div>

      {!empty && (
        <ul className="mt-5 grid grid-cols-4 gap-[3px] px-[3px]">
          {photos.map((p, i) => (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => setOpenIndex(i)}
                aria-label={`${images[i].alt} 크게 보기`}
                className="relative block aspect-square w-full overflow-hidden rounded-[3px]"
                style={{ backgroundColor: p.color }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- 이미 알맞은 크기로 만들어 둔 사진 */}
                <img
                  src={`/images/album/${p.name}-s.webp`}
                  alt=""
                  width={400}
                  height={400}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 min-w-[18px] rounded-br-[5px] bg-black/50 px-1 text-center text-[10px] leading-[16px] tabular-nums text-white"
                >
                  {i + 1}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {snapAlbum.url && (
        <div className="edge mt-9 text-center">
          <a
            href={snapAlbum.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline gap-2 active:bg-paper-deep"
          >
            <FolderDown size={17} strokeWidth={1.6} aria-hidden="true" />
            {snapAlbum.buttonLabel}
          </a>
          <p className="mt-3 text-[length:calc(12.5px*var(--fs))] tracking-[-0.01em] text-faint">{snapAlbum.note}</p>
        </div>
      )}

      {openIndex !== null && (
        <GalleryViewer images={images} startIndex={openIndex} onClose={() => setOpenIndex(null)} />
      )}
    </section>
  );
}
