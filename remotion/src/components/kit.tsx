import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FontLoader } from "../fonts";
import { LEAD_IN, tokens } from "../tokens";

export type Cue = { start: number; end: number; text: string };

export const rise = (frame: number, fps: number, delay = 0) =>
  spring({ frame: frame - delay, fps, config: { damping: 18, stiffness: 120, mass: 0.7 } });

export const Stage: React.FC<{
  dark?: boolean;
  audio: string;
  sfx: string;
  cues: Cue[];
  badge?: string;
  brand?: "smesh" | "achar" | "marketio" | "offer";
  children: React.ReactNode;
}> = ({ dark = false, audio, sfx, cues, badge = "Concept sample", brand = "smesh", children }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const vertical = height > width;
  const t = frame / fps;
  const voiceStart = Math.round(LEAD_IN * fps);
  return (
    <AbsoluteFill
      style={{
        background: dark ? tokens.navy : tokens.cream,
        color: dark ? tokens.cream : tokens.navy,
        fontFamily: tokens.sans,
        overflow: "hidden",
      }}
    >
      <FontLoader />
      <Audio src={staticFile(sfx)} volume={0.22} />
      <Sequence from={voiceStart}>
        <Audio src={staticFile(audio)} />
      </Sequence>
      <div
        style={{
          position: "absolute",
          inset: vertical ? 48 : 42,
          border: `1px solid ${dark ? "rgba(243,231,220,0.12)" : "rgba(11,18,32,0.08)"}`,
          borderRadius: 28,
          pointerEvents: "none",
        }}
      />
      <TopBar brand={brand} badge={badge} dark={dark} vertical={vertical} />
      {children}
      <Captions cues={cues} dark={dark} vertical={vertical} time={t - LEAD_IN} />
    </AbsoluteFill>
  );
};

const TopBar: React.FC<{ brand: string; badge: string; dark: boolean; vertical: boolean }> = ({
  brand,
  badge,
  dark,
  vertical,
}) => {
  const label =
    brand === "achar" ? "ShikarpuriAchar.pk" : brand === "marketio" ? "marketio.net" : brand === "offer" ? "Concept offer" : "Smesh.dev";
  return (
    <div
      style={{
        position: "absolute",
        top: vertical ? 72 : 62,
        left: vertical ? 78 : 72,
        right: vertical ? 78 : 72,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        zIndex: 5,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {brand === "smesh" || brand === "offer" ? (
          <Img src={staticFile("images/smesh-logo.svg")} style={{ width: 36, height: 36 }} />
        ) : (
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: 99,
              background: tokens.crimson,
              display: "inline-block",
            }}
          />
        )}
        <span style={{ fontWeight: 800, fontSize: vertical ? 26 : 24, letterSpacing: -0.4 }}>{label}</span>
      </div>
      <span
        style={{
          fontFamily: tokens.mono,
          fontSize: vertical ? 18 : 16,
          letterSpacing: 1.4,
          textTransform: "uppercase",
          color: dark ? tokens.slateSoft : tokens.ink,
          border: `1px solid ${dark ? tokens.navyLine : "rgba(11,18,32,0.16)"}`,
          borderRadius: 999,
          padding: "8px 14px",
        }}
      >
        {badge}
      </span>
    </div>
  );
};

export const Captions: React.FC<{ cues: Cue[]; dark: boolean; vertical: boolean; time: number }> = ({
  cues,
  dark,
  vertical,
  time,
}) => {
  const cue = cues.find((c) => time >= c.start - 0.05 && time <= c.end + 0.12);
  if (!cue) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: vertical ? 90 : 160,
        right: vertical ? 90 : 160,
        bottom: vertical ? 92 : 68,
        display: "flex",
        justifyContent: "center",
        zIndex: 6,
      }}
    >
      <div
        style={{
          background: dark ? "rgba(243,231,220,0.94)" : "rgba(11,18,32,0.92)",
          color: dark ? tokens.navy : tokens.cream,
          borderRadius: 16,
          padding: vertical ? "16px 22px" : "12px 20px",
          fontSize: vertical ? 30 : 26,
          lineHeight: 1.25,
          fontWeight: 650,
          textAlign: "center",
          maxWidth: vertical ? 860 : 1200,
        }}
      >
        {cue.text}
      </div>
    </div>
  );
};

export const Kicker: React.FC<{ children: React.ReactNode; dark?: boolean }> = ({ children, dark }) => (
  <div
    style={{
      fontFamily: tokens.mono,
      fontSize: 22,
      letterSpacing: 3,
      textTransform: "uppercase",
      fontWeight: 700,
      color: dark ? tokens.slateSoft : tokens.crimson,
      marginBottom: 18,
    }}
  >
    {children}
  </div>
);

export const Headline: React.FC<{
  children: React.ReactNode;
  size?: number;
  delay?: number;
  color?: string;
}> = ({ children, size = 92, delay = 0, color }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = rise(frame, fps, delay);
  return (
    <div
      style={{
        fontSize: size,
        lineHeight: 1.02,
        fontWeight: 800,
        letterSpacing: -2.2,
        color,
        opacity: p,
        transform: `translateY(${(1 - p) * 28}px)`,
      }}
    >
      {children}
    </div>
  );
};

export const Em: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <em style={{ fontFamily: tokens.serif, fontStyle: "italic", fontWeight: 700, color: tokens.crimson }}>{children}</em>
);

export const Card: React.FC<{
  children: React.ReactNode;
  dark?: boolean;
  style?: React.CSSProperties;
  delay?: number;
}> = ({ children, dark, style, delay = 4 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = rise(frame, fps, delay);
  return (
    <div
      style={{
        background: dark ? tokens.navyRaised : tokens.paper,
        color: dark ? tokens.cream : tokens.navy,
        border: `1px solid ${dark ? tokens.navyLine : "rgba(11,18,32,0.10)"}`,
        borderRadius: 22,
        padding: 28,
        boxShadow: "0 24px 60px rgba(11,18,32,0.16)",
        opacity: p,
        transform: `translateY(${(1 - p) * 24}px) rotate(${(1 - p) * -1.5}deg)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const useBeat = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  return { frame, fps, width, height, vertical: height > width, t: frame / fps };
};

export const fadeWindow = (t: number, start: number, end: number) => {
  const fade = 0.28;
  const inn = interpolate(t, [start, start + fade], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const out = interpolate(t, [end - fade, end], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return Math.min(inn, out);
};
