/**
 * ─────────────────────────────────────────────────────────────
 *  청첩장 전체 데이터
 * ─────────────────────────────────────────────────────────────
 *  이 파일 하나만 수정하면 청첩장의 모든 내용이 바뀝니다.
 *  컴포넌트 안에는 이름 / 날짜 / 주소 / 계좌번호를 하드코딩하지 않습니다.
 *
 *  ※ image 값이 "" 인 항목은 아직 사진이 준비되지 않은 자리입니다.
 *    경로만 넣으면 그 자리에 바로 표시됩니다. (없으면 안내 블록이 보입니다)
 * ─────────────────────────────────────────────────────────────
 */

/**
 * 아직 확정되지 않은 내용 표시.
 *
 *   "example"            → 화면에 [예시] 로 표시
 *   "needs-confirmation" → 화면에 [확인 필요] 로 표시
 *
 * 내용이 확정되면 해당 항목의 draft 줄만 지우면 표시가 사라집니다.
 */
export type DraftStatus = "example" | "needs-confirmation";

/** 한 줄짜리 소개 문구 (신랑·신부 소개 카드 등) */
export type IntroLine = {
  /** 앞에 붙는 작은 라벨 — 비우면 문구만 표시 */
  label?: string;
  text: string;
  draft?: DraftStatus;
};

export type GalleryImage = {
  /** /public 기준 경로 또는 외부 CDN URL */
  src: string;
  alt: string;
  /** 잘리는 위치 조정 (CSS object-position). 생략하면 "center" */
  objectPosition?: string;
  /**
   * true 면 사이트가 다시 압축하지 않고 올린 파일을 그대로 보여준다.
   * (포토부스 사진처럼 글자 · 테두리가 있어 원본 그대로가 중요한 사진)
   */
  original?: boolean;
  /** 사진 크기(px) — 알면 불러오는 동안에도 비율이 맞는다 */
  width?: number;
  height?: number;
  /** 있으면 크게 보기 화면에 "원본 저장" 이 보인다 */
  downloadUrl?: string;
};

export type Account = {
  bank: string;
  holder: string;
  number: string;
  /** 예: "신랑", "아버지", "어머니" */
  relation?: string;
};

export type ContactPerson = {
  role: string;
  name: string;
  phone: string;
};

export type TimelineItem = {
  draft?: DraftStatus;
  /** 화면에 표시할 날짜 */
  date: string;
  /** 소제목 — 예: "첫 만남" */
  title: string;
  /** 본문 (highlight 로 지정한 문구는 강조 표시됩니다) */
  body: string;
  highlight?: string;
  image: string;
};

/** 인터뷰 한 줄 — 누가 답했는지 함께 표시한다. */
export type InterviewAnswer = {
  who: "groom" | "bride" | "both";
  text: string;
  draft?: DraftStatus;
};

export type InterviewItem = {
  q: string;
  answers: readonly InterviewAnswer[];
};

/** 서로에게 남기는 짧은 편지 */
export type Letter = {
  /** 누가 쓴 편지인지 */
  from: "groom" | "bride";
  label: string;
  body: string[];
  draft?: DraftStatus;
};

export type InfoTab = {
  key: string;
  label: string;
  image: string;
  imageAlt: string;
  /** 본문. 빈 문자열은 한 줄 띄우기, "{{figure}}" 줄에는 아래 figure 가 들어갑니다. */
  body: string[];
  /** 본문 사이에 놓이는 작은 사진 + 설명 (누르면 사진을 크게) */
  figure?: { src: string; alt: string; title: string; caption: string; lines: readonly string[] };
  /** 시간표처럼 줄 세워 보여줄 내용 — times 가 비어 있으면 표시되지 않습니다. */
  schedule?: readonly { label: string; times: readonly string[] }[];
  /** 본문 아래 작은 글씨 안내 */
  note?: string;
  draft?: DraftStatus;
};

export const wedding = {
  /* ── 신랑 ─────────────────────────────────────────────── */
  groom: {
    name: "김상호",
    firstName: "상호",
    lastName: "김",
    englishName: "Sangho",
    phone: "010-9239-2430",
    /** COUPLE 섹션에 표시할 생년월일 — 비우면("") 표시되지 않습니다. */
    birth: "1990. 08. 13",
    mbti: "ENFJ",
    /** 소개 카드에 한 줄씩 들어갑니다. 확정되면 draft 줄만 지우세요. */
    likes: {
      label: "좋아하는 것",
      text: "노래 부르기 · 웨이트 트레이닝 · 바이브 코딩",
    } satisfies IntroLine,
    /** 상대가 본 나 — 신부가 직접 써주면 가장 좋습니다. */
    partnerQuote: {
      label: "지윤이 보는 상호",
      text: "너무 귀엽고 깜찍하지만 한편으로는 듬직한 아기강아지",
    } satisfies IntroLine,
    photo: "/images/wedding/groom.jpg",
    photoAlt: "부케를 든 신랑 김상호",
    /** 인터뷰 "신랑" 앞 동그란 얼굴 — 위 사진에서 잘라 만든다 (scripts/build-avatars.mjs) */
    avatar: "/images/wedding/avatar-groom.jpg",
    father: "김영훈",
    mother: "원정연",
    /** 부모님 성함 앞 고인 표기가 필요할 때 사용 (예: "故") */
    fatherPrefix: "",
    motherPrefix: "",
    relation: "장남",
  },

  /* ── 신부 ─────────────────────────────────────────────── */
  bride: {
    name: "창지윤",
    firstName: "지윤",
    lastName: "창",
    englishName: "Jiyoon",
    phone: "010-8235-7641",
    birth: "1993. 06. 02",
    mbti: "ISFP",
    likes: {
      label: "좋아하는 것",
      text: "인형뽑기 · 산책",
    } satisfies IntroLine,
    partnerQuote: {
      label: "상호가 보는 지윤",
      text: "모든 순간을 함께하고 싶은 가장 소중한 사람",
    } satisfies IntroLine,
    photo: "/images/wedding/bride.jpg",
    photoAlt: "꽃밭에 선 신부 창지윤",
    /** 인터뷰 "신부" 앞 동그란 얼굴 — 위 사진에서 잘라 만든다 (scripts/build-avatars.mjs) */
    avatar: "/images/wedding/avatar-bride.jpg",
    father: "창지환",
    mother: "유병연",
    fatherPrefix: "",
    motherPrefix: "",
    relation: "장녀",
  },

  /* ── 예식 정보 ────────────────────────────────────────── */
  wedding: {
    /** YYYY-MM-DD (요일·달력·D-day가 이 값에서 자동 계산됩니다) */
    date: "2026-12-20",
    /** HH:mm — 24시간 표기 */
    time: "13:00",
    /** 화면에 보여줄 시간 문구 */
    timeLabel: "오후 1시",
    /** 청첩장 화면에 보여줄 장소명 */
    venue: "연세대학교 신촌캠퍼스 동문회관",
    /** 예식이 열리는 층 — 비우면 표시되지 않습니다. */
    ceremonyFloor: "3층",
    /** 정확한 홀 이름이 정해지면 입력하세요. 비워두면 표시되지 않습니다. */
    hall: "",
    address: "서울 서대문구 연세로 50",
    /** 지도 앱 검색에 쓰는 실제 등록 상호 (화면에는 보이지 않습니다) */
    mapQuery: "연세동문회관예식장",
    /** 네이버지도 확정 장소 링크 — 비우면 mapQuery 검색으로 대체됩니다. */
    naverMapUrl: "https://naver.me/5xgOX94G",
    /** 예식장 대표번호 — 비우면 표시되지 않습니다. */
    tel: "",
    /** 예식 안내 섹션 사진 */
    image: "/images/wedding/info.jpg",
    imageAlt: "장미 부케를 들고 마주 안은 신랑과 신부",
  },

  /* ── 예식 안내 달력 표시 ───────────────────────────────────
     예식일 아래 귀여운 글씨와, 신혼여행 기간 띠를 달력에 함께 그린다.
     신혼여행을 빼려면 honeymoon.from 을 "" 로 두면 됩니다. */
  calendar: {
    /** 예식일(20일) 아래 작은 글씨 */
    weddingLabel: "결혼식",
    honeymoon: {
      /** YYYY-MM-DD — 이 기간에 민트색 띠가 그려진다 */
      from: "2026-12-22",
      to: "2026-12-30",
      /** 시작일 아래 작은 글씨 */
      label: "신혼여행",
      place: "태국",
      /** 달력 아래 한 줄 안내 */
      // ✈️ 가 혼자 다음 줄로 떨어지지 않게 앞은 줄바꿈 없는 공백(\u00a0)
      note: "12월 22일 ~ 30일 태국 신혼여행\u00a0✈️",
    },
  },

  /* ── HERO ─────────────────────────────────────────────── */
  hero: {
    /** 큰 필기체 제목 (줄바꿈은 배열로) */
    title: ["our", "wedding", "day"],
    image: "/images/wedding/hero.jpg",
    imageAlt: "노을빛 들판에서 서로를 안은 신랑과 신부",
    /**
     * 화면이 넓고 낮을수록(폴더블 펼침 · PC) 사진이 위아래로 잘린다.
     * 값을 낮추면 잘리는 창이 위로 올라가 두 사람이 화면 아래쪽으로 내려온다.
     * 첫 화면은 위아래에 글자가 있으므로 두 사람을 가운데로 내린다.
     */
    imagePosition: "50% 6%",
    /** 사진 아래쪽 영문 문구 */
    caption: ["Forever begins with a single step,", "And love guides us every step of the way."],
  },

  /* ── 초대의 글 ────────────────────────────────────────── */
  invitation: {
    heading: "저희 결혼합니다",
    /** 아직 다듬는 중이라면 draft: "example" 을 다시 넣으면 [예시] 가 표시됩니다. */
    draft: undefined as DraftStatus | undefined,
    body: [
      "서로의 가장 편한 사람이 되어",
      "평범한 날들을 오래 함께",
      "살아가기로 했습니다.",
      "",
      "저희 두 사람의 새로운 시작을",
      "소중한 분들과 함께하고 싶습니다.",
      "",
      "편한 마음으로 오셔서",
      "따뜻하게 축하해 주시면 감사하겠습니다.",
    ],
  },

  /* ── 인용구 ───────────────────────────────────────────── */
  quote: {
    enabled: true,
    image: "/images/wedding/quote.jpg",
    imageAlt: "면사포 아래에서 마주 본 신랑과 신부",
    /** 영문 문구가 필요 없으면 빈 배열로 두세요. */
    en: ["You can not be happy every day.", "But there are happy things every day."] as string[],
    ko: ["매일 행복할 순 없지만,", "행복한 것들은 매일 있어."],
    source: "〈월트 디즈니〉, 곰돌이 푸 中",
  },

  /* ── 웨딩 인터뷰 ──────────────────────────────────────── */
  interview: {
    enabled: true,
    heading: "웨딩 인터뷰",
    intro: ["두 사람이 직접 답한", "짧은 인터뷰입니다."],
    buttonLabel: "인터뷰 읽어보기",
    /** 모달 맨 아래 안내. 비우면 표시되지 않습니다. */
    pendingNote: "",
    qa: [
      {
        q: "두 분은 어떻게 만나셨나요?",
        answers: [
          {
            who: "both",
            text: "2022년 8월 신랑이 운영하던 사교모임에서 처음 만났어요. 두 달 뒤인 10월 12일에 연인이 되었습니다.",
          },
        ],
      },
      {
        q: "서로의 첫인상은 어땠나요?",
        answers: [
          {
            who: "groom",
            text: "야무지고 똑 부러지는데 사람들에게 잘 맞춰주고 리액션도 좋았어요. 무엇보다 밝았습니다. 곁에 있는 사람에게 좋은 에너지를 주는 사람이구나 싶었어요.",
          },
          {
            who: "bride",
            text: "멋진 모임장이라고 생각했어요. 그런데 몸이 크고 너무 어른 같아서 처음엔 말 걸기가 쉽지 않았어요.",
          },
        ],
      },
      {
        q: "지금 서로에게 어떤 사람인가요?",
        answers: [
          {
            who: "groom",
            text: "저에게 절대 없어서는 안 될 세상에서 가장 소중한 사람이요. 힘들 때도 기쁠 때도 가장 먼저 떠오르고 모든 순간을 함께하고 싶은 사람입니다.",
          },
          {
            who: "bride",
            text: "너무 귀엽고 깜찍한데 한편으로는 듬직한 아기강아지 같아요.",
          },
        ],
      },
      {
        q: "둘이 함께 있을 때 가장 좋아하는 시간은?",
        answers: [
          {
            who: "groom",
            text: "날씨 좋은 날 나들이 가는 차 안이요. 함께 미래에 대한 행복한 상상을 하면서 이런저런 이야기를 나누는 그 시간이 가장 좋습니다.",
          },
          {
            who: "bride",
            text: "같이 맛있는 거 먹으면서 반주하는 시간이요. 여행 가서 멋진 풍경을 보고 새로운 걸 함께 해보는 것도 좋아해요.",
          },
        ],
      },
      {
        q: "두 분을 한 문장으로 표현하면?",
        answers: [
          {
            who: "groom",
            text: "천생연분이라는 게 정말 있구나 하고 생각해요.",
          },
          {
            who: "bride",
            text: "닮은 점은 함께 웃고, 다른 점은 서로 채워주는 사이.",
          },
        ],
      },
      {
        q: "결혼을 결심하게 된 순간이 있나요?",
        answers: [
          {
            who: "groom",
            text: "머리부터 발끝까지 제 이상형이에요. 제가 힘들 때마다 뒤에서 지지해 주고 늘 제 편이 되어 줍니다. 저는 꿈을 꾸며 사는 사람인데 그 꿈을 이룰 수 있게 방향을 잡아주고 응원해 줘요. 밖에서 아무리 힘든 일이 있어도 집에 와서 지윤이를 보면 다 사라지더라고요. 함께 있을 때가 가장 편안하고 행복합니다.",
          },
          {
            who: "bride",
            text: "어떤 상황에서도 저부터 챙겨주는 모습이요. 제가 예민할 때도 휩쓸리지 않고 차분히 들어줘요. 좋은 남편이자 좋은 아빠가 될 것 같은 가정적인 모습에 마음이 놓였습니다.",
          },
        ],
      },
    ] satisfies InterviewItem[],
  },

  /* ── D-DAY 배너 ───────────────────────────────────────── */
  ddayBanner: {
    enabled: true,
    image: "/images/wedding/dday.jpg",
    imageAlt: "노을빛 들판에서 입맞추는 신랑과 신부",
  },

  /* ── 갤러리 ───────────────────────────────────────────── */
  gallery: [
    { src: "/images/wedding/01.jpg", alt: "호숫가에서 입맞추는 신랑과 신부" },
    { src: "/images/wedding/02.jpg", alt: "면사포를 쓰고 이마를 맞댄 두 사람" },
    { src: "/images/wedding/03.jpg", alt: "다리를 배경으로 손을 맞잡은 신랑과 신부" },
    { src: "/images/wedding/04.jpg", alt: "강가에서 마주 안은 신랑과 신부" },
    { src: "/images/wedding/05.jpg", alt: "계단에 나란히 앉은 신랑과 신부" },
    { src: "/images/wedding/06.jpg", alt: "부케를 건네는 신랑과 웃는 신부" },
    { src: "/images/wedding/07.jpg", alt: "잔디밭 돗자리에 누워 마주 보는 두 사람" },
    { src: "/images/wedding/08.jpg", alt: "붉은 꽃밭을 함께 걷는 신랑과 신부" },
    { src: "/images/wedding/09.jpg", alt: "나무가 늘어선 길을 함께 걷는 두 사람" },
    { src: "/images/wedding/10.jpg", alt: "단풍나무 아래 나란히 앉은 두 사람" },
    { src: "/images/wedding/11.jpg", alt: "장미 부케를 들고 나란히 선 신랑과 신부" },
    { src: "/images/wedding/12.jpg", alt: "하늘을 배경으로 서로를 안은 두 사람" },
    { src: "/images/wedding/13.jpg", alt: "마주 보며 활짝 웃는 신랑과 신부" },
    { src: "/images/wedding/14.jpg", alt: "면사포 아래에서 마주 안은 두 사람" },
    { src: "/images/wedding/15.jpg", alt: "노을빛 들판에서 입맞추는 신랑과 신부" },
  ] satisfies GalleryImage[],

  /* ── 우리의 일상 ──────────────────────────────────────────
     연애하며 휴대폰으로 찍은 사진들.
     scripts/build-daily.mjs 를 실행하면 아래 배열을 그대로 뽑아줍니다. */
  dailyGallery: {
    /** 별도 섹션이 아니라 "우리의 시간" 타임라인 중간에 펼쳐집니다. */
    enabled: true,
    heading: "우리의 일상",
    body: ["화보가 아닌, 우리가 살아온 모습입니다."],
    images: [
      { src: "/images/daily/img_2159.jpg", alt: "벚꽃 아래에서 볼을 맞댄 두 사람" },
      { src: "/images/daily/img_0042.jpg", alt: "숲이 보이는 난간에서 함께 웃는 두 사람" },
      { src: "/images/daily/img_7018.jpg", alt: "꽃밭을 배경으로 나란히 선 두 사람" },
      { src: "/images/daily/img_3584.jpg", alt: "겨울 바다에서 볼에 입맞추는 두 사람" },
      { src: "/images/daily/img_0047.jpg", alt: "야경 조명 앞에서 장난스럽게 웃는 두 사람" },
      { src: "/images/daily/img_0032.jpg", alt: "마주 앉아 함께 저녁을 먹는 두 사람" },
      { src: "/images/daily/img_3575.jpg", alt: "음료를 앞에 두고 붙어 앉은 두 사람" },
      { src: "/images/daily/img_0113.jpg", alt: "인형뽑기장 불빛 아래에서 웃는 두 사람" },
      { src: "/images/daily/img_8701.jpg", alt: "인형뽑기장에서 나란히 기댄 두 사람" },
      { src: "/images/daily/img_3572.jpg", alt: "네 컷 사진기로 남긴 두 사람" },
      { src: "/images/daily/img_3590.jpg", alt: "조명 아래에서 얼굴을 맞댄 두 사람" },
      { src: "/images/daily/img_3592.jpg", alt: "저녁 자리에서 함께 찍은 두 사람" },
      { src: "/images/daily/img_3971.jpg", alt: "집에서 장난스럽게 찍은 두 사람" },
      { src: "/images/daily/img_0034.jpg", alt: "운동하는 서로를 찍어주는 두 사람" },
      { src: "/images/daily/img_0035.jpg", alt: "운동복 차림으로 나란히 선 두 사람" },
      { src: "/images/daily/img_0102.jpg", alt: "운동 중에 마주 본 두 사람" },
      { src: "/images/daily/img_1323.jpg", alt: "운동기구 위에서 힘내는 신부" },
      { src: "/images/daily/img_3571.jpg", alt: "양이 있는 초원에서 마주 안은 두 사람" },
      { src: "/images/daily/img_7332.jpg", alt: "양이 있는 초원에 나란히 선 두 사람" },
      { src: "/images/daily/img_3567.jpg", alt: "강가 노을을 배경으로 안은 두 사람" },
      { src: "/images/daily/img_3603.jpg", alt: "야자수가 보이는 창가에서 웃는 두 사람" },
      { src: "/images/daily/img_3576.jpg", alt: "물가에서 어깨를 맞댄 두 사람" },
      { src: "/images/daily/img_0106.jpg", alt: "분홍색 지프차에 앉은 신랑" },
      { src: "/images/daily/img_0108.jpg", alt: "물 위에서 손으로 하트를 만든 두 사람" },
      { src: "/images/daily/img_7334.jpg", alt: "모래언덕에서 함께 뛰어오른 두 사람" },
      { src: "/images/daily/img_7335.jpg", alt: "모래언덕에서 마주 본 두 사람" },
    ] satisfies GalleryImage[],
  },

  /* ── 우리의 시간 ──────────────────────────────────────────
     연인이 된 날부터 결혼까지를 한 흐름으로 보여준다.
     중간(photosAfter 다음)에 그동안 찍은 일상 사진이 펼쳐진다. */
  timeline: {
    enabled: true,
    heading: "우리의 시간",
    /** 몇 번째 항목 뒤에 사진을 펼칠지. -1 이면 사진을 넣지 않습니다. */
    photosAfter: 1,
    photosHeading: "그 사이의 날들",
    /**
     * 포토부스에서 찍은 사진들 — 일상 사진 아래에 옆으로 넘겨 보는 줄로 놓인다.
     * 테두리 · 글자까지 한 장의 작품이라 자르지 않고(2:3 그대로) 다시 압축하지도 않는다.
     */
    booth: {
      heading: "네 컷으로 남긴 날들",
      images: [
        { src: "/images/booth/booth-01.jpg", alt: "하루필름 포토부스에서 함께 찍은 여섯 컷 사진", original: true },
        { src: "/images/booth/booth-02.jpg", alt: "놀이공원 만화 프레임으로 찍은 포토부스 사진", original: true },
        { src: "/images/booth/booth-03.jpg", alt: "파워부스에서 손하트를 만든 네 컷 사진", original: true },
        { src: "/images/booth/booth-04.jpg", alt: "위에서 내려다본 구도로 찍은 네 컷 사진", original: true },
        { src: "/images/booth/booth-05.jpg", alt: "뮤지컬 42번가 프레임으로 찍은 포토부스 사진", original: true },
      ] satisfies GalleryImage[],
    },
    /**
     * 사진 묶음 아래에 차례로 놓이는 짧은 영상들. 소리가 없는 영상만 넣어주세요.
     * 저절로 재생되고 끝없이 반복되며, 배경음악은 그대로 이어집니다.
     * 빼려면 그 항목을 지우면 됩니다. (webm 은 H.264 를 못 읽는 브라우저용 예비 파일)
     */
    videos: [
      {
        src: "/video/moment.mp4",
        webm: "/video/moment.webm",
        poster: "/video/moment-poster.jpg",
        alt: "포토부스에서 머리띠를 쓰고 장난치는 두 사람",
        ratio: "3 / 2",
      },
      {
        src: "/video/booth-live.mp4",
        webm: "/video/booth-live.webm",
        poster: "/video/booth-live-poster.jpg",
        alt: "포토그레이 네 컷 프레임 속에서 움직이는 두 사람",
        ratio: "3 / 2",
      },
    ],
    items: [
      {
        date: "2022. 08",
        title: "첫 만남",
        body: "신랑이 운영하던 사교모임에서 처음 만났어요.",
        highlight: "처음 만났어요",
        image: "",
      },
      {
        date: "2022. 10. 12",
        title: "연인이 되던 날",
        body: "친구에서 연인으로 함께 걷기 시작했어요.",
        highlight: "연인으로",
        image: "",
      },
      {
        date: "2026. 12. 20",
        title: "결혼",
        /**
         * {days} 는 연인이 된 날(togetherTime.startDate)부터 예식일까지의
         * 날수로 자동 치환됩니다. 날짜를 바꾸면 숫자도 알아서 바뀝니다.
         */
        body: "연인이 된 지 {days}일 만에 부부가 됩니다.",
        highlight: "{days}일",
        image: "",
      },
    ] satisfies TimelineItem[],
  },

  /* ── 서로에게 (짧은 편지) ────────────────────────────────
     신랑 편지가 오면 items 에 { from: "groom", label: "신랑이 신부에게", body: [...] }
     를 추가하세요. 순서는 배열 순서 그대로입니다. */
  letters: {
    enabled: true,
    heading: "서로에게",
    items: [
      {
        from: "groom",
        label: "신랑이 신부에게",
        body: [
          "함께한 지난 4년을 되돌아보면",
          "항상 오늘 이 순간이 가장 행복했었고",
          "매일이 새롭고 함께 맞이할 내일도 너무 기대돼.",
          "",
          "앞으로 50년, 100년이 지나도",
          "지금처럼 매일매일 웃을 수 있도록 해줄게.",
          "",
          "어떠한 상황에서도",
          "항상 날 믿어줘서 정말 고마워.",
          "그 믿음에 보답하는 최고의 남편이 될게.",
          "정말 많이 사랑해 ❤️",
        ],
      },
      {
        from: "bride",
        label: "신부가 신랑에게",
        body: [
          "내가 항상 오빠에게 하는 말,",
          "나에게로 와줘서 정말 고맙다는 말~ 알지?",
          "",
          "힘든 일이 있어도 서로에게 의지하면서",
          "잘 살아보자 ❤️",
        ],
      },
    ] satisfies Letter[],
  },

  /* ── 함께한 시간 (실시간 카운터) ──────────────────────── */
  togetherTime: {
    enabled: true,
    heading: "함께한 시간",
    /** 연인이 된 날 */
    startDate: "2022-10-12",
  },

  /* ── 그날의 사진 ──────────────────────────────────────────
     예식이 끝난 뒤 청첩장 맨 위에 놓이는 사진첩.
     사진은 구글 드라이브 폴더에서 가져온다:
       node scripts/build-album.mjs "드라이브 폴더 링크"
     드라이브에 사진을 더하거나 뺐으면 다시 실행하면 된다. (config/album.json 이 바뀐다)
     폴더 공유: "링크가 있는 모든 사용자 · 뷰어" 로 열어 두세요. */
  snapAlbum: {
    enabled: true,
    heading: "그날의 사진",
    body: ["함께해 주셔서 고맙습니다.", "예식 날의 순간들을 이곳에 모았어요."],
    /** "누르면 크게 볼 수 있어요" 바로 위 안내. 필요 없으면 [] */
    request: [
      "**신부 대기실**에서 찍은 사진의 원본을",
      "받기 희망하시는 분들은",
      "**지훈이한테 개인톡** 주세요.",
      "모두 보내드릴게요!",
    ],
    /** 구글 드라이브 폴더 공유 링크 — 넣으면 사진첩 끝에 "원본 모두 보기" 버튼이 생긴다 */
    url: "https://drive.google.com/drive/folders/17Z_eQTRsEfpsXfqERMM-fffOlOIRFykZ",
    buttonLabel: "구글 드라이브에서 원본 모두 보기",
    note: "원본 그대로 내려받으실 수 있어요",
    /** 사진이 아직 한 장도 없을 때 */
    pendingLabel: "사진을 정리하고 있어요. 조금만 기다려 주세요!",
  },

  /* ── 게스트스냅 ───────────────────────────────────────── */
  guestSnap: {
    enabled: true,
    heading: "저희의 사진작가가 되어주세요",
    subheading: "여러분의 시선으로 담은 순간을 이곳에 함께 모아요.",
    image: "/images/wedding/guestsnap.jpg",
    imageAlt: "잔디밭에서 카메라로 서로를 담는 신랑과 신부",
    notes: [
      "저희가 미처 보지 못한 순간까지",
      "여러분의 시선으로 남겨주세요.",
      "",
      "신랑·신부의 모습은 물론",
      "함께 웃고 있는 가족과 친구들",
      "예식장의 분위기까지 모두 좋아요.",
      "",
      "올려주신 사진은",
      "아래에 모여 누구나 함께 볼 수 있어요.",
    ],
    /** 커피 선물 안내 — 방식이 확정되면 draft 줄을 지우세요. 필요 없으면 enabled: false */
    reward: {
      enabled: false,
      text: "사진을 보내주신 분들께 작은 커피 선물을 준비했습니다. ☕",
      draft: "example" as DraftStatus | undefined,
    },
    buttonLabel: "사진 올리기",
    /** 처음에 보여줄 개수 — 나머지는 "더보기" */
    pageSize: 9,
    /** 사진만 올릴 수 있다 — 영상은 용량이 커서 받지 않는다 */
    /**
     * 사진 · 영상 전체 한도(MB). 무료 요금제 저장 공간(1GB)을 넘기지 않도록
     * 여기서 멈춘다. Supabase 쪽(02-passwords.sql)에도 같은 900MB 한도가 걸려 있다.
     */
    maxTotalMb: 900,
    /** Supabase 가 아직 연결되지 않았을 때 버튼 대신 보여줄 문구 */
    pendingLabel: "곧 열립니다",
  },

  /* ── 셔틀버스 ─────────────────────────────────────────────
     예식장에서 받은 운행 시간표(13시 예식) 기준.
     화면의 셔틀 탭은 아래 infoTabs 의 shuttle 항목이 보여줍니다. */
  shuttle: {
    /** 예식장으로 갈 때 타는 곳 */
    pickup: "이대역 3번 출구 앞",
    /** 집으로 돌아갈 때 타는 곳 */
    returnPickup: "동문회관 지하 1층 던킨도너츠 앞",
    /** 예식장(동문회관) 셔틀버스 운행 시간표 — 13시 예식 기준 */
    toVenue: ["12:20", "12:40"] as readonly string[],
    fromVenue: ["14:10", "14:30"] as readonly string[],
    note: "운행 시간은 교통 상황에 따라 조금 달라질 수 있습니다.",
  },

  /* ── 안내 (주차 · 식사 · 셔틀) ───────────────────────────
     항목이 하나면 탭 없이 제목으로만 표시되고,
     둘 이상이면 자동으로 탭 UI 가 됩니다. */
  infoTabs: {
    enabled: true,
    items: [
      {
        key: "parking",
        label: "주차",
        image: "",
        imageAlt: "예식장 주차장",
        /** **굵게** 표시한 곳은 화면에서 굵은 글씨로 보인다 (components/RichText.tsx) */
        body: [
          "연세동문회관으로 입·출차하시면",
          "**2시간 무료 주차**가 제공되고",
          "주차 공간은 **넉넉한 편**입니다.",
          "(**치과병원 주차장**도 이용 가능)",
          "",
          "주차 등록은 식장 바로 맞은편",
          "**피로연장 입구 옆 주차 등록기**에서",
          "**직접 등록**해 주셔야 합니다.",
          "{{figure}}",
          "",
          "무료 주차는 연세동문회관 입·출차 기준으로만",
          "적용되는 점 참고해 주세요.",
          "(**꼭 동문회관 출구로 출차**하셔야 합니다)",
          "",
          "주차장이 만차일 경우",
          "**연세대학교 치과병원 주차장**을",
          "이용하실 수 있습니다.",
          "",
          "주차 지원은 차량 **1대당**",
          "**1회 입·출차**에 한해 적용됩니다.",
        ],
        /** 주차 등록기 사진 — 누르면 크게. 순서는 등록기 위 안내판(주차 할인 적용 안내) 그대로 */
        figure: {
          src: "/images/info/parking-kiosk.jpg",
          alt: "피로연장 입구 옆에 있는 파란색 주차할인기 — 무료주차 2시간",
          title: "주차 등록기",
          caption: "피로연장 입구 옆",
          lines: [
            "① 차량번호 뒤 4자리 입력",
            "② 조회 → 할인 시간 선택",
            "③ '할인 적용 완료' 확인 후 출차",
          ],
        },
      },
      {
        key: "meal",
        label: "식사 (뷔페)",
        image: "",
        imageAlt: "피로연장",
        body: [
          "예식 후 식장 바로 맞은편,",
          "같은 층 **3층 피로연장**에서",
          "**뷔페**로 식사가 준비되어 있습니다.",
          "원하시는 음식을 편하게 담아 드세요.",
          "음료와 주류도 **무제한**이니",
          "편하게 가져다 드시면 됩니다.",
          "",
          "피로연장은 저희 예식 하객분들을 위한",
          "단독 연회 공간으로 운영됩니다.",
          "",
          "인원이 많을 경우 **2층**에서도",
          "식사하실 수 있도록 안내해 드립니다.",
          "",
          "**커피**는 계단으로 **2층**에 내려가시면",
          "양쪽에 준비되어 있어요.",
          "**테이크아웃**해서 가져가셔도 되고,",
          "맛도 괜찮아요 🙂",
        ],
      },
      {
        key: "shuttle",
        label: "셔틀",
        image: "",
        imageAlt: "셔틀버스",
        body: [
          "**이대역 3번 출구 앞**에서",
          "동문회관까지 셔틀버스가 운행됩니다.",
          "",
          "귀가 셔틀은 **동문회관 지하 1층**",
          "**던킨도너츠 앞**에서 탑승합니다.",
        ],
        /** 예식장 셔틀버스 운행 시간표 (13시 예식) — 위 shuttle 과 같은 값 */
        schedule: [
          { label: "이대역 3번 출구 앞 → 동문회관", times: ["12:20", "12:40"] },
          { label: "동문회관 지하 1층 → 이대역 (귀가)", times: ["14:10", "14:30"] },
        ],
        note: "운행 시간은 교통 상황에 따라 조금 달라질 수 있습니다.",
      },
    ] satisfies InfoTab[],
  },

  /* ── 오시는 길 ────────────────────────────────────────── */
  location: {
    heading: "오시는 길",
    /**
     * 화면 안에서 바로 움직이고 확대할 수 있는 지도(구글 지도).
     * 이 이름으로 검색한 위치에 핀이 꽂힙니다. 키 발급이 필요 없습니다.
     * "" 로 두면 아래 mapImage 그림 지도가 대신 나옵니다.
     */
    mapEmbedQuery: "연세대학교 동문회관",
    mapEmbedZoom: 16,
    /**
     * 그림 지도. scripts/build-map.mjs 로 만들어집니다.
     * 예식장에서 받은 약도로 바꾸고 싶으면 그 파일 경로를 넣으세요.
     */
    mapImage: "/images/wedding/map.jpg",
    /**
     * 오시는 길에는 큰 줄기만 적습니다.
     * 주차 · 식사 · 셔틀 상세 안내는 infoTabs 에서 보여줍니다.
     */
    transport: [
      {
        icon: "subway",
        label: "지하철",
        lines: ["2호선 신촌역 · 2호선 이대역에서 가까운 거리에 있습니다.", "이대역에서는 셔틀버스를 이용하실 수 있습니다."],
      },
      { icon: "bus", label: "버스", lines: ["**이대 후문** 버스 정류장이 가장 가깝습니다."] },
      {
        icon: "car",
        label: "자가용",
        lines: [
          "내비게이션에 **\"연세동문회관예식장\"**을 검색해 주세요.",
          "연세동문회관으로 입·출차하시면 **2시간 무료 주차**가 제공됩니다.",
        ],
      },
    ],
  },

  /* ── 축하 메시지 ────────────────────────────────────────
     하객이 신랑측 · 신부측, 이름, 축하 메시지를 남기고 누구나 함께 본다.
     Supabase 연결 방법은 README 6-1 참고. */
  cheers: {
    enabled: true,
    heading: "축하 메시지",
    body: [
      "두 사람에게 전하고 싶은",
      "축하의 마음을 남겨 주세요.",
    ],
    buttonLabel: "축하 메시지 남기기",
    /** 메시지 칸 아래에 놓이는 "눌러서 바로 쓰는" 문구 */
    presets: [
      "결혼 축하드립니다!",
      "두 분의 결혼을 진심으로 축하드립니다.",
      "행복하세요 💕",
      "결혼 축하해! 늘 지금처럼 행복하길 🎉",
      "앞으로 함께할 날들이 늘 따뜻하길 바랄게요.",
    ],
    /** 처음에 보여줄 개수 — 나머지는 "더보기" */
    pageSize: 5,
  },

  /* ── 마음 전하실 곳 ───────────────────────────────────── */
  accounts: {
    heading: "마음 전하실 곳",
    body: [
      "멀리서도 축하의 마음을",
      "전하고 싶으신 분들을 위해",
      "계좌번호를 안내드립니다.",
      "",
      "소중한 축하를 보내주셔서 감사드리며,",
      "따뜻한 마음에 깊이 감사드립니다.",
    ],
    groom: [
      { bank: "신한은행", holder: "김상호", number: "110-469-914282", relation: "신랑" },
      { bank: "우리은행", holder: "김영훈", number: "1002-337-726797", relation: "아버지" },
      { bank: "국민은행", holder: "원정연", number: "417202-01-290077", relation: "어머니" },
    ] satisfies Account[],
    bride: [
      { bank: "신한은행", holder: "창지윤", number: "110-371-714600", relation: "신부" },
      { bank: "신한은행", holder: "창지환", number: "110-311-576032", relation: "아버지" },
      { bank: "우리은행", holder: "유병연", number: "595-141935-02-001", relation: "어머니" },
    ] satisfies Account[],
  },

  /* ── 방명록 ───────────────────────────────────────────── */
  guestbook: {
    /**
     * ⚠️ 지금은 글이 작성자 본인의 브라우저에만 저장됩니다.
     *    하객에게 링크를 보내기 전에 Supabase 를 연결하거나 false 로 꺼주세요.
     */
    enabled: true,
    heading: "방명록",
    /** 목록에 한 번에 보여줄 개수 */
    pageSize: 3,
  },

  /* ── 혼주 연락처 ──────────────────────────────────────── */
  contacts: {
    groom: [
      { role: "신랑 아버지", name: "김영훈", phone: "010-5267-3640" },
      { role: "신랑 어머니", name: "원정연", phone: "010-9474-9520" },
    ] satisfies ContactPerson[],
    bride: [
      { role: "신부 아버지", name: "창지환", phone: "010-4749-7641" },
      { role: "신부 어머니", name: "유병연", phone: "010-8763-7641" },
    ] satisfies ContactPerson[],
  },

  /* ── 개발자 버전 (/dev) ────────────────────────────────────
     같은 내용을 까만 터미널 화면 + 개발자 말투로 다시 꾸민 버전.
     본 청첩장 첫 화면의 "</> 개발자 버전" 스위치나 /dev 주소로 들어온다.
     축하 메시지 · 사진 올리기 · 음악은 본 청첩장과 같은 데이터를 쓴다.
     아래 문구는 초안이니 두 분 말투로 편하게 고쳐 주세요. */
  devVersion: {
    enabled: true,
    /** 터미널 줄 앞에 붙는 이름 — user@host:path$ */
    user: "sangho",
    host: "jiyun",
    path: "~/wedding",
    switchLabel: "</> 개발자 버전",
    backLabel: "기본 청첩장으로",
    /** /dev 주소로 바로 들어온 분께 보여주는 부팅 화면 */
    boot: [
      "[  OK  ] Started love.service — 2022-10-12",
      "[  OK  ] Mounted /home/sangho and /home/jiyun",
      "[  OK  ] Reached target wedding.target",
      "[  OK  ] Loaded {days} days of memories",
    ],
    bootButton: "[ ENTER ] 청첩장 실행하기",
    /** 첫 화면 아래 한 줄 */
    tagline: "두 개의 branch 가 main 으로 merge 됩니다",
    /** $ cat README.md */
    readme: [
      "# 상호 ♥ 지윤",
      "",
      "서로 다른 환경에서 각자 개발되던 두 프로젝트가",
      "2022년 8월, 같은 모임에서 처음 연결되었습니다.",
      "",
      "2022년 10월 12일부터는",
      "하나의 branch 에서 함께 커밋하기 시작했고,",
      "",
      "서로의 버그까지 함께 debug 하며",
      "여기까지 왔습니다.",
      "",
      "이제 두 사람의 branch 를 main 에 merge 하려 합니다.",
      "소중한 분들의 approve 부탁드립니다. 🙏",
    ],
    /** $ weddingfetch 에 덧붙는 장난스러운 항목 */
    fetchExtra: [
      { key: "kernel", value: "love v2.0 (0 bugs)" },
      { key: "shell", value: "/bin/happily-ever-after" },
    ],
    /** $ git log --graph — 위가 최신 */
    commits: [
      { date: "2026-12-20", type: "release", message: "v1.0.0 결혼 💍", head: true },
      { date: "2022-10-12", type: "merge", message: "친구 → 연인, 같은 branch 에서 시작" },
      { date: "2022-08", type: "feat", message: "신랑이 운영하던 모임에서 첫 만남" },
    ],
    /**
     * $ gh pr view — AI 들이 두 사람의 결혼 PR 을 리뷰하고 approve 한다.
     * {days} 는 함께한 날수로 바뀐다. logo 는 이름 앞 로고(public/images/ai, 출처는 그 안 LICENSE.txt),
     * color 는 로고를 못 불러왔을 때 대신 보이는 점 색.
     * Claude 리뷰는 이 청첩장을 함께 만든 Claude 가 직접 쓴 것이고,
     * 나머지는 각 AI 말투를 흉내 낸 재미용이다. (화면에도 그렇게 적어 둔다)
     */
    pr: {
      number: 1220,
      title: "feat: 상호 ♥ 지윤 → main",
      note: "// Claude 의 리뷰만 진짜예요. 나머지는 재미로 꾸몄어요 :)",
      button: "approve --again",
    },
    aiReviews: [
      {
        name: "Claude",
        logo: "/images/ai/claude.svg",
        color: "#d97757",
        message:
          "두 분이 함께 쌓아 온 {days}일의 커밋을 읽어 봤어요. 충돌이 날 때마다 서로를 먼저 이해하는 쪽으로 merge 해 온 흔적이 보여요. 진심으로 축하드립니다.",
      },
      {
        name: "ChatGPT",
        logo: "/images/ai/chatgpt.svg",
        color: "#10a37f",
        message: "검토 결과 높은 호환성과 안정성이 확인되었습니다. 평생 지원(LTS) 버전으로 배포를 권장합니다. 결혼 축하해요! 🎉",
      },
      {
        name: "Gemini",
        logo: "/images/ai/gemini.svg",
        color: "#4f8df9",
        message: "사진 · 영상 · 웃음소리까지 멀티모달로 분석해 봤어요. 모든 입력에서 행복이 감지됩니다. ✨",
      },
      {
        name: "Copilot",
        logo: "/images/ai/copilot.svg",
        color: "#a371f7",
        message: "다음 줄을 자동 완성했어요 → forever(together) · 수락하려면 Tab",
      },
      {
        name: "Perplexity",
        logo: "/images/ai/perplexity.svg",
        color: "#20b8cd",
        message: "출처를 모두 확인했습니다 [1][2][3]. 두 분이 잘 어울린다는 근거가 압도적으로 많아요.",
      },
      {
        name: "Llama",
        logo: "/images/ai/llama.svg",
        color: "#0668e1",
        message: "오픈소스처럼, 두 분의 사랑도 모두에게 따뜻하게 공유되길 바라요. 🦙",
      },
      {
        name: "Grok",
        logo: "/images/ai/grok.svg",
        color: "#ffffff",
        message: "솔직하게 말할게요. 이건 버그가 아니라 기능입니다. 둘이 같이 있을 때 제일 잘 돌아가요. 결혼 축하해요 🚀",
      },
    ],
    /** 맨 끝 $ tail -f 로그 — 시각은 예식 시작 시각만 쓴다 */
    log: [
      "INFO  ceremony started",
      "INFO  guests connected ........... OK",
      "INFO  merge groom/sangho → main .. OK",
      "INFO  merge bride/jiyun  → main .. OK",
      "HTTP/1.1 200 OK",
      "exit 0 — 0 bugs, 100% love",
    ],
  },

  /* ── 바로가기 창 ─────────────────────────────────────────
     이 날짜(한국 시간)부터 "청첩장 열기" 를 누르면 바로가기 창이 뜬다.
     네이버 지도 · 주차와 식사 · 마음 전하실 곳 · 축하 메시지 · 사진 올리기
     예식이 끝나 꺼 두었다 — 이제 첫 화면에서 바로 사진첩으로 들어간다. */
  shortcuts: {
    enabled: false,
    from: "2026-12-18",
  },

  /* ── 입장 화면 ────────────────────────────────────────────
     브라우저는 하객이 화면을 한 번 건드리기 전에는 소리를 내지 못하게 막습니다.
     그래서 청첩장을 여는 그 탭을 제스처로 삼아, 열리는 순간 음악이 함께 시작되게 합니다.
     이 화면이 필요 없으면 enabled 를 false 로 바꾸세요.
     (그 경우 음악은 하객이 화면을 처음 건드릴 때 켜집니다) */
  entry: {
    enabled: true,
    /** 입장 화면은 글자가 아래쪽에만 있어 두 사람을 조금 위에 둔다. */
    imagePosition: "50% 40%",
    buttonLabel: "사진 보러 가기",
    /** 예식이 끝난 뒤의 인사. 넣으면 시간 · 장소 대신 보인다. */
    thanks: "함께해 주셔서 고맙습니다",
    /** 버튼 아래 작은 안내. 비우면 표시되지 않습니다. */
    note: "",
  },

  /* ── 음악 ─────────────────────────────────────────────── */
  music: {
    enabled: true,
    src: "/audio/wedding-theme.mp3",
    /** 신랑이 직접 작곡한 곡 */
    title: "Romantic Wedding Invitation",
    /**
     * 브라우저 정책상 소리 있는 자동재생은 불가능합니다.
     * 대신 들어오자마자 음소거로 재생을 시작해 두고,
     * 하객이 화면을 처음 건드리는 순간 소리를 켭니다.
     */
    playOnFirstInteraction: true,
    /** 소리가 아직 꺼져 있을 때 음악 버튼 옆에 잠깐 보여줄 안내. 비우면 표시되지 않습니다. */
    hint: "음악 켜기",
  },

  /* ── 마무리 ───────────────────────────────────────────── */
  ending: {
    /** 마지막에 크게 보여줄 사진 (비우면 문구만 표시) */
    images: [
      { src: "/images/wedding/ending-1.jpg", alt: "면사포를 날리며 웃는 신랑과 신부" },
      { src: "/images/wedding/ending-2.jpg", alt: "노을빛 들판을 함께 걷는 신랑과 신부" },
    ] satisfies GalleryImage[],
    signature: "Thank you",
    message: "우리의 시작을\n함께해 주세요.",
    /**
     * 하객분들께 드리는 마지막 인사.
     * 확정되면 farewellDraft 줄만 지우세요. 비우면 표시되지 않습니다.
     */
    farewellDraft: undefined as DraftStatus | undefined,
    farewell: [
      "소중한 주말에 저희의 결혼식을",
      "축하해 주러 오셔서 정말 감사합니다.",
      "",
      "축하해 주신 만큼",
      "행복하게 잘 살겠습니다!",
    ],
    farewellSign: "상호 · 지윤 드림",
    /**
     * 푸터에 들어가는 짧은 인사.
     * creditLead 는 강조(베이지)로, creditBody 는 작은 회색으로 표시됩니다.
     * 필요 없으면 빈 문자열 / 빈 배열로 두세요.
     */
    creditLead: "화면 구성부터 배경음악까지, 신랑이 직접 만들었습니다.",
    credit: ["신부와 하객분들을 생각하며 한 장 한 장 담았습니다.", "함께해 주셔서 감사합니다."],
  },

  /* ── 공유 / SEO ───────────────────────────────────────── */
  share: {
    /** 최종 도메인 */
    url: "https://www.sh-jy-wedding.app",
    title: "김상호 ♥ 창지윤 결혼합니다",
    description:
      "2026년 12월 20일 일요일 오후 1시, 연세대학교 신촌캠퍼스 동문회관에서 저희 두 사람의 새로운 시작에 초대합니다.",
    ogImage: "/images/wedding/og.jpg",
    kakaoJavascriptKey: "",
  },
} as const;

export type WeddingConfig = typeof wedding;
