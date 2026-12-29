import { Accounts } from "@/components/Accounts";
import { Cheers } from "@/components/Cheers";
import { Couple } from "@/components/Couple";
import { DdayBanner } from "@/components/DdayBanner";
import { Ending } from "@/components/Ending";
import { Gallery } from "@/components/Gallery";
import { Guestbook } from "@/components/Guestbook";
import { GuestSnap } from "@/components/GuestSnap";
import { Hero } from "@/components/Hero";
import { InfoTabs } from "@/components/InfoTabs";
import { Letters } from "@/components/Letters";
import { Interview } from "@/components/Interview";
import { Invitation } from "@/components/Invitation";
import { Location } from "@/components/Location";
import { QuoteBlock } from "@/components/QuoteBlock";
import { ScrollReset } from "@/components/ScrollReset";
import { SnapAlbum } from "@/components/SnapAlbum";
import { Timeline } from "@/components/Timeline";
import { TogetherTime } from "@/components/TogetherTime";
import { WeddingInfo } from "@/components/WeddingInfo";

export default function Page() {
  return (
    <main>
      <ScrollReset />
      <Hero />
      <Invitation />
      <QuoteBlock />
      <Couple />
      <Interview />
      <WeddingInfo />
      <DdayBanner />
      <Gallery />
      <Timeline />
      <Letters />
      <SnapAlbum />
      <GuestSnap />
      <InfoTabs />
      <Location />
      <Cheers />
      <Accounts />
      <Guestbook />
      <TogetherTime />
      <Ending />
    </main>
  );
}
