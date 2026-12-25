import React from "react";
import { Composition } from "remotion";
import { AcharAd, LeadWalkthrough, MarketioAd, OfferAd, TechExplainer } from "./compositions/videos";
import timelines from "./data/timelines.json";
import { FPS } from "./tokens";

const videos = [
  { id: "marketio-ad", component: MarketioAd, frames: timelines["marketio-ad"].totalFrames },
  { id: "shikarpuri-achar-ad", component: AcharAd, frames: timelines["shikarpuri-achar-ad"].totalFrames },
  { id: "seasonal-offer-ad", component: OfferAd, frames: timelines["seasonal-offer-ad"].totalFrames },
  { id: "tech-website-explainer", component: TechExplainer, frames: timelines["tech-website-explainer"].totalFrames },
  { id: "auto-lead-walkthrough", component: LeadWalkthrough, frames: timelines["auto-lead-walkthrough"].totalFrames },
] as const;

export const RemotionRoot: React.FC = () => (
  <>
    {videos.map((video) => (
      <React.Fragment key={video.id}>
        <Composition
          id={`${video.id}-vertical`}
          component={video.component}
          durationInFrames={video.frames}
          fps={FPS}
          width={1080}
          height={1920}
        />
        <Composition
          id={`${video.id}-landscape`}
          component={video.component}
          durationInFrames={video.frames}
          fps={FPS}
          width={1920}
          height={1080}
        />
      </React.Fragment>
    ))}
  </>
);
