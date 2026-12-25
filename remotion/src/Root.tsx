import React from "react";
import { Composition } from "remotion";
import { AcharAd, LeadWalkthrough, MarketioAd, OfferAd, TechExplainer } from "./compositions/videos";
import { FPS, LEAD_IN } from "./tokens";

const tail = 1.3;
const frames = (voiceSeconds: number) => Math.round((voiceSeconds + LEAD_IN + tail) * FPS);

const videos = [
  { id: "marketio-ad", component: MarketioAd, voice: 24.48 },
  { id: "shikarpuri-achar-ad", component: AcharAd, voice: 25.392 },
  { id: "seasonal-offer-ad", component: OfferAd, voice: 20.28 },
  { id: "tech-website-explainer", component: TechExplainer, voice: 21.36 },
  { id: "auto-lead-walkthrough", component: LeadWalkthrough, voice: 19.992 },
] as const;

export const RemotionRoot: React.FC = () => (
  <>
    {videos.map((video) => (
      <React.Fragment key={video.id}>
        <Composition
          id={`${video.id}-vertical`}
          component={video.component}
          durationInFrames={frames(video.voice)}
          fps={FPS}
          width={1080}
          height={1920}
        />
        <Composition
          id={`${video.id}-landscape`}
          component={video.component}
          durationInFrames={frames(video.voice)}
          fps={FPS}
          width={1920}
          height={1080}
        />
      </React.Fragment>
    ))}
  </>
);
