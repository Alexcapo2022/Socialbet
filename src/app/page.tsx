import { Hero } from "@/components/sections/Hero";
import { PredictionPreview } from "@/components/sections/PredictionPreview";
import { Features } from "@/components/sections/Features";
import { ChatPreview } from "@/components/sections/ChatPreview";
import { SocialProof } from "@/components/sections/SocialProof";
import { Pricing } from "@/components/sections/Pricing";

export default function Home() {
  return (
    <>
      <Hero />
      <SocialProof />
      <PredictionPreview />
      <ChatPreview />
      <Features />
      <Pricing />
    </>
  );
}
