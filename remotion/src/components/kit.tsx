import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FontLoader } from "../fonts";
import { LEAD_IN, SPRING_MASCOT, SPRING_POP, SPRING_WHIP, tokens } from "../tokens";

export type CaptionWord = { text: string; start: number; end: number };
export type CaptionChunk = { start: number; end: number; text: string; words: CaptionWord[] };

export const useBeat = () => {
  const frame = useCurrentFrame();
  const { fps, width, height, durationInFrames } = useVideoConfig();
  return {
    frame,
    fps,
    width,
    height,
    durationInFrames,
    vertical: height > width,
    t: frame / fps,
  };
};

// Tactile cotton paper grain (SVG fractal noise encoded inline so it renders identically headless)
const GRAIN_LIGHT =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.055'/%3E%3C/svg%3E\")";

const GRAIN_DARK =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.048'/%3E%3C/svg%3E\")";

export const PaperBackdrop: React.FC<{ dark?: boolean; glow?: "tr" | "bl" | "center" }> = ({
  dark = false,
  glow = "tr",
}) => {
  const { t } = useBeat();
  const drift = Math.sin(t * 0.55) * 2.5;
  const glowPos =
    glow === "tr"
      ? `${86 + drift}% ${12 - drift * 0.5}%`
      : glow === "bl"
        ? `${14 - drift}% ${88 + drift * 0.5}%`
        : `50% ${46 + drift}%`;

  return (
    <AbsoluteFill
      style={{
        background: dark ? tokens.navy : tokens.cream,
        overflow: "hidden",
      }}
    >
      {/* Subtle architectural gradient wash */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: dark
            ? `radial-gradient(62% 58% at ${glowPos}, rgba(217,30,42,0.16) 0%, rgba(11,18,32,0) 68%), linear-gradient(155deg, #0D1627 0%, #0B1220 55%, #070C16 100%)`
            : `radial-gradient(58% 54% at ${glowPos}, rgba(217,30,42,0.11) 0%, rgba(243,231,220,0) 65%), radial-gradient(70% 60% at 8% 92%, rgba(11,18,32,0.045) 0%, rgba(243,231,220,0) 60%), linear-gradient(160deg, #F7EDE4 0%, #F3E7DC 52%, #ECE0D3 100%)`,
        }}
      />
      {/* Tactile dot-grid architectural texture (whisper-quiet) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: dark ? 0.14 : 0.22,
          backgroundImage: dark
            ? "radial-gradient(rgba(243,231,220,0.22) 1px, transparent 1px)"
            : "radial-gradient(rgba(11,18,32,0.16) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage: "radial-gradient(ellipse 85% 80% at 50% 50%, black 30%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 85% 80% at 50% 50%, black 30%, transparent 100%)",
        }}
      />
      {/* Paper grain overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: dark ? GRAIN_DARK : GRAIN_LIGHT,
          backgroundSize: "240px 240px",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

export const Stage: React.FC<{
  audioMaster: string;
  captions: CaptionChunk[];
  badge?: string;
  brand?: "smesh" | "achar" | "marketio" | "offer";
  isDarkAt?: (t: number) => boolean;
  children: React.ReactNode;
}> = ({ audioMaster, captions, badge = "Concept sample", brand = "smesh", isDarkAt, children }) => {
  const { t, vertical, durationInFrames, frame } = useBeat();
  const dark = isDarkAt ? isDarkAt(t) : false;
  const progress = Math.min(1, frame / Math.max(1, durationInFrames - 1));

  return (
    <AbsoluteFill
      style={{
        background: tokens.cream,
        fontFamily: tokens.sans,
        overflow: "hidden",
      }}
    >
      <FontLoader />
      {/* Single pre-mixed broadcast master WAV (-14 LUFS, VO + exact beat-synced SFX + ducked bed) */}
      <Audio src={staticFile(audioMaster)} />
      {children}
      {/* Whisper-quiet top bar */}
      <TopBar brand={brand} badge={badge} dark={dark} vertical={vertical} />
      {/* Word-synced kinetic captions */}
      <KineticCaptions chunks={captions} dark={dark} vertical={vertical} time={t - LEAD_IN} />
      {/* Minimal editorial progress hairline */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 5,
          background: dark ? "rgba(243,231,220,0.08)" : "rgba(11,18,32,0.08)",
          zIndex: 600,
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progress * 100}%`,
            background: tokens.crimson,
          }}
        />
      </div>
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
    brand === "achar"
      ? "ShikarpuriAchar.pk"
      : brand === "marketio"
        ? "marketio.net"
        : brand === "offer"
          ? "Smesh.dev · Offer"
          : "Smesh.dev";

  return (
    <div
      style={{
        position: "absolute",
        top: vertical ? 64 : 44,
        left: vertical ? 64 : 76,
        right: vertical ? 64 : 76,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        zIndex: 500,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 13 }}>
        {brand === "smesh" || brand === "offer" ? (
          <Img
            src={staticFile(dark ? "images/smesh-logo-dark.png" : "images/smesh-logo-light.png")}
            style={{ width: vertical ? 44 : 40, height: vertical ? 44 : 40, objectFit: "contain" }}
          />
        ) : (
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 4,
              background: tokens.crimson,
              transform: "rotate(45deg)",
            }}
          />
        )}
        <span
          style={{
            fontWeight: 800,
            fontSize: vertical ? 28 : 24,
            letterSpacing: "-0.02em",
            color: dark ? tokens.creamInk : tokens.navy,
          }}
        >
          {label}
        </span>
      </div>
      <div
        style={{
          fontFamily: tokens.mono,
          fontSize: vertical ? 18 : 15,
          fontWeight: 700,
          letterSpacing: "0.09em",
          textTransform: "uppercase",
          color: dark ? tokens.creamInk : tokens.navy,
          background: dark ? "rgba(243,231,220,0.09)" : "rgba(11,18,32,0.06)",
          border: `1px solid ${dark ? "rgba(243,231,220,0.2)" : "rgba(11,18,32,0.16)"}`,
          borderRadius: 999,
          padding: vertical ? "8px 16px" : "7px 14px",
        }}
      >
        {badge}
      </div>
    </div>
  );
};

// Word-synced kinetic captions driven by real edge-tts WordBoundary timestamps
export const KineticCaptions: React.FC<{
  chunks: CaptionChunk[];
  dark: boolean;
  vertical: boolean;
  time: number;
}> = ({ chunks, dark, vertical, time }) => {
  const chunk = chunks.find((c) => time >= c.start - 0.06 && time <= c.end + 0.16);
  if (!chunk) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: vertical ? 56 : 140,
        right: vertical ? 56 : 140,
        bottom: vertical ? 96 : 48,
        display: "flex",
        justifyContent: "center",
        zIndex: 500,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: vertical ? "4px 10px" : "4px 9px",
          background: dark ? "rgba(243, 231, 220, 0.96)" : "rgba(11, 18, 32, 0.94)",
          border: dark ? "1px solid rgba(11,18,32,0.12)" : "1px solid rgba(243,231,220,0.16)",
          borderRadius: 18,
          padding: vertical ? "15px 24px" : "12px 24px",
          boxShadow: "0 18px 44px rgba(11,18,32,0.22)",
          maxWidth: vertical ? 940 : 1240,
        }}
      >
        {chunk.words.map((w, i) => {
          const isActive = time >= w.start - 0.03 && time <= w.end + 0.09;
          const isSpoken = time > w.end + 0.09;
          const color = isActive
            ? tokens.crimson
            : dark
              ? isSpoken
                ? tokens.navy
                : "rgba(11,18,32,0.48)"
              : isSpoken
                ? tokens.creamInk
                : "rgba(243,231,220,0.52)";

          return (
            <span
              key={`${i}-${w.text}`}
              style={{
                fontSize: vertical ? 31 : 25,
                lineHeight: 1.2,
                fontWeight: isActive ? 800 : 700,
                letterSpacing: "-0.015em",
                color,
                transform: isActive ? "scale(1.06)" : "scale(1)",
                display: "inline-block",
              }}
            >
              {w.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};

// Seamless physical transition scene: Whip-Slide / Scale-Push (ZERO hard cuts or lazy fades!)
export type TransitionKind = "whipLeft" | "whipUp" | "scalePush" | "flipDark";

export const TransitionScene: React.FC<{
  start: number;
  end: number;
  dark?: boolean;
  glow?: "tr" | "bl" | "center";
  enter?: TransitionKind;
  isFirst?: boolean;
  isLast?: boolean;
  children: React.ReactNode;
}> = ({
  start,
  end,
  dark = false,
  glow = "tr",
  enter = "whipLeft",
  isFirst = false,
  isLast = false,
  children,
}) => {
  const { frame, fps, width, height } = useBeat();
  const startF = Math.round(start * fps);
  const endF = Math.round(end * fps);
  const exitLead = 9; // outgoing accelerates out smoothly over 9f overlapping incoming!

  if (frame < startF - 1 || (!isLast && frame > endF + exitLead + 1)) {
    return null;
  }

  // Enter physics (Frame 0 starts ALREADY settled so zero blank opening frame!)
  const enterProg = isFirst
    ? 1
    : spring({ frame: frame - startF, fps, config: SPRING_WHIP });

  // Exit physics (last 9f accelerate smoothly out with easeInCubic)
  const exitRaw = isLast
    ? 0
    : interpolate(frame, [endF - 2, endF + exitLead - 2], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.in(Easing.cubic),
      });

  let tx = 0;
  let ty = 0;
  let sc = 1;
  let op = 1;

  if (!isFirst) {
    if (enter === "whipLeft") {
      tx += (1 - enterProg) * width * 0.28;
      sc *= 0.96 + enterProg * 0.04;
      op = Math.min(op, interpolate(enterProg, [0, 0.25], [0.15, 1], { extrapolateRight: "clamp" }));
    } else if (enter === "whipUp") {
      ty += (1 - enterProg) * height * 0.16;
      sc *= 0.95 + enterProg * 0.05;
      op = Math.min(op, interpolate(enterProg, [0, 0.25], [0.15, 1], { extrapolateRight: "clamp" }));
    } else if (enter === "scalePush") {
      sc *= 1.12 - enterProg * 0.12;
      op = Math.min(op, interpolate(enterProg, [0, 0.3], [0, 1], { extrapolateRight: "clamp" }));
    } else if (enter === "flipDark") {
      tx += (1 - enterProg) * width * 0.36;
      sc *= 0.97 + enterProg * 0.03;
      op = Math.min(op, interpolate(enterProg, [0, 0.2], [0.4, 1], { extrapolateRight: "clamp" }));
    }
  }

  if (!isLast && exitRaw > 0) {
    tx -= exitRaw * width * 0.22;
    sc *= 1 - exitRaw * 0.04;
    op = Math.min(op, 1 - exitRaw * 0.92);
  }

  // Subtle crimson kinetic wipe bar at start of flipDark transitions
  const showWipe = !isFirst && enter === "flipDark" && frame >= startF && frame <= startF + 14;
  const wipeX = showWipe
    ? interpolate(frame, [startF, startF + 14], [width, -width * 0.15], {
        easing: Easing.out(Easing.cubic),
      })
    : 0;

  return (
    <AbsoluteFill
      style={{
        transform: `translate3d(${tx}px, ${ty}px, 0) scale(${sc})`,
        opacity: op,
        transformOrigin: "center center",
        zIndex: Math.round(start * 10),
        willChange: "transform, opacity",
      }}
    >
      <PaperBackdrop dark={dark} glow={glow} />
      {children}
      {showWipe && (
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: wipeX,
            width: 14,
            background: tokens.crimson,
            boxShadow: "0 0 60px rgba(217,30,42,0.7)",
            zIndex: 30,
          }}
        />
      )}
    </AbsoluteFill>
  );
};

// Spring reveal helper synced directly to an exact composition time (seconds)
export const usePop = (atSeconds: number, kind: "pop" | "whip" | "mascot" = "pop") => {
  const { frame, fps } = useBeat();
  const cfg = kind === "mascot" ? SPRING_MASCOT : kind === "whip" ? SPRING_WHIP : SPRING_POP;
  return spring({ frame: frame - Math.round(atSeconds * fps), fps, config: cfg });
};

// Crisp padded content area preserving 30-40% breathing room
export const SafeFrame: React.FC<{ children: React.ReactNode; center?: boolean }> = ({
  children,
  center = true,
}) => {
  const { vertical } = useBeat();
  return (
    <div
      style={{
        position: "absolute",
        left: vertical ? 68 : 96,
        right: vertical ? 68 : 96,
        top: vertical ? 156 : 124,
        bottom: vertical ? 210 : 138,
        display: "flex",
        flexDirection: "column",
        justifyContent: center ? "center" : "flex-start",
        zIndex: 10,
      }}
    >
      {children}
    </div>
  );
};

export const Kicker: React.FC<{ children: React.ReactNode; dark?: boolean; at?: number }> = ({
  children,
  dark = false,
  at,
}) => {
  const { frame, fps } = useBeat();
  const p = at === undefined ? 1 : spring({ frame: frame - Math.round(at * fps), fps, config: SPRING_POP });
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        fontFamily: tokens.mono,
        fontSize: 20,
        fontWeight: 700,
        letterSpacing: "0.14em",
        textTransform: "uppercase",
        color: dark ? tokens.creamInk : tokens.navy,
        marginBottom: 22,
        opacity: Math.min(1, p * 1.4),
        transform: `translateY(${(1 - p) * 14}px)`,
      }}
    >
      <span
        style={{
          width: 10,
          height: 10,
          borderRadius: 99,
          background: tokens.crimson,
          display: "inline-block",
        }}
      />
      {children}
    </div>
  );
};

export const HeroLine: React.FC<{
  children: React.ReactNode;
  size?: number;
  dark?: boolean;
  at?: number;
  align?: "left" | "center";
  style?: React.CSSProperties;
}> = ({ children, size = 96, dark = false, at, align = "left", style }) => {
  const { frame, fps } = useBeat();
  const p = at === undefined ? 1 : spring({ frame: frame - Math.round(at * fps), fps, config: SPRING_WHIP });
  return (
    <div
      style={{
        fontFamily: tokens.sans,
        fontWeight: 800,
        fontSize: size,
        lineHeight: 1.01,
        letterSpacing: "-0.035em",
        color: dark ? tokens.creamInk : tokens.navy,
        textAlign: align,
        opacity: at === undefined ? 1 : Math.min(1, p * 1.5),
        transform: at === undefined ? "none" : `translateY(${(1 - p) * 32}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

// Playfair Display italic 700 ONLY on the surgical crimson hero emphasis word
export const Em: React.FC<{ children: React.ReactNode; color?: string }> = ({
  children,
  color = tokens.crimson,
}) => (
  <em
    style={{
      fontFamily: tokens.serif,
      fontStyle: "italic",
      fontWeight: 700,
      color,
      letterSpacing: "-0.015em",
      paddingRight: 4,
    }}
  >
    {children}
  </em>
);

// Glossy dark navy macOS UI / terminal window with specular border & depth shadow
export const MacWindow: React.FC<{
  title: string;
  badge?: string;
  at?: number;
  tilt?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ title, badge, at, tilt = 0, style, children }) => {
  const { frame, fps } = useBeat();
  const p = at === undefined ? 1 : spring({ frame: frame - Math.round(at * fps), fps, config: SPRING_WHIP });

  return (
    <div
      style={{
        position: "relative",
        background: "linear-gradient(180deg, #162238 0%, #0B1220 42%, #080E1A 100%)",
        color: tokens.creamInk,
        borderRadius: 24,
        border: "1px solid rgba(243,231,220,0.16)",
        boxShadow:
          "0 36px 90px rgba(11,18,32,0.34), 0 8px 24px rgba(11,18,32,0.22), inset 0 1px 0 rgba(243,231,220,0.22)",
        overflow: "visible",
        transform: `translateY(${(1 - p) * 42}px) scale(${0.94 + p * 0.06}) rotate(${tilt + (1 - p) * -1.4}deg)`,
        opacity: at === undefined ? 1 : Math.min(1, p * 1.4),
        ...style,
      }}
    >
      {/* Window chrome header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "16px 22px",
          borderBottom: "1px solid rgba(243,231,220,0.10)",
          background: "rgba(255,255,255,0.03)",
          borderTopLeftRadius: 23,
          borderTopRightRadius: 23,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <span style={{ width: 12, height: 12, borderRadius: 99, background: tokens.crimson }} />
          <span style={{ width: 12, height: 12, borderRadius: 99, background: "rgba(243,231,220,0.32)" }} />
          <span style={{ width: 12, height: 12, borderRadius: 99, background: "rgba(243,231,220,0.18)" }} />
          <span
            style={{
              marginLeft: 12,
              fontFamily: tokens.mono,
              fontSize: 16,
              fontWeight: 600,
              color: tokens.creamMuted,
            }}
          >
            {title}
          </span>
        </div>
        {badge && (
          <span
            style={{
              fontFamily: tokens.mono,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: tokens.creamInk,
              background: "rgba(217,30,42,0.22)",
              border: "1px solid rgba(217,30,42,0.5)",
              borderRadius: 999,
              padding: "4px 10px",
            }}
          >
            {badge}
          </span>
        )}
      </div>
      <div style={{ padding: 28 }}>{children}</div>
    </div>
  );
};

// 3D clay mascot anchored tightly to the edge of a glossy navy UI window with squash-and-stretch entrance
export const AnchoredMascot: React.FC<{
  pose: "pointing" | "working" | "welcome" | "confused" | "celebrating" | "thinking" | "sleepy";
  at: number;
  size: number;
  style?: React.CSSProperties;
  flipX?: boolean;
}> = ({ pose, at, size, style, flipX = false }) => {
  const { frame, fps } = useBeat();
  const f = frame - Math.round(at * fps);
  const p = spring({ frame: f, fps, config: SPRING_MASCOT });
  // Crisp squash-and-stretch settling right into 1.0
  const squashX = 1 + (1 - Math.min(1.12, p)) * 0.14;
  const squashY = 1 - (1 - Math.min(1.12, p)) * 0.11;
  // Subtle alive breathing only after settled
  const breathe = f > 12 ? Math.sin((f - 12) * 0.12) * 0.012 : 0;

  return (
    <Img
      src={staticFile(`images/mascot-${pose}.webp`)}
      style={{
        position: "absolute",
        width: size,
        height: size,
        objectFit: "contain",
        pointerEvents: "none",
        filter: "drop-shadow(0 20px 28px rgba(11,18,32,0.38))",
        transformOrigin: "bottom center",
        transform: `translateY(${(1 - p) * 28}px) scaleX(${(flipX ? -1 : 1) * squashX}) scaleY(${squashY + breathe})`,
        opacity: Math.min(1, Math.max(0, p * 1.5)),
        zIndex: 25,
        ...style,
      }}
    />
  );
};

// Staggered pill / chip popping in on its exact word cue
export const PopChip: React.FC<{
  label: string;
  at: number;
  accent?: boolean;
  dark?: boolean;
  mono?: boolean;
  style?: React.CSSProperties;
}> = ({ label, at, accent = false, dark = false, mono = false, style }) => {
  const p = usePop(at, "pop");
  if (p <= 0.01) return null;
  const bg = accent ? tokens.crimson : dark ? "rgba(243,231,220,0.10)" : tokens.navy;
  const fg = accent ? "#FFFBF7" : tokens.creamInk;
  const border = accent
    ? "1px solid rgba(255,251,247,0.28)"
    : dark
      ? "1px solid rgba(243,231,220,0.22)"
      : "1px solid rgba(11,18,32,0.18)";
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        background: bg,
        color: fg,
        border,
        borderRadius: 999,
        padding: "13px 22px",
        fontFamily: mono ? tokens.mono : tokens.sans,
        fontSize: mono ? 20 : 23,
        fontWeight: 800,
        letterSpacing: mono ? "0.02em" : "-0.01em",
        boxShadow: accent ? "0 14px 32px rgba(217,30,42,0.34)" : "0 10px 24px rgba(11,18,32,0.18)",
        transform: `scale(${0.76 + p * 0.24}) translateY(${(1 - p) * 14}px)`,
        opacity: Math.min(1, p * 1.4),
        ...style,
      }}
    >
      {label}
    </div>
  );
};

// Primary glossy crimson CTA button with subtle lock-in shimmer
export const CtaButton: React.FC<{
  label: string;
  at: number;
  sub?: string;
}> = ({ label, at, sub }) => {
  const { frame, fps } = useBeat();
  const f = frame - Math.round(at * fps);
  const p = spring({ frame: f, fps, config: SPRING_POP });
  const sheenPos = interpolate(f, [6, 36], [-40, 140], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div style={{ display: "inline-flex", flexDirection: "column", alignItems: "flex-start", gap: 14 }}>
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          background: tokens.crimson,
          color: "#FFFBF7",
          borderRadius: 18,
          padding: "22px 38px",
          fontWeight: 800,
          fontSize: 32,
          letterSpacing: "-0.02em",
          boxShadow: "0 20px 48px rgba(217,30,42,0.38), inset 0 1px 0 rgba(255,255,255,0.32)",
          transform: `scale(${0.88 + p * 0.12}) translateY(${(1 - p) * 18}px)`,
          opacity: Math.min(1, p * 1.4),
          display: "inline-flex",
          alignItems: "center",
          gap: 14,
        }}
      >
        <span>{label}</span>
        <span style={{ fontSize: 30, lineHeight: 1 }}>→</span>
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${sheenPos}%`,
            width: "26%",
            background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.34) 50%, transparent 100%)",
            transform: "skewX(-20deg)",
            pointerEvents: "none",
          }}
        />
      </div>
      {sub && (
        <div
          style={{
            fontFamily: tokens.mono,
            fontSize: 18,
            fontWeight: 600,
            color: tokens.navyMuted,
            opacity: Math.min(1, Math.max(0, (p - 0.25) * 1.5)),
          }}
        >
          {sub}
        </div>
      )}
    </div>
  );
};
