import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile, interpolate } from "remotion";
import { Card, Em, Headline, Kicker, Stage, fadeWindow, rise, useBeat, type Cue } from "../components/kit";
import { LEAD_IN, tokens } from "../tokens";

const shift = (seconds: number) => seconds + LEAD_IN;

export const marketioCues: Cue[] = [
  { start: 0.1, end: 3.355, text: "Your pipeline should not wait on another sales hire." },
  { start: 3.305, end: 6.846, text: "Marketio is built for established marketing agencies." },
  { start: 6.846, end: 15.18, text: "It deploys AI agents that prospect across LinkedIn, email, and social, then book meetings while your team focuses on closing." },
  { start: 15.18, end: 19.385, text: "Deliverability runs underneath, and replies sync into your CRM." },
  { start: 19.385, end: 21.326, text: "Stop building a sales team." },
  { start: 21.326, end: 22.471, text: "Deploy one." },
  { start: 22.471, end: 24.451, text: "Visit marketio.net." },
];

export const acharCues: Cue[] = [
  { start: 0.1, end: 2.365, text: "One spoon changes the whole plate." },
  { start: 2.315, end: 6.104, text: "Store-bought achar is oil, salt, and shortcuts." },
  { start: 6.104, end: 16.885, text: "Mixed golden pickle in pure mustard oil, with mango, carrot, lemon, chilli, ginger, garlic, and spices." },
  { start: 16.885, end: 20.01, text: "Crafted in Sukkur since 1974." },
  { start: 20.01, end: 22.602, text: "Bring real Shikarpuri flavor to your table." },
  { start: 22.602, end: 25.375, text: "Order at ShikarpuriAchar.pk." },
];

export const offerCues: Cue[] = [
  { start: 0.1, end: 2.613, text: "A limited bundle, made for the season." },
  { start: 2.563, end: 9.125, text: "This concept sample shows a clear offer: one hero product, one add-on, and one reason to order now." },
  { start: 9.125, end: 10.193, text: "No clutter." },
  { start: 10.193, end: 13.8, text: "The price, the deadline, and the button stay on screen." },
  { start: 13.8, end: 17.719, text: "When the offer is easy to see, the next step is easy to take." },
  { start: 17.719, end: 20.245, text: "Concept sample by Smesh.dev." },
];

export const techCues: Cue[] = [
  { start: 0.1, end: 2.652, text: "A website should do more than look finished." },
  { start: 2.602, end: 9.503, text: "Smesh.dev builds production web apps, SaaS products, and AI features for founders who want to own the code." },
  { start: 9.503, end: 11.091, text: "Scope comes first." },
  { start: 11.091, end: 15.779, text: "Then the data model, the screens, and a working repository you can review." },
  { start: 15.779, end: 17.927, text: "You work directly with the engineer." },
  { start: 17.927, end: 21.339, text: "Book a free 30-minute scoping call at smesh.dev." },
];

export const leadCues: Cue[] = [
  { start: 0.1, end: 3.185, text: "An enquiry arrives on your site or on WhatsApp." },
  { start: 3.135, end: 6.13, text: "If nobody answers quickly, that lead goes cold." },
  { start: 6.13, end: 13.057, text: "Auto lead handling captures the message, asks the qualifying questions, and sends the owner a clear summary." },
  { start: 13.057, end: 17.081, text: "The owner sees who wrote, what they need, and what to do next." },
  { start: 17.081, end: 19.984, text: "See the simulated demo at smesh.dev." },
];

const Scene: React.FC<{ start: number; end: number; children: React.ReactNode }> = ({ start, end, children }) => {
  const { t } = useBeat();
  const opacity = fadeWindow(t, start, end);
  if (opacity <= 0.01) return null;
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};

const Pad: React.FC<{ children: React.ReactNode; vertical: boolean }> = ({ children, vertical }) => (
  <div
    style={{
      position: "absolute",
      left: vertical ? 86 : 96,
      right: vertical ? 86 : 96,
      top: vertical ? 190 : 150,
      bottom: vertical ? 250 : 180,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
    }}
  >
    {children}
  </div>
);

export const MarketioAd: React.FC = () => {
  const { vertical, frame, fps } = useBeat();
  const steps = ["Prospect", "Engage", "Book", "Close"];
  return (
    <Stage dark audio="audio/marketio-ad.mp3" sfx="audio/sfx-marketio.wav" cues={marketioCues} brand="marketio">
      <Scene start={0} end={shift(3.4)}>
        <Pad vertical={vertical}>
          <Kicker dark>For established marketing agencies</Kicker>
          <Headline size={vertical ? 92 : 104} color={tokens.cream}>
            Your pipeline <Em>runs itself.</Em>
          </Headline>
        </Pad>
      </Scene>
      <Scene start={shift(3.2)} end={shift(7.0)}>
        <Pad vertical={vertical}>
          <Kicker dark>The drag</Kicker>
          <Headline size={vertical ? 78 : 86} color={tokens.cream}>
            Stop hiring SDRs to keep outreach moving.
          </Headline>
          <div style={{ display: "flex", gap: 16, marginTop: 36, flexWrap: "wrap" }}>
            {["LinkedIn", "Email", "Social"].map((item, i) => (
              <Card key={item} dark delay={6 + i * 4} style={{ minWidth: vertical ? 220 : 240 }}>
                <div style={{ fontFamily: tokens.mono, color: tokens.slateSoft, fontSize: 18 }}>Channel</div>
                <strong style={{ fontSize: 36 }}>{item}</strong>
              </Card>
            ))}
          </div>
        </Pad>
      </Scene>
      <Scene start={shift(6.8)} end={shift(15.4)}>
        <Pad vertical={vertical}>
          <Kicker dark>AI SDR / BDR agents</Kicker>
          <Headline size={vertical ? 70 : 78} color={tokens.cream}>
            Agents prospect, personalise, and <Em>book meetings.</Em>
          </Headline>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 42, flexWrap: "wrap" }}>
            {steps.map((step, i) => {
              const p = rise(frame, fps, 8 + i * 6);
              return (
                <React.Fragment key={step}>
                  <div
                    style={{
                      background: i === 2 ? tokens.crimson : tokens.navyRaised,
                      color: tokens.cream,
                      border: `1px solid ${tokens.navyLine}`,
                      borderRadius: 18,
                      padding: "22px 26px",
                      fontWeight: 800,
                      fontSize: vertical ? 32 : 30,
                      opacity: p,
                      transform: `translateY(${(1 - p) * 16}px)`,
                    }}
                  >
                    {step}
                  </div>
                  {i < steps.length - 1 && <span style={{ color: tokens.crimson, fontSize: 34 }}>→</span>}
                </React.Fragment>
              );
            })}
          </div>
        </Pad>
      </Scene>
      <Scene start={shift(15.1)} end={shift(19.5)}>
        <Pad vertical={vertical}>
          <div style={{ display: "grid", gridTemplateColumns: vertical ? "1fr" : "1.1fr 0.9fr", gap: 28, alignItems: "center" }}>
            <div>
              <Kicker dark>Under the pipeline</Kicker>
              <Headline size={vertical ? 68 : 74} color={tokens.cream}>
                Deliverability underneath. Replies in the <Em>CRM.</Em>
              </Headline>
            </div>
            <Card dark>
              <div style={{ fontFamily: tokens.mono, color: tokens.slateSoft, marginBottom: 12 }}>Pipeline sync</div>
              {["Conversation captured", "Reply kept with context", "Booking handed to CRM"].map((line) => (
                <div key={line} style={{ padding: "12px 0", borderTop: `1px solid ${tokens.navyLine}`, fontSize: 28, fontWeight: 700 }}>
                  {line}
                </div>
              ))}
            </Card>
          </div>
        </Pad>
      </Scene>
      <Scene start={shift(19.2)} end={40}>
        <Pad vertical={vertical}>
          <Kicker dark>marketio.net</Kicker>
          <Headline size={vertical ? 84 : 96} color={tokens.cream}>
            Stop building a sales team. <Em>Deploy one.</Em>
          </Headline>
          <div
            style={{
              marginTop: 36,
              alignSelf: "flex-start",
              background: tokens.cream,
              color: tokens.navy,
              borderRadius: 14,
              padding: "18px 28px",
              fontWeight: 800,
              fontSize: 32,
            }}
          >
            Visit marketio.net
          </div>
        </Pad>
      </Scene>
    </Stage>
  );
};

const ingredients = ["Raw mango", "Crunchy carrot", "Tangy lemon", "Green chilli", "Fresh ginger", "Whole garlic", "Pure mustard oil", "Signature spices"];

export const AcharAd: React.FC = () => {
  const { vertical, frame, fps } = useBeat();
  const float = Math.sin(frame / 18) * 8;
  return (
    <Stage audio="audio/shikarpuri-achar-ad.mp3" sfx="audio/sfx-achar.wav" cues={acharCues} brand="achar" badge="Concept sample">
      <Scene start={0} end={shift(2.6)}>
        <Pad vertical={vertical}>
          <div style={{ display: "grid", gridTemplateColumns: vertical ? "1fr" : "1fr 1fr", gap: 24, alignItems: "center" }}>
            <div>
              <Kicker>Since 1974 · ShikarpuriAchar.pk</Kicker>
              <Headline size={vertical ? 86 : 92}>
                One spoon changes <Em>the whole plate.</Em>
              </Headline>
            </div>
            <Img
              src={staticFile("images/achar-produce.webp")}
              style={{ width: "100%", transform: `translateY(${float}px) rotate(-3deg)`, filter: "drop-shadow(0 28px 30px rgba(11,18,32,0.22))" }}
            />
          </div>
        </Pad>
      </Scene>
      <Scene start={shift(2.4)} end={shift(6.3)}>
        <Pad vertical={vertical}>
          <Kicker>Why most jars fall flat</Kicker>
          <Headline size={vertical ? 68 : 76}>
            Store-bought achar is oil, salt, and <Em>shortcuts.</Em>
          </Headline>
          <div style={{ display: "grid", gridTemplateColumns: vertical ? "1fr" : "1fr 1fr", gap: 22, marginTop: 32 }}>
            <Card>
              <div style={{ fontFamily: tokens.mono, fontSize: 18, letterSpacing: 1.5 }}>GENERIC FACTORY JAR</div>
              <p style={{ fontSize: 30, fontWeight: 700, margin: "12px 0 0" }}>Built to sit on a shelf.</p>
              <p style={{ fontSize: 26, margin: "10px 0 0" }}>Watered-down oil · harsh vinegar · mushy cuts</p>
            </Card>
            <Card dark>
              <div style={{ fontFamily: tokens.mono, fontSize: 18, letterSpacing: 1.5, color: tokens.slateSoft }}>SHIKARPURIACHAR.PK</div>
              <p style={{ fontSize: 30, fontWeight: 700, margin: "12px 0 0" }}>Made to finish the plate.</p>
              <p style={{ fontSize: 26, margin: "10px 0 0" }}>Pure mustard oil · whole spices · crisp cuts</p>
            </Card>
          </div>
        </Pad>
      </Scene>
      <Scene start={shift(6.1)} end={shift(17.0)}>
        <Pad vertical={vertical}>
          <div style={{ display: "grid", gridTemplateColumns: vertical ? "1fr" : "0.9fr 1.1fr", gap: 28, alignItems: "center" }}>
            <Img src={staticFile("images/achar-label.webp")} style={{ width: "100%", borderRadius: 18, boxShadow: "0 24px 60px rgba(11,18,32,0.18)" }} />
            <div>
              <Kicker>Eight whole ingredients · zero fillers</Kicker>
              <Headline size={vertical ? 58 : 64}>
                Everything inside you can <Em>actually taste.</Em>
              </Headline>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 24 }}>
                {ingredients.map((item, i) => {
                  const p = rise(frame, fps, 4 + i * 3);
                  return (
                    <span
                      key={item}
                      style={{
                        background: i % 2 ? tokens.navy : tokens.paper,
                        color: i % 2 ? tokens.cream : tokens.navy,
                        borderRadius: 999,
                        padding: "10px 16px",
                        fontWeight: 700,
                        fontSize: 24,
                        opacity: p,
                      }}
                    >
                      {item}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </Pad>
      </Scene>
      <Scene start={shift(16.8)} end={shift(22.7)}>
        <Pad vertical={vertical}>
          <Kicker>Crafted in Sukkur · export grade</Kicker>
          <div style={{ display: "flex", alignItems: "baseline", gap: 28 }}>
            <div style={{ fontSize: vertical ? 140 : 180, fontWeight: 800, letterSpacing: -6, lineHeight: 0.9 }}>1974</div>
            <div style={{ fontFamily: tokens.serif, fontStyle: "italic", color: tokens.crimson, fontSize: vertical ? 72 : 90 }}>2026</div>
          </div>
          <Headline size={vertical ? 56 : 64}>Half a century in every single jar.</Headline>
        </Pad>
      </Scene>
      <Scene start={shift(22.4)} end={40}>
        <Pad vertical={vertical}>
          <Kicker>Order direct · ShikarpuriAchar.pk</Kicker>
          <Headline size={vertical ? 72 : 84}>
            Bring real Shikarpuri flavor <Em>to your table.</Em>
          </Headline>
          <div style={{ marginTop: 32, display: "flex", gap: 18, alignItems: "center" }}>
            <div style={{ background: tokens.crimson, color: "white", borderRadius: 14, padding: "18px 28px", fontWeight: 800, fontSize: 30 }}>
              Order at ShikarpuriAchar.pk
            </div>
          </div>
        </Pad>
      </Scene>
    </Stage>
  );
};

export const OfferAd: React.FC = () => {
  const { vertical } = useBeat();
  return (
    <Stage dark audio="audio/seasonal-offer-ad.mp3" sfx="audio/sfx-offer.wav" cues={offerCues} brand="offer">
      <Scene start={0} end={shift(2.8)}>
        <Pad vertical={vertical}>
          <Kicker dark>Limited-time bundle</Kicker>
          <Headline size={vertical ? 92 : 108} color={tokens.cream}>
            A seasonal offer, <Em>said once.</Em>
          </Headline>
        </Pad>
      </Scene>
      <Scene start={shift(2.6)} end={shift(10.4)}>
        <Pad vertical={vertical}>
          <Kicker dark>The bundle</Kicker>
          <div style={{ display: "grid", gridTemplateColumns: vertical ? "1fr" : "1.2fr 0.8fr", gap: 22 }}>
            <Card dark style={{ minHeight: vertical ? 280 : 340, background: tokens.cream, color: tokens.navy }}>
              <div style={{ fontFamily: tokens.mono, fontSize: 18, letterSpacing: 2, color: tokens.crimson }}>HERO PRODUCT</div>
              <div style={{ fontSize: vertical ? 64 : 72, fontWeight: 800, lineHeight: 1, marginTop: 18 }}>Season bundle</div>
              <p style={{ fontSize: 28, marginTop: 16 }}>One clear product. One reason to look.</p>
            </Card>
            <div style={{ display: "grid", gap: 18 }}>
              <Card delay={8}>
                <div style={{ fontFamily: tokens.mono, fontSize: 16, letterSpacing: 1.4 }}>ADD-ON</div>
                <strong style={{ fontSize: 34 }}>Gift wrap included</strong>
              </Card>
              <Card delay={12} style={{ background: tokens.crimson, color: "white", borderColor: tokens.crimson }}>
                <div style={{ fontFamily: tokens.mono, fontSize: 16, letterSpacing: 1.4 }}>WINDOW</div>
                <strong style={{ fontSize: 34 }}>This week only</strong>
              </Card>
            </div>
          </div>
        </Pad>
      </Scene>
      <Scene start={shift(10.1)} end={shift(17.9)}>
        <Pad vertical={vertical}>
          <Kicker dark>Keep the decision small</Kicker>
          <Headline size={vertical ? 68 : 78} color={tokens.cream}>
            Price, deadline, and button <Em>stay on screen.</Em>
          </Headline>
          <div style={{ display: "flex", gap: 16, marginTop: 34, flexWrap: "wrap" }}>
            {["Offer price on the card", "Deadline beside it", "One order button"].map((item) => (
              <Card key={item} dark style={{ fontSize: 28, fontWeight: 700 }}>{item}</Card>
            ))}
          </div>
        </Pad>
      </Scene>
      <Scene start={shift(17.6)} end={40}>
        <Pad vertical={vertical}>
          <Kicker dark>Concept sample · Smesh.dev</Kicker>
          <Headline size={vertical ? 78 : 90} color={tokens.cream}>
            Make the offer easy <Em>to take.</Em>
          </Headline>
        </Pad>
      </Scene>
    </Stage>
  );
};

export const TechExplainer: React.FC = () => {
  const { vertical } = useBeat();
  return (
    <Stage audio="audio/tech-website-explainer.mp3" sfx="audio/sfx-tech.wav" cues={techCues} brand="smesh" badge="Studio explainer">
      <Img
        src={staticFile("images/mascot-stand.webp")}
        style={{
          position: "absolute",
          right: vertical ? -20 : 40,
          bottom: vertical ? 210 : 150,
          width: vertical ? 220 : 250,
          opacity: 0.96,
        }}
      />
      <Scene start={0} end={shift(2.8)}>
        <Pad vertical={vertical}>
          <Kicker>Smesh.dev · web apps and AI</Kicker>
          <Headline size={vertical ? 84 : 96}>
            A website should do more than <Em>look finished.</Em>
          </Headline>
        </Pad>
      </Scene>
      <Scene start={shift(2.6)} end={shift(9.7)}>
        <Pad vertical={vertical}>
          <Kicker>Production engineering</Kicker>
          <Headline size={vertical ? 64 : 74}>
            Web apps, SaaS, and AI features. <Em>You own the code.</Em>
          </Headline>
          <div style={{ display: "flex", gap: 16, marginTop: 32, flexWrap: "wrap", maxWidth: vertical ? "100%" : 980 }}>
            {["Web apps & SaaS", "AI products", "100% code ownership"].map((item, i) => (
              <Card key={item} dark={i === 1} delay={4 + i * 4} style={{ fontSize: 30, fontWeight: 800 }}>{item}</Card>
            ))}
          </div>
        </Pad>
      </Scene>
      <Scene start={shift(9.4)} end={shift(16.0)}>
        <Pad vertical={vertical}>
          <Kicker>How a build moves</Kicker>
          <div style={{ display: "grid", gap: 16, maxWidth: 860 }}>
            {[
              ["01", "Scope the release"],
              ["02", "Design the data model"],
              ["03", "Ship screens you can review"],
              ["04", "Hand over the repository"],
            ].map(([n, label], i) => (
              <Card key={n} delay={3 + i * 4} dark={i === 3} style={{ display: "flex", gap: 22, alignItems: "center", padding: "18px 24px" }}>
                <span style={{ fontFamily: tokens.mono, color: tokens.crimson, fontSize: 26 }}>{n}</span>
                <strong style={{ fontSize: 34 }}>{label}</strong>
              </Card>
            ))}
          </div>
        </Pad>
      </Scene>
      <Scene start={shift(15.7)} end={40}>
        <Pad vertical={vertical}>
          <Kicker>Direct with the engineer</Kicker>
          <Headline size={vertical ? 70 : 82}>
            Book a free 30-minute <Em>scoping call.</Em>
          </Headline>
          <div style={{ marginTop: 28, fontSize: 32, fontWeight: 700 }}>smesh.dev · 8+ years building custom digital systems</div>
        </Pad>
      </Scene>
    </Stage>
  );
};

export const LeadWalkthrough: React.FC = () => {
  const { vertical, t } = useBeat();
  const pulse = interpolate(Math.sin(t * 4), [-1, 1], [0.7, 1]);
  return (
    <Stage dark audio="audio/auto-lead-walkthrough.mp3" sfx="audio/sfx-lead.wav" cues={leadCues} brand="smesh" badge="Simulated flow">
      <Scene start={0} end={shift(3.3)}>
        <Pad vertical={vertical}>
          <Kicker dark>Enquiry in</Kicker>
          <Headline size={vertical ? 78 : 90} color={tokens.cream}>
            A message arrives on the site or <Em>WhatsApp.</Em>
          </Headline>
        </Pad>
      </Scene>
      <Scene start={shift(3.1)} end={shift(6.3)}>
        <Pad vertical={vertical}>
          <Kicker dark>The leak</Kicker>
          <Headline size={vertical ? 76 : 88} color={tokens.cream}>
            If nobody answers quickly, that lead <Em>goes cold.</Em>
          </Headline>
        </Pad>
      </Scene>
      <Scene start={shift(6.1)} end={shift(13.2)}>
        <Pad vertical={vertical}>
          <Kicker dark>Capture · qualify · alert</Kicker>
          <div style={{ display: "grid", gridTemplateColumns: vertical ? "1fr" : "1fr 1fr", gap: 22 }}>
            <Card>
              <div style={{ fontFamily: tokens.mono, fontSize: 16, letterSpacing: 1.4, color: tokens.crimson }}>CUSTOMER</div>
              <p style={{ fontSize: 30, fontWeight: 700, margin: "14px 0" }}>“We need a booking flow for our clinic.”</p>
              <p style={{ fontSize: 24, margin: 0 }}>Budget · timeline · preferred channel</p>
            </Card>
            <Card dark delay={10}>
              <div style={{ fontFamily: tokens.mono, fontSize: 16, letterSpacing: 1.4, color: tokens.slateSoft }}>QUALIFIED SUMMARY</div>
              <p style={{ fontSize: 28, fontWeight: 700, margin: "14px 0 8px" }}>Project: clinic booking</p>
              <p style={{ fontSize: 24, margin: 0 }}>Next step: owner reviews and replies</p>
            </Card>
          </div>
        </Pad>
      </Scene>
      <Scene start={shift(12.9)} end={shift(17.2)}>
        <Pad vertical={vertical}>
          <Kicker dark>Owner alert</Kicker>
          <Card dark style={{ maxWidth: 820 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <strong style={{ fontSize: 36 }}>New qualified lead</strong>
              <span style={{ width: 16, height: 16, borderRadius: 99, background: tokens.crimson, opacity: pulse }} />
            </div>
            <p style={{ fontSize: 28, marginBottom: 0 }}>Who wrote · what they need · what to do next</p>
          </Card>
        </Pad>
      </Scene>
      <Scene start={shift(16.9)} end={40}>
        <Pad vertical={vertical}>
          <Img src={staticFile("images/mascot-console.webp")} style={{ width: vertical ? 180 : 200, marginBottom: 18 }} />
          <Headline size={vertical ? 68 : 80} color={tokens.cream}>
            See the simulated demo at <Em>smesh.dev.</Em>
          </Headline>
        </Pad>
      </Scene>
    </Stage>
  );
};
