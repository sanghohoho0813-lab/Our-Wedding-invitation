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
 * 비율을 자르지 않고 두 줄로 쌓는다 — 단체 사진의 가장자리 얼굴이 잘리지 않게.
 * 크기를 미리 알고 있어 사진이 늦게 떠도 화면이 밀리지 않고, 보이는 곳의 사진만 내려받는다.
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

  // 더 짧은 줄에 다음 사진을 놓는다.
  const columns = useMemo(() => {
    const cols = [
      { height: 0, items: [] as number[] },
      { height: 0, items: [] as number[] },
    ];
    photos.forEach((p, i) => {
      const col = cols[0].height <= cols[1].height ? cols[0] : cols[1];
      col.items.push(i);
      col.height += p.h / p.w;
    });
    return cols;
  }, []);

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
          <p className="mt-5 text-[length:calc(13px*var(--fs))] tracking-[-0.01em] text-accent">
            사진 {photos.length}장 · 누르면 크게 볼 수 있어요
          </p>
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
        <div className="mt-5 flex items-start gap-1.5 px-1.5">
          {columns.map((col, c) => (
            <ul key={c} className="flex min-w-0 flex-1 flex-col gap-1.5">
              {col.items.map((i) => {
                const p = photos[i];
                return (
                  <li key={p.id}>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(i)}
                      aria-label={`${images[i].alt} 크게 보기`}
                      className="block w-full overflow-hidden rounded-[4px]"
                      style={{ aspectRatio: `${p.w} / ${p.h}`, backgroundColor: p.color }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element -- 이미 알맞은 크기로 만들어 둔 사진 */}
                      <img
                        src={`/images/album/${p.name}-s.webp`}
                        alt=""
                        width={p.w}
                        height={p.h}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          ))}
        </div>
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
