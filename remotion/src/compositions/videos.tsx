import React from "react";
import { Img, staticFile, interpolate } from "remotion";
import {
  AnchoredMascot,
  type CaptionChunk,
  CtaButton,
  Em,
  HeroLine,
  Kicker,
  MacWindow,
  PopChip,
  SafeFrame,
  Stage,
  TransitionScene,
  useBeat,
  usePop,
} from "../components/kit";
import timelines from "../data/timelines.json";
import marketioWords from "../data/marketio-ad-words.json";
import acharWords from "../data/shikarpuri-achar-ad-words.json";
import offerWords from "../data/seasonal-offer-ad-words.json";
import techWords from "../data/tech-website-explainer-words.json";
import leadWords from "../data/auto-lead-walkthrough-words.json";
import { LEAD_IN, tokens } from "../tokens";

const v = (s: number) => s + LEAD_IN;

const inRange = (t: number, scenes: { id: string; start: number; end: number }[], darkIds: string[]) =>
  scenes.some((sc) => darkIds.includes(sc.id) && t >= sc.start && t < sc.end);

// =====================================================================
// 1. MARKETIO PIPELINE AD (Concept sample · marketio.net)
// =====================================================================
export const MarketioAd: React.FC = () => {
  const { vertical, frame, fps } = useBeat();
  const tl = timelines["marketio-ad"];
  const s = tl.scenes;

  return (
    <Stage
      audioMaster="audio/marketio-ad-master.wav"
      captions={marketioWords.captions as CaptionChunk[]}
      brand="marketio"
      badge="Concept sample"
      isDarkAt={(t) => inRange(t, s, ["payoff"])}
    >
      {/* S1: Hook (Cream · Instant Frame 0!) */}
      <TransitionScene start={s[0].start} end={s[0].end} isFirst glow="tr">
        <SafeFrame>
          <div style={{ maxWidth: vertical ? 920 : 1280 }}>
            <Kicker>Outbound pipeline · concept ad</Kicker>
            <HeroLine size={vertical ? 92 : 112}>
              Your pipeline shouldn&apos;t wait on a sales <Em>hire.</Em>
            </HeroLine>
            <div style={{ marginTop: 42, display: "flex", gap: 16, flexWrap: "wrap" }}>
              <PopChip label="No extra headcount" at={v(1.70)} />
              <PopChip label="Built for agencies" at={v(1.98)} accent />
            </div>
          </div>
        </SafeFrame>
      </TransitionScene>

      {/* S2: Brand Reveal — Glossy Dark Navy macOS Window + Anchored Mascot */}
      <TransitionScene start={s[1].start} end={s[1].end} enter="whipLeft" glow="bl">
        <SafeFrame>
          <div
            style={{
              display: "flex",
              flexDirection: vertical ? "column" : "row",
              alignItems: vertical ? "stretch" : "center",
              justifyContent: "space-between",
              gap: vertical ? 44 : 72,
            }}
          >
            <div style={{ flex: vertical ? "none" : 1.02 }}>
              <Kicker at={v(2.96)}>Built for marketing agencies</Kicker>
              <HeroLine size={vertical ? 96 : 116} at={v(3.06)}>
                Meet <Em>Marketio.</Em>
              </HeroLine>
              <div
                style={{
                  marginTop: 22,
                  fontSize: vertical ? 36 : 34,
                  fontWeight: 600,
                  lineHeight: 1.25,
                  color: tokens.navyMuted,
                  maxWidth: 680,
                }}
              >
                AI outbound agents that prospect and book meetings automatically.
              </div>
            </div>

            <div style={{ flex: vertical ? "none" : 1, position: "relative", paddingRight: vertical ? 10 : 54 }}>
              <MacWindow title="marketio / agency-pod" badge="ACTIVE" at={v(3.15)} tilt={-1.2} >
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {[
                    { k: "TARGET", val: "Established marketing agencies", t: v(3.40) },
                    { k: "ENGINE", val: "Multi-channel AI sales agents", t: v(4.05) },
                    { k: "OUTPUT", val: "Qualified meetings on calendar", t: v(4.44) },
                  ].map((row) => {
                    const rp = usePop(row.t, "pop");
                    return (
                      <div
                        key={row.k}
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: 6,
                          padding: "16px 20px",
                          borderRadius: 14,
                          background: "rgba(243,231,220,0.06)",
                          border: "1px solid rgba(243,231,220,0.10)",
                          transform: `translateX(${(1 - rp) * 20}px)`,
                          opacity: Math.min(1, rp * 1.4),
                        }}
                      >
                        <span style={{ fontFamily: tokens.mono, fontSize: 15, color: tokens.crimson, fontWeight: 700, letterSpacing: "0.08em" }}>
                          {row.k}
                        </span>
                        <span style={{ fontSize: vertical ? 28 : 24, fontWeight: 700, color: tokens.creamInk }}>
                          {row.val}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </MacWindow>
              <AnchoredMascot
                pose="pointing"
                at={v(3.55)}
                size={vertical ? 230 : 250}
                flipX
                style={{ right: vertical ? -14 : -56, bottom: vertical ? -50 : -34 }}
              />
            </div>
          </div>
        </SafeFrame>
      </TransitionScene>

      {/* S3: Multi-Channel Agents (Cream) */}
      <TransitionScene start={s[2].start} end={s[2].end} enter="whipUp" glow="tr">
        <SafeFrame>
          <Kicker at={v(6.35)}>Multi-channel prospecting</Kicker>
          <HeroLine size={vertical ? 74 : 84} at={v(6.50)}>
            Prospect everywhere. Book <Em>automatically.</Em>
          </HeroLine>

          <div
            style={{
              marginTop: vertical ? 44 : 48,
              display: "grid",
              gridTemplateColumns: vertical ? "1fr" : "repeat(3, 1fr)",
              gap: 24,
            }}
          >
            {[
              { code: "01", name: "LinkedIn", desc: "Targeted outreach to agency buyers", at: v(9.02) },
              { code: "02", name: "Email", desc: "Personalized sequences with warm-up", at: v(9.88) },
              { code: "03", name: "Social", desc: "Consistent follow-up across threads", at: v(10.62) },
            ].map((ch) => {
              const cp = usePop(ch.at, "pop");
              return (
                <div
                  key={ch.code}
                  style={{
                    background: "linear-gradient(180deg, #162238 0%, #0B1220 100%)",
                    borderRadius: 22,
                    border: "1px solid rgba(243,231,220,0.16)",
                    boxShadow: "0 24px 56px rgba(11,18,32,0.22)",
                    padding: vertical ? "26px 28px" : "30px 28px",
                    transform: `translateY(${(1 - cp) * 32}px) scale(${0.92 + cp * 0.08})`,
                    opacity: Math.min(1, cp * 1.4),
                  }}
                >
                  <div style={{ fontFamily: tokens.mono, fontSize: 16, fontWeight: 700, color: tokens.crimson }}>
                    CHANNEL {ch.code}
                  </div>
                  <div style={{ marginTop: 10, fontSize: vertical ? 42 : 38, fontWeight: 800, color: tokens.creamInk, letterSpacing: "-0.02em" }}>
                    {ch.name}
                  </div>
                  <div style={{ marginTop: 8, fontSize: 22, fontWeight: 500, color: tokens.creamMuted, lineHeight: 1.3 }}>
                    {ch.desc}
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: 36, display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap" }}>
            <PopChip label="→ Meetings booked on calendar" at={v(11.52)} accent />
            <PopChip label="Team focuses on closing" at={v(13.10)} />
          </div>
        </SafeFrame>
      </TransitionScene>

      {/* S4: Deliverability & CRM Sync Terminal (Cream + Glossy Navy Terminal) */}
      <TransitionScene start={s[3].start} end={s[3].end} enter="whipLeft" glow="bl">
        <SafeFrame>
          <div
            style={{
              display: "flex",
              flexDirection: vertical ? "column" : "row",
              alignItems: vertical ? "stretch" : "center",
              gap: vertical ? 40 : 68,
            }}
          >
            <div style={{ flex: vertical ? "none" : 0.92 }}>
              <Kicker at={v(14.00)}>Under the hood</Kicker>
              <HeroLine size={vertical ? 76 : 86} at={v(14.09)}>
                Clean inbox. Live <Em>CRM sync.</Em>
              </HeroLine>
              <div style={{ marginTop: 28, display: "flex", gap: 14, flexWrap: "wrap" }}>
                <PopChip label="Deliverability active" at={v(14.86)} />
                <PopChip label="Replies synced" at={v(15.99)} accent />
              </div>
            </div>

            <div style={{ flex: vertical ? "none" : 1.08, position: "relative" }}>
              <MacWindow title="pipeline-sync.log" badge="LIVE FLOW" at={v(14.05)}>
                <div style={{ fontFamily: tokens.mono, fontSize: vertical ? 22 : 21, lineHeight: 1.9, display: "flex", flexDirection: "column", gap: 12 }}>
                  {[
                    { tag: "[DELIV]", msg: "domain health · routing active", color: "#5CE1A6", t: v(14.09) },
                    { tag: "[REPLY]", msg: "interested prospect detected", color: tokens.creamInk, t: v(15.99) },
                    { tag: "[SYNC ]", msg: "thread pushed -> CRM deal card", color: tokens.crimson, t: v(16.75) },
                    { tag: "[NEXT ]", msg: "slot reserved · founder notified", color: "#5CE1A6", t: v(17.15) },
                  ].map((ln) => {
                    const lp = usePop(ln.t, "pop");
                    return (
                      <div
                        key={ln.tag}
                        style={{
                          display: "flex",
                          gap: 14,
                          padding: "10px 14px",
                          borderRadius: 12,
                          background: "rgba(255,255,255,0.04)",
                          borderLeft: `3px solid ${ln.color}`,
                          opacity: Math.min(1, lp * 1.4),
                          transform: `translateX(${(1 - lp) * 18}px)`,
                        }}
                      >
                        <span style={{ color: ln.color, fontWeight: 700, flexShrink: 0 }}>{ln.tag}</span>
                        <span style={{ color: tokens.creamInk }}>{ln.msg}</span>
                      </div>
                    );
                  })}
                </div>
              </MacWindow>
            </div>
          </div>
        </SafeFrame>
      </TransitionScene>

      {/* S5: Contrast Flip — Dark Navy Payoff */}
      <TransitionScene start={s[4].start} end={s[4].end} enter="flipDark" dark glow="center">
        <SafeFrame>
          <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
            <Kicker dark at={v(17.90)}>The shift</Kicker>
            <HeroLine dark align="center" size={vertical ? 82 : 104} at={v(17.97)}>
              Stop building a sales team.
            </HeroLine>
            <div style={{ height: 22 }} />
            <HeroLine dark align="center" size={vertical ? 116 : 148} at={v(19.76)}>
              <Em>Deploy</Em> one.
            </HeroLine>
          </div>
        </SafeFrame>
      </TransitionScene>

      {/* S6: CTA Lock-in (Cream) */}
      <TransitionScene start={s[5].start} end={s[5].end} enter="scalePush" isLast glow="tr">
        <SafeFrame>
          <div
            style={{
              display: "flex",
              flexDirection: vertical ? "column" : "row",
              alignItems: vertical ? "flex-start" : "center",
              justifyContent: "space-between",
              gap: vertical ? 44 : 60,
            }}
          >
            <div>
              <Kicker at={v(20.76)}>Marketio · concept sample</Kicker>
              <HeroLine size={vertical ? 86 : 104} at={v(20.82)}>
                Fill the calendar. Close <Em>more.</Em>
              </HeroLine>
              <div style={{ marginTop: 40 }}>
                <CtaButton label="Visit marketio.net" at={v(21.19)} sub="Produced by Smesh.dev · Studio concept" />
              </div>
            </div>
            <div
              style={{
                position: "relative",
                width: vertical ? "100%" : 610,
                flexShrink: 0,
                paddingRight: vertical ? 16 : 64,
                paddingBottom: vertical ? 36 : 16,
              }}
            >
              <MacWindow title="marketio / launch-ready" badge="READY" at={v(21.00)} tilt={1.0}>
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {[
                    { k: "STATUS", val: "Pipeline active · meetings booking", accent: true },
                    { k: "CHANNELS", val: "LinkedIn · Email · Social" },
                    { k: "DESTINATION", val: "marketio.net" },
                  ].map((row) => (
                    <div
                      key={row.k}
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 5,
                        padding: "16px 20px",
                        borderRadius: 14,
                        background: row.accent ? "rgba(217,30,42,0.14)" : "rgba(243,231,220,0.06)",
                        border: row.accent
                          ? "1px solid rgba(217,30,42,0.42)"
                          : "1px solid rgba(243,231,220,0.10)",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: tokens.mono,
                          fontSize: 15,
                          color: tokens.crimson,
                          fontWeight: 700,
                          letterSpacing: "0.08em",
                        }}
                      >
                        {row.k}
                      </span>
                      <span
                        style={{
                          fontFamily: row.k === "DESTINATION" ? tokens.mono : tokens.sans,
                          fontSize: vertical ? 26 : 24,
                          fontWeight: 700,
                          color: tokens.creamInk,
                        }}
                      >
                        {row.val}
                      </span>
                    </div>
                  ))}
                </div>
              </MacWindow>
              <AnchoredMascot
                pose="celebrating"
                at={v(21.25)}
                size={vertical ? 255 : 275}
                style={{ right: vertical ? -12 : -44, bottom: vertical ? -36 : -40 }}
              />
            </div>
          </div>
        </SafeFrame>
      </TransitionScene>
    </Stage>
  );
};

// =====================================================================
// 2. SHIKARPURI ACHAR PRODUCT AD (Concept sample · ShikarpuriAchar.pk)
// =====================================================================
export const AcharAd: React.FC = () => {
  const { vertical } = useBeat();
  const tl = timelines["shikarpuri-achar-ad"];
  const s = tl.scenes;

  return (
    <Stage
      audioMaster="audio/shikarpuri-achar-ad-master.wav"
      captions={acharWords.captions as CaptionChunk[]}
      brand="achar"
      badge="Concept sample"
      isDarkAt={(t) => inRange(t, s, ["heritage"])}
    >
      {/* S1: Hook (Cream · Produce Cutout Instant Hero!) */}
      <TransitionScene start={s[0].start} end={s[0].end} isFirst glow="tr">
        <SafeFrame>
          <div
            style={{
              display: "flex",
              flexDirection: vertical ? "column" : "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: vertical ? 36 : 56,
            }}
          >
            <div style={{ flex: 1 }}>
              <Kicker>Shikarpuri Achar · since 1974</Kicker>
              <HeroLine size={vertical ? 88 : 108}>
                One spoon changes the whole <Em>plate.</Em>
              </HeroLine>
            </div>
            <div style={{ flex: vertical ? "none" : 0.95, display: "flex", justifyContent: "center" }}>
              <Img
                src={staticFile("images/achar-produce.webp")}
                style={{
                  width: vertical ? 640 : 620,
                  height: "auto",
                  objectFit: "contain",
                  filter: "drop-shadow(0 30px 44px rgba(11,18,32,0.28))",
                }}
              />
            </div>
          </div>
        </SafeFrame>
      </TransitionScene>

      {/* S2: Problem Contrast (Cream) */}
      <TransitionScene start={s[1].start} end={s[1].end} enter="whipLeft" glow="bl">
        <SafeFrame>
          <Kicker at={v(2.08)}>Why most jars taste flat</Kicker>
          <HeroLine size={vertical ? 78 : 92} at={v(2.14)}>
            Store-bought achar cuts <Em>corners.</Em>
          </HeroLine>

          <div
            style={{
              marginTop: 46,
              display: "grid",
              gridTemplateColumns: vertical ? "1fr" : "1fr 1fr",
              gap: 28,
            }}
          >
            <div
              style={{
                borderRadius: 24,
                padding: "32px 34px",
                background: "rgba(217,30,42,0.08)",
                border: "2px solid rgba(217,30,42,0.38)",
              }}
            >
              <div style={{ fontFamily: tokens.mono, fontSize: 17, fontWeight: 700, color: tokens.crimson, letterSpacing: "0.1em" }}>
                ✗ STORE-BOUGHT SHORTCUTS
              </div>
              <div style={{ marginTop: 22, display: "flex", gap: 14, flexWrap: "wrap" }}>
                <PopChip label="Heavy Oil" at={v(3.32)} accent />
                <PopChip label="Excess Salt" at={v(3.99)} accent />
                <PopChip label="Shortcuts" at={v(4.68)} accent />
              </div>
            </div>

            <div
              style={{
                borderRadius: 24,
                padding: "32px 34px",
                background: tokens.navy,
                color: tokens.creamInk,
                boxShadow: "0 26px 64px rgba(11,18,32,0.24)",
              }}
            >
              <div style={{ fontFamily: tokens.mono, fontSize: 17, fontWeight: 700, color: "#5CE1A6", letterSpacing: "0.1em" }}>
                ✓ REAL SHIKARPURI CRAFT
              </div>
              <div style={{ marginTop: 18, fontSize: vertical ? 40 : 38, fontWeight: 800, lineHeight: 1.15 }}>
                Pure mustard oil. Whole hand-cut produce.
              </div>
            </div>
          </div>
        </SafeFrame>
      </TransitionScene>

      {/* S3: Ingredients Showcase (Cream + Glossy Dark Card + Timed Ingredient Pops!) */}
      <TransitionScene start={s[2].start} end={s[2].end} enter="whipUp" glow="tr">
        <SafeFrame>
          <Kicker at={v(5.60)}>Mixed golden pickle · pure mustard oil</Kicker>
          <HeroLine size={vertical ? 72 : 84} at={v(5.67)}>
            Real <Em>Shikarpuri</Em> Achar.
          </HeroLine>

          <div
            style={{
              marginTop: 36,
              display: "flex",
              flexDirection: vertical ? "column" : "row",
              gap: vertical ? 30 : 44,
              alignItems: "center",
            }}
          >
            <MacWindow title="jar-ingredients.spec" badge="PURE MUSTARD OIL" at={v(6.00)} style={{ flex: vertical ? "none" : 1.05, width: "100%" }}>
              <div style={{ display: "flex", justifyContent: "center", padding: "6px 0 18px" }}>
                <Img
                  src={staticFile("images/achar-produce.webp")}
                  style={{ width: vertical ? 500 : 440, height: "auto", objectFit: "contain" }}
                />
              </div>
            </MacWindow>

            <div style={{ flex: 1, display: "flex", flexWrap: "wrap", gap: 14, alignContent: "center" }}>
              {[
                { label: "Mango", at: v(9.56) },
                { label: "Carrot", at: v(10.33) },
                { label: "Lemon", at: v(11.06) },
                { label: "Green Chilli", at: v(11.98) },
                { label: "Ginger", at: v(12.77) },
                { label: "Garlic", at: v(13.51) },
                { label: "Signature Spices", at: v(14.81), accent: true },
              ].map((ing) => (
                <PopChip key={ing.label} label={ing.label} at={ing.at} accent={ing.accent} />
              ))}
            </div>
          </div>
        </SafeFrame>
      </TransitionScene>

      {/* S4: Heritage Contrast Flip (Dark Navy · Giant 1974 -> 2026) */}
      <TransitionScene start={s[3].start} end={s[3].end} enter="flipDark" dark glow="center">
        <SafeFrame>
          <div
            style={{
              display: "flex",
              flexDirection: vertical ? "column" : "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: vertical ? 40 : 60,
            }}
          >
            <div>
              <Kicker dark at={v(15.65)}>Crafted in Sukkur</Kicker>
              <div style={{ display: "flex", alignItems: "baseline", gap: 24 }}>
                <div style={{ fontSize: vertical ? 136 : 186, fontWeight: 800, color: tokens.creamInk, letterSpacing: "-0.05em", lineHeight: 0.9 }}>
                  1974
                </div>
                <div style={{ fontFamily: tokens.serif, fontStyle: "italic", fontSize: vertical ? 64 : 84, fontWeight: 700, color: tokens.crimson }}>
                  → 2026
                </div>
              </div>
              <HeroLine dark size={vertical ? 54 : 62} at={v(16.28)} style={{ marginTop: 20 }}>
                Over 50 years in every <Em>jar.</Em>
              </HeroLine>
            </div>
            <div style={{ maxWidth: vertical ? 620 : 520, width: "100%" }}>
              <div
                style={{
                  borderRadius: 22,
                  overflow: "hidden",
                  border: "1px solid rgba(243,231,220,0.2)",
                  boxShadow: "0 30px 70px rgba(0,0,0,0.45)",
                }}
              >
                <Img
                  src={staticFile("images/achar-label.webp")}
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
              </div>
            </div>
          </div>
        </SafeFrame>
      </TransitionScene>

      {/* S5: Flavor Payoff (Cream) */}
      <TransitionScene start={s[4].start} end={s[4].end} enter="whipLeft" glow="bl">
        <SafeFrame>
          <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
            <Kicker at={v(18.68)}>Authentic taste</Kicker>
            <HeroLine align="center" size={vertical ? 82 : 104} at={v(18.73)}>
              Bring real Shikarpuri flavor to your <Em>table.</Em>
            </HeroLine>
          </div>
        </SafeFrame>
      </TransitionScene>

      {/* S6: CTA (Cream) */}
      <TransitionScene start={s[5].start} end={s[5].end} enter="scalePush" isLast glow="tr">
        <SafeFrame>
          <div
            style={{
              display: "flex",
              flexDirection: vertical ? "column" : "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 48,
            }}
          >
            <div>
              <Kicker at={v(21.15)}>Order direct · concept ad</Kicker>
              <HeroLine size={vertical ? 80 : 96} at={v(21.23)}>
                Mixed golden pickle. <Em>Done right.</Em>
              </HeroLine>
              <div style={{ marginTop: 38 }}>
                <CtaButton label="Order at ShikarpuriAchar.pk" at={v(21.60)} sub="Concept sample produced by Smesh.dev" />
              </div>
            </div>
            <Img
              src={staticFile("images/achar-produce.webp")}
              style={{ width: vertical ? 500 : 480, height: "auto", filter: "drop-shadow(0 24px 36px rgba(11,18,32,0.22))" }}
            />
          </div>
        </SafeFrame>
      </TransitionScene>
    </Stage>
  );
};

// =====================================================================
// 3. SEASONAL OFFER AD (Concept sample · Alternating Dark / Cream)
// =====================================================================
export const OfferAd: React.FC = () => {
  const { vertical } = useBeat();
  const tl = timelines["seasonal-offer-ad"];
  const s = tl.scenes;

  return (
    <Stage
      audioMaster="audio/seasonal-offer-ad-master.wav"
      captions={offerWords.captions as CaptionChunk[]}
      brand="offer"
      badge="Concept sample"
      isDarkAt={(t) => inRange(t, s, ["hook", "noclutter", "payoff"])}
    >
      {/* S1: Hook (Dark Navy) */}
      <TransitionScene start={s[0].start} end={s[0].end} isFirst dark glow="tr">
        <SafeFrame>
          <Kicker dark>Limited-time bundle</Kicker>
          <HeroLine dark size={vertical ? 92 : 114}>
            A limited bundle, made for the <Em>season.</Em>
          </HeroLine>
          <div style={{ marginTop: 34 }}>
            <PopChip label="Fictional layout · zero fake claims" at={v(1.25)} dark mono />
          </div>
        </SafeFrame>
      </TransitionScene>

      {/* S2: Clear Offer Anatomy (Cream + Glossy Navy Window + Mascot) */}
      <TransitionScene start={s[1].start} end={s[1].end} enter="whipLeft" glow="bl">
        <SafeFrame>
          <Kicker at={v(2.32)}>Clear offer architecture</Kicker>
          <HeroLine size={vertical ? 72 : 84} at={v(2.61)}>
            One screen. Zero <Em>guesswork.</Em>
          </HeroLine>

          <div style={{ marginTop: 40, position: "relative", paddingRight: vertical ? 16 : 60 }}>
            <MacWindow title="offer-layout.preview" badge="CONCEPT SAMPLE" at={v(3.00)} >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: vertical ? "1fr" : "repeat(3, 1fr)",
                  gap: 20,
                  paddingRight: vertical ? 0 : 145,
                }}
              >
                {[
                  { num: "01", title: "Hero Product", sub: "Main item front & center", at: v(4.94) },
                  { num: "02", title: "Clear Add-On", sub: "Simple bundled value", at: v(6.07) },
                  { num: "03", title: "Reason Now", sub: "Visible order window", at: v(7.19) },
                ].map((slot) => {
                  const sp = usePop(slot.at, "pop");
                  return (
                    <div
                      key={slot.num}
                      style={{
                        padding: "24px 22px",
                        borderRadius: 18,
                        background: "rgba(243,231,220,0.06)",
                        border: "1px solid rgba(243,231,220,0.14)",
                        transform: `scale(${0.86 + sp * 0.14}) translateY(${(1 - sp) * 20}px)`,
                        opacity: Math.min(1, sp * 1.4),
                      }}
                    >
                      <div style={{ fontFamily: tokens.mono, fontSize: 16, fontWeight: 700, color: tokens.crimson }}>
                        {slot.num}
                      </div>
                      <div style={{ marginTop: 8, fontSize: 30, fontWeight: 800, color: tokens.creamInk }}>
                        {slot.title}
                      </div>
                      <div style={{ marginTop: 6, fontSize: 20, color: tokens.creamMuted }}>{slot.sub}</div>
                    </div>
                  );
                })}
              </div>
            </MacWindow>
            <AnchoredMascot
              pose="pointing"
              at={v(5.05)}
              size={vertical ? 200 : 225}
              flipX
              style={{ right: vertical ? -14 : -56, bottom: vertical ? -54 : -32 }}
            />
          </div>
        </SafeFrame>
      </TransitionScene>

      {/* S3: Punch Cut — No clutter (Dark Navy) */}
      <TransitionScene start={s[2].start} end={s[2].end} enter="flipDark" dark glow="center">
        <SafeFrame>
          <HeroLine dark align="center" size={vertical ? 116 : 164} at={v(8.36)}>
            No <Em>clutter.</Em>
          </HeroLine>
        </SafeFrame>
      </TransitionScene>

      {/* S4: Always-Visible Trio (Cream) */}
      <TransitionScene start={s[3].start} end={s[3].end} enter="whipUp" glow="tr">
        <SafeFrame>
          <Kicker at={v(9.34)}>Always pinned on screen</Kicker>
          <HeroLine size={vertical ? 72 : 84} at={v(9.41)}>
            Three things stay <Em>locked.</Em>
          </HeroLine>
          <div
            style={{
              marginTop: 44,
              display: "grid",
              gridTemplateColumns: vertical ? "1fr" : "repeat(3, 1fr)",
              gap: 24,
            }}
          >
            {[
              { k: "PRICE", val: "$XX Bundle", sub: "Sample price slot", at: v(9.59), accent: false },
              { k: "DEADLINE", val: "Ends Sun", sub: "Clear countdown", at: v(10.39), accent: false },
              { k: "ACTION", val: "Order Now →", sub: "Primary crimson CTA", at: v(11.37), accent: true },
            ].map((item) => {
              const p = usePop(item.at, "pop");
              return (
                <div
                  key={item.k}
                  style={{
                    borderRadius: 24,
                    padding: "32px 28px",
                    background: item.accent ? tokens.crimson : tokens.navy,
                    color: tokens.creamInk,
                    boxShadow: item.accent
                      ? "0 28px 60px rgba(217,30,42,0.34)"
                      : "0 24px 56px rgba(11,18,32,0.22)",
                    transform: `translateY(${(1 - p) * 28}px) scale(${0.92 + p * 0.08})`,
                    opacity: Math.min(1, p * 1.4),
                  }}
                >
                  <div style={{ fontFamily: tokens.mono, fontSize: 16, fontWeight: 700, opacity: 0.85, letterSpacing: "0.1em" }}>
                    {item.k}
                  </div>
                  <div style={{ marginTop: 12, fontSize: vertical ? 44 : 42, fontWeight: 800, letterSpacing: "-0.025em" }}>
                    {item.val}
                  </div>
                  <div style={{ marginTop: 8, fontSize: 21, opacity: 0.8 }}>{item.sub}</div>
                </div>
              );
            })}
          </div>
        </SafeFrame>
      </TransitionScene>

      {/* S5: Payoff (Dark Navy) */}
      <TransitionScene start={s[4].start} end={s[4].end} enter="flipDark" dark glow="bl">
        <SafeFrame>
          <Kicker dark at={v(12.70)}>Why clear ads convert</Kicker>
          <HeroLine dark size={vertical ? 82 : 104} at={v(12.74)}>
            Easy to see.
          </HeroLine>
          <div style={{ height: 14 }} />
          <HeroLine dark size={vertical ? 82 : 104} at={v(14.48)}>
            Easy to <Em>take.</Em>
          </HeroLine>
        </SafeFrame>
      </TransitionScene>

      {/* S6: CTA (Cream) */}
      <TransitionScene start={s[5].start} end={s[5].end} enter="scalePush" isLast glow="tr">
        <SafeFrame>
          <Kicker at={v(16.30)}>Studio concept sample</Kicker>
          <HeroLine size={vertical ? 84 : 102} at={v(16.36)}>
            Concept sample by <Em>Smesh.dev</Em>
          </HeroLine>
          <div style={{ marginTop: 40 }}>
            <CtaButton label="Book a video brief" at={v(17.10)} sub="smesh.dev · Product & offer ads" />
          </div>
        </SafeFrame>
      </TransitionScene>
    </Stage>
  );
};

// =====================================================================
// 4. TECH WEBSITE & AI ENGINEERING EXPLAINER (Studio explainer · smesh.dev)
// =====================================================================
export const TechExplainer: React.FC = () => {
  const { vertical } = useBeat();
  const tl = timelines["tech-website-explainer"];
  const s = tl.scenes;

  return (
    <Stage
      audioMaster="audio/tech-website-explainer-master.wav"
      captions={techWords.captions as CaptionChunk[]}
      brand="smesh"
      badge="Studio explainer"
      isDarkAt={(t) => inRange(t, s, ["stack", "direct"])}
    >
      {/* S1: Hook (Cream) */}
      <TransitionScene start={s[0].start} end={s[0].end} isFirst glow="tr">
        <SafeFrame>
          <Kicker>Independent Software &amp; AI Studio</Kicker>
          <HeroLine size={vertical ? 88 : 112}>
            A website should do more than look <Em>finished.</Em>
          </HeroLine>
        </SafeFrame>
      </TransitionScene>

      {/* S2: Stack Cards (Dark Navy Flip + Mascot Working!) */}
      <TransitionScene start={s[1].start} end={s[1].end} enter="flipDark" dark glow="center">
        <SafeFrame>
          <div
            style={{
              display: "flex",
              flexDirection: vertical ? "column" : "row",
              alignItems: vertical ? "stretch" : "center",
              gap: vertical ? 38 : 64,
            }}
          >
            <div style={{ flex: 1 }}>
              <Kicker dark at={v(2.38)}>What we ship</Kicker>
              <HeroLine dark size={vertical ? 72 : 84} at={v(2.41)}>
                Production software you <Em>own.</Em>
              </HeroLine>
              <div style={{ marginTop: 32, display: "flex", gap: 14, flexWrap: "wrap" }}>
                <PopChip label="Web Apps" at={v(4.06)} dark />
                <PopChip label="SaaS Products" at={v(4.77)} dark />
                <PopChip label="AI Features" at={v(6.04)} accent />
              </div>
            </div>

            <div style={{ flex: 1, position: "relative", paddingRight: vertical ? 10 : 54 }}>
              <MacWindow title="smesh.dev / ownership" badge="100% YOURS" at={v(3.25)} >
                <div style={{ fontFamily: tokens.mono, fontSize: 21, lineHeight: 1.85, color: tokens.creamInk }}>
                  <div><span style={{ color: tokens.crimson }}>export</span> repo = <span style={{ color: "#5CE1A6" }}>&quot;client-owned&quot;</span>;</div>
                  <div><span style={{ color: tokens.crimson }}>export</span> license = <span style={{ color: "#5CE1A6" }}>&quot;full-handover&quot;</span>;</div>
                  <div><span style={{ color: tokens.crimson }}>export</span> lockIn = <span style={{ color: tokens.creamMuted }}>false</span>;</div>
                </div>
              </MacWindow>
              <AnchoredMascot
                pose="working"
                at={v(4.20)}
                size={vertical ? 230 : 250}
                style={{ right: vertical ? -12 : -40, bottom: vertical ? -54 : -38 }}
              />
            </div>
          </div>
        </SafeFrame>
      </TransitionScene>

      {/* S3: Scope First Terminal Process (Cream) */}
      <TransitionScene start={s[2].start} end={s[2].end} enter="whipLeft" glow="bl">
        <SafeFrame>
          <Kicker at={v(8.72)}>Disciplined delivery</Kicker>
          <HeroLine size={vertical ? 78 : 92} at={v(8.78)}>
            Scope comes <Em>first.</Em>
          </HeroLine>

          <div style={{ marginTop: 36 }}>
            <MacWindow title="sprint-blueprint.sh" badge="2-4 WEEK MVP" at={v(9.20)}>
              <div style={{ display: "grid", gridTemplateColumns: vertical ? "1fr" : "repeat(2, 1fr)", gap: 18 }}>
                {[
                  { step: "01", file: "scope.md", desc: "Fixed boundaries & milestones", at: v(9.20) },
                  { step: "02", file: "schema.sql", desc: "Clean data model first", at: v(10.58) },
                  { step: "03", file: "screens/", desc: "Responsive production UI", at: v(11.48) },
                  { step: "04", file: "git repo", desc: "Reviewable working code", at: v(12.81) },
                ].map((row) => {
                  const p = usePop(row.at, "pop");
                  return (
                    <div
                      key={row.step}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 18,
                        padding: "18px 22px",
                        borderRadius: 16,
                        background: "rgba(243,231,220,0.06)",
                        border: "1px solid rgba(243,231,220,0.12)",
                        transform: `translateX(${(1 - p) * 20}px)`,
                        opacity: Math.min(1, p * 1.4),
                      }}
                    >
                      <span style={{ fontFamily: tokens.mono, fontSize: 22, fontWeight: 800, color: tokens.crimson }}>
                        {row.step}
                      </span>
                      <div>
                        <div style={{ fontFamily: tokens.mono, fontSize: 22, fontWeight: 700, color: tokens.creamInk }}>
                          {row.file}
                        </div>
                        <div style={{ fontSize: 19, color: tokens.creamMuted }}>{row.desc}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </MacWindow>
          </div>
        </SafeFrame>
      </TransitionScene>

      {/* S4: Direct Engineer Contrast Flip (Dark Navy + Mascot Welcome!) */}
      <TransitionScene start={s[3].start} end={s[3].end} enter="flipDark" dark glow="tr">
        <SafeFrame>
          <div
            style={{
              display: "flex",
              flexDirection: vertical ? "column" : "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 48,
            }}
          >
            <div>
              <Kicker dark at={v(14.50)}>Zero agency layers</Kicker>
              <HeroLine dark size={vertical ? 82 : 102} at={v(14.57)}>
                You work <Em>directly</Em> with the engineer.
              </HeroLine>
            </div>
            <div style={{ position: "relative", width: vertical ? 280 : 310, height: vertical ? 280 : 310, flexShrink: 0 }}>
              <AnchoredMascot
                pose="welcome"
                at={v(14.95)}
                size={vertical ? 280 : 310}
                style={{ right: 0, bottom: 0 }}
              />
            </div>
          </div>
        </SafeFrame>
      </TransitionScene>

      {/* S5: CTA (Cream) */}
      <TransitionScene start={s[4].start} end={s[4].end} enter="scalePush" isLast glow="tr">
        <SafeFrame>
          <Kicker at={v(16.50)}>Start your build</Kicker>
          <HeroLine size={vertical ? 82 : 100} at={v(16.55)}>
            Free <Em>30-minute</Em> scoping call.
          </HeroLine>
          <div style={{ marginTop: 40 }}>
            <CtaButton label="Book at smesh.dev" at={v(17.12)} sub="100% code ownership · Direct engineer access" />
          </div>
        </SafeFrame>
      </TransitionScene>
    </Stage>
  );
};

// =====================================================================
// 5. AUTO LEAD-HANDLING WALKTHROUGH (Concept sample · smesh.dev)
// =====================================================================
export const LeadWalkthrough: React.FC = () => {
  const { vertical } = useBeat();
  const tl = timelines["auto-lead-walkthrough"];
  const s = tl.scenes;

  return (
    <Stage
      audioMaster="audio/auto-lead-walkthrough-master.wav"
      captions={leadWords.captions as CaptionChunk[]}
      brand="smesh"
      badge="Concept sample"
      isDarkAt={(t) => inRange(t, s, ["pain", "summary"])}
    >
      {/* S1: Hook (Cream · Live Incoming Chat Bubbles!) */}
      <TransitionScene start={s[0].start} end={s[0].end} isFirst glow="tr">
        <SafeFrame>
          <div
            style={{
              display: "flex",
              flexDirection: vertical ? "column" : "row",
              alignItems: vertical ? "stretch" : "center",
              gap: vertical ? 40 : 68,
            }}
          >
            <div style={{ flex: 1 }}>
              <Kicker>Lead handling walkthrough</Kicker>
              <HeroLine size={vertical ? 82 : 100}>
                An enquiry hits your site or <Em>WhatsApp.</Em>
              </HeroLine>
            </div>
            <div style={{ flex: 1 }}>
              <MacWindow title="inbox / incoming" badge="NEW LEAD">
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  <div
                    style={{
                      background: "rgba(243,231,220,0.08)",
                      border: "1px solid rgba(243,231,220,0.14)",
                      borderRadius: 16,
                      padding: "18px 22px",
                    }}
                  >
                    <div style={{ fontFamily: tokens.mono, fontSize: 15, color: "#5CE1A6", fontWeight: 700 }}>
                      ● WEBSITE FORM
                    </div>
                    <div style={{ marginTop: 6, fontSize: 24, fontWeight: 700, color: tokens.creamInk }}>
                      &quot;Need a custom portal built fast.&quot;
                    </div>
                  </div>
                  <div
                    style={{
                      background: "rgba(217,30,42,0.16)",
                      border: "1px solid rgba(217,30,42,0.4)",
                      borderRadius: 16,
                      padding: "18px 22px",
                      opacity: usePop(v(1.90), "pop"),
                      transform: `translateY(${(1 - usePop(v(1.90), "pop")) * 16}px)`,
                    }}
                  >
                    <div style={{ fontFamily: tokens.mono, fontSize: 15, color: tokens.creamInk, fontWeight: 700 }}>
                      ● WHATSAPP
                    </div>
                    <div style={{ marginTop: 6, fontSize: 24, fontWeight: 700, color: tokens.creamInk }}>
                      &quot;Are you available this month?&quot;
                    </div>
                  </div>
                </div>
              </MacWindow>
            </div>
          </div>
        </SafeFrame>
      </TransitionScene>

      {/* S2: Pain Contrast Flip (Dark Navy + Mascot Confused!) */}
      <TransitionScene start={s[1].start} end={s[1].end} enter="flipDark" dark glow="center">
        <SafeFrame>
          <div
            style={{
              display: "flex",
              flexDirection: vertical ? "column" : "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 48,
            }}
          >
            <div>
              <Kicker dark at={v(2.86)}>Slow response cost</Kicker>
              <HeroLine dark size={vertical ? 82 : 104} at={v(2.90)}>
                No quick reply? That lead goes <Em>cold.</Em>
              </HeroLine>
              <div style={{ marginTop: 32 }}>
                <PopChip label="Delayed follow-up = missed enquiry" at={v(4.51)} accent />
              </div>
            </div>
            <div style={{ position: "relative", width: vertical ? 260 : 290, height: vertical ? 260 : 290, flexShrink: 0 }}>
              <AnchoredMascot
                pose="confused"
                at={v(3.15)}
                size={vertical ? 260 : 290}
                style={{ right: 0, bottom: 0 }}
              />
            </div>
          </div>
        </SafeFrame>
      </TransitionScene>

      {/* S3: Capture -> Qualify -> Alert Pipeline (Cream) */}
      <TransitionScene start={s[2].start} end={s[2].end} enter="whipLeft" glow="bl">
        <SafeFrame>
          <Kicker at={v(5.60)}>Automated first response</Kicker>
          <HeroLine size={vertical ? 72 : 84} at={v(5.66)}>
            Capture. Qualify. <Em>Alert.</Em>
          </HeroLine>

          <div
            style={{
              marginTop: 44,
              display: "grid",
              gridTemplateColumns: vertical ? "1fr" : "repeat(3, 1fr)",
              gap: 24,
            }}
          >
            {[
              { step: "01", title: "Capture", desc: "Logs the message instantly", at: v(6.61), accent: false },
              { step: "02", title: "Qualify", desc: "Asks scope & timeline Qs", at: v(8.26), accent: false },
              { step: "03", title: "Owner Alert", desc: "Sends clear summary now", at: v(10.84), accent: true },
            ].map((st) => {
              const p = usePop(st.at, "pop");
              return (
                <div
                  key={st.step}
                  style={{
                    borderRadius: 24,
                    padding: "32px 28px",
                    background: st.accent ? tokens.crimson : tokens.navy,
                    color: tokens.creamInk,
                    boxShadow: st.accent
                      ? "0 28px 60px rgba(217,30,42,0.34)"
                      : "0 24px 56px rgba(11,18,32,0.22)",
                    transform: `translateY(${(1 - p) * 28}px) scale(${0.92 + p * 0.08})`,
                    opacity: Math.min(1, p * 1.4),
                  }}
                >
                  <div style={{ fontFamily: tokens.mono, fontSize: 18, fontWeight: 800, opacity: 0.85 }}>
                    STEP {st.step}
                  </div>
                  <div style={{ marginTop: 12, fontSize: 42, fontWeight: 800, letterSpacing: "-0.025em" }}>
                    {st.title}
                  </div>
                  <div style={{ marginTop: 8, fontSize: 22, opacity: 0.86 }}>{st.desc}</div>
                </div>
              );
            })}
          </div>
        </SafeFrame>
      </TransitionScene>

      {/* S4: Owner Summary Glossy Card (Dark Navy + Anchored Mascot!) */}
      <TransitionScene start={s[3].start} end={s[3].end} enter="flipDark" dark glow="tr">
        <SafeFrame>
          <div
            style={{
              display: "flex",
              flexDirection: vertical ? "column" : "row",
              alignItems: vertical ? "stretch" : "center",
              gap: vertical ? 42 : 66,
            }}
          >
            <div style={{ flex: 0.9 }}>
              <Kicker dark at={v(12.00)}>Zero inbox digging</Kicker>
              <HeroLine dark size={vertical ? 74 : 86} at={v(12.06)}>
                One clear owner <Em>summary.</Em>
              </HeroLine>
            </div>
            <div style={{ flex: 1.1, position: "relative", paddingRight: vertical ? 10 : 54 }}>
              <MacWindow title="owner-alert.json" badge="SIMULATED" at={v(12.25)} >
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {[
                    { k: "WHO WROTE", val: "Sample founder enquiry", t: v(12.84) },
                    { k: "WHAT THEY NEED", val: "Custom SaaS MVP · Q1", t: v(13.70) },
                    { k: "NEXT STEP", val: "Reply & book scoping call", t: v(14.79) },
                  ].map((r) => {
                    const rp = usePop(r.t, "pop");
                    return (
                      <div
                        key={r.k}
                        style={{
                          padding: "16px 20px",
                          borderRadius: 14,
                          background: "rgba(243,231,220,0.07)",
                          borderLeft: `4px solid ${tokens.crimson}`,
                          transform: `translateX(${(1 - rp) * 20}px)`,
                          opacity: Math.min(1, rp * 1.4),
                        }}
                      >
                        <div style={{ fontFamily: tokens.mono, fontSize: 15, color: tokens.crimson, fontWeight: 700 }}>
                          {r.k}
                        </div>
                        <div style={{ marginTop: 4, fontSize: 26, fontWeight: 800, color: tokens.creamInk }}>
                          {r.val}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </MacWindow>
              <AnchoredMascot
                pose="pointing"
                at={v(13.10)}
                size={vertical ? 215 : 235}
                flipX
                style={{ right: vertical ? -14 : -56, bottom: vertical ? -54 : -34 }}
              />
            </div>
          </div>
        </SafeFrame>
      </TransitionScene>

      {/* S5: CTA (Cream) */}
      <TransitionScene start={s[4].start} end={s[4].end} enter="scalePush" isLast glow="tr">
        <SafeFrame>
          <Kicker at={v(15.70)}>Try the flow</Kicker>
          <HeroLine size={vertical ? 82 : 100} at={v(15.77)}>
            See the simulated demo at <Em>smesh.dev</Em>
          </HeroLine>
          <div style={{ marginTop: 40 }}>
            <CtaButton label="Open smesh.dev/demos" at={v(16.68)} sub="Concept sample · Zero real client data" />
          </div>
        </SafeFrame>
      </TransitionScene>
    </Stage>
  );
};
