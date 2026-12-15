/**
 * 인터뷰에서 "신랑" · "신부" 앞에 붙는 동그란 얼굴 사진 만들기
 *
 *   node scripts/build-avatars.mjs
 *
 * 신랑 · 신부 소개 사진(groom.jpg / bride.jpg)에서 얼굴과 어깨가 들어오는
 * 정사각형을 잘라 240px 로 저장한다. 동그랗게 보이는 것은 화면(CSS)에서 처리한다.
 * 사진을 바꾸면 아래 CROPS 의 위치만 고치고 다시 실행하세요. (원본 900×1125 기준)
 */
import sharp from "sharp";
import path from "node:path";

const DIR = path.join(process.cwd(), "public", "images", "wedding");

const CROPS = {
  groom: { left: 205, top: 115, width: 450, height: 450 },
  bride: { left: 225, top: 110, width: 420, height: 420 },
};

for (const [who, box] of Object.entries(CROPS)) {
  const out = path.join(DIR, `avatar-${who}.jpg`);
  const info = await sharp(path.join(DIR, `${who}.jpg`))
    .rotate()
    .extract(box)
    .resize(240, 240)
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(out);
  console.log(`avatar-${who}.jpg  ${info.width}×${info.height}  ${Math.round(info.size / 1024)}KB`);
}
