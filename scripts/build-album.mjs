/**
 * 구글 드라이브 폴더 → 청첩장 맨 위 사진첩
 *
 *   node scripts/build-album.mjs "https://drive.google.com/drive/folders/…"
 *
 *  - 폴더는 "링크가 있는 모든 사용자 · 뷰어" 로 열려 있어야 한다. (하위 폴더도 함께 읽는다)
 *  - 사진마다 목록용(480px) · 크게 보기용(1800px, 가로 사진은 2800px) WebP 를 만들어 public/images/album 에 둔다.
 *    드라이브에서 직접 불러오면 사람이 몰릴 때 막히므로 화면에 보이는 사진은 사이트에 둔다.
 *  - 원본은 드라이브에 그대로 있고, "원본 저장" 버튼이 그 파일을 내려받게 한다.
 *  - 위치 정보 같은 촬영 정보(EXIF)는 웹용 사진에 남기지 않는다.
 *  - 이미 만든 사진은 건너뛴다. 폴더에서 빠진 사진은 사진첩에서도 뺀다.
 *    다시 실행하면 드라이브의 지금 상태와 똑같아진다.
 */
import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdir, mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { promisify } from "node:util";

import sharp from "sharp";

const run = promisify(execFile);
const OUT = path.join(process.cwd(), "public", "images", "album");
const DATA = path.join(process.cwd(), "src", "config", "album.json");
const THUMB = 480;
const LARGE = 1800;
/** 가로 사진은 대개 단체 사진 — 확대해서 얼굴을 찾을 수 있게 더 크게 남긴다 */
const LARGE_WIDE = 2800;

const folderId = (process.argv[2] ?? "").match(/folders\/([\w-]+)/)?.[1] ?? process.argv[2];
if (!folderId) {
  console.error('사용법: node scripts/build-album.mjs "드라이브 폴더 링크"');
  process.exit(1);
}

/** curl 은 환경의 프록시 · 인증서 설정을 그대로 따른다. */
const curl = (...args) => run("curl", ["-sSfL", "--retry", "3", "-m", "180", ...args], { maxBuffer: 64 * 1024 * 1024 });
const unescape = (s) =>
  s.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

async function listFolder(id, depth = 0) {
  const { stdout } = await curl(`https://drive.google.com/embeddedfolderview?id=${id}#list`);
  const files = [];
  for (const block of stdout.split('<div class="flip-entry"').slice(1)) {
    const href = block.match(/href="([^"]+)"/)?.[1] ?? "";
    const entry = block.match(/id="entry-([\w-]+)"/)?.[1];
    const title = unescape(block.match(/flip-entry-title">([^<]*)/)?.[1] ?? "");
    if (!entry) continue;
    if (href.includes("/folders/")) {
      if (depth < 3) files.push(...(await listFolder(entry, depth + 1)));
    } else files.push({ id: entry, title });
  }
  return files;
}

/** EXIF 의 촬영 시각 "2026:12:20 13:05:11" — 없으면 빈 문자열 */
const takenAt = (exif) => exif?.toString("latin1").match(/20\d\d:\d\d:\d\d \d\d:\d\d:\d\d/)?.[0] ?? "";

const previous = new Map(JSON.parse(await readFile(DATA, "utf8").catch(() => "[]")).map((p) => [p.id, p]));
await mkdir(OUT, { recursive: true });
const existing = new Set(await readdir(OUT));
const work = await mkdtemp(path.join(tmpdir(), "album-"));

const listed = await listFolder(folderId);
const isVideo = (t) => /\.(mp4|mov|m4v|avi|webm|mkv)$/i.test(t);
const skipped = listed.filter((f) => isVideo(f.title)).map((f) => `${f.title} (영상)`);
const queue = listed.filter((f) => !isVideo(f.title));
const photos = [];

async function build({ id, title }) {
  const name = createHash("sha1").update(id).digest("hex").slice(0, 12);
  const old = previous.get(id);
  if (old && existing.has(`${name}-s.webp`) && existing.has(`${name}-l.webp`)) return void photos.push(old);

  const file = path.join(work, name);
  try {
    await curl("-o", file, `https://drive.google.com/uc?export=download&id=${id}`);
    const meta = await sharp(file).metadata();
    const taken = takenAt(meta.exif);
    let source = file;
    try {
      await sharp(file).resize(8, 8).toBuffer();
    } catch {
      // 아이폰 HEIC 처럼 여기서 풀 수 없는 형식은 드라이브가 바꿔 주는 큰 미리보기를 쓴다. (원본 저장은 그대로 원본)
      source = `${file}.preview`;
      await curl("-o", source, `https://drive.google.com/thumbnail?id=${id}&sz=w2400`);
    }
    const longest = meta.autoOrient.width > meta.autoOrient.height ? LARGE_WIDE : LARGE;
    const large = await sharp(source)
      .rotate()
      .resize(longest, longest, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(path.join(OUT, `${name}-l.webp`));
    await sharp(source).rotate().resize({ width: THUMB, withoutEnlargement: true }).webp({ quality: 74 }).toFile(path.join(OUT, `${name}-s.webp`));
    const { data } = await sharp(source).resize(1, 1).removeAlpha().toColourspace("srgb").raw().toBuffer({ resolveWithObject: true });
    const color = `#${[...data.subarray(0, 3)].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
    photos.push({ id, name, w: large.width, h: large.height, color, taken, title });
  } catch (err) {
    skipped.push(`${title} (${String(err.message ?? err).split("\n")[0]})`);
  } finally {
    await rm(file, { force: true });
    await rm(`${file}.preview`, { force: true });
  }
}

await Promise.all(
  Array.from({ length: 4 }, async () => {
    while (queue.length) await build(queue.shift());
  }),
);
await rm(work, { recursive: true, force: true });

// 찍은 시각 순서. 시각이 없는 사진은 파일 이름 순서로 뒤에 둔다.
photos.sort((a, b) => (a.taken || "9").localeCompare(b.taken || "9") || a.title.localeCompare(b.title, "ko", { numeric: true }));

const keep = new Set(photos.flatMap((p) => [`${p.name}-s.webp`, `${p.name}-l.webp`]));
for (const f of await readdir(OUT)) if (!keep.has(f)) await rm(path.join(OUT, f));
await writeFile(DATA, `${JSON.stringify(photos, null, 1)}\n`);

console.log(`폴더 안 파일 ${listed.length}개 → 사진첩 ${photos.length}장`);
if (skipped.length) console.log(`건너뜀 ${skipped.length}개:\n  ${skipped.join("\n  ")}`);
