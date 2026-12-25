import asyncio
import json
import os
import re
import shutil
import edge_tts

OUT_DIR = "/workspace/smesh-dev-work/remotion/public/audio"
SRC_DATA_DIR = "/workspace/smesh-dev-work/remotion/src/data"
os.makedirs(OUT_DIR, exist_ok=True)
os.makedirs(SRC_DATA_DIR, exist_ok=True)

VOICE = "en-US-AndrewNeural"
RATE = "+4%"
PITCH = "+0Hz"

DEMOS = {
    "marketio-ad": {
        "tts_text": (
            "Your pipeline should not wait on another sales hire. "
            "Mar key tee oh is built for established marketing agencies. "
            "It deploys AI agents that prospect across LinkedIn, email, and social, "
            "then book meetings while your team focuses on closing. "
            "Deliverability runs underneath, and replies sync into your CRM. "
            "Stop building a sales team. Deploy one. "
            "Visit Mar key tee oh dot net."
        ),
        "replacements": [
            ("Mar key tee oh dot net", "marketio.net"),
            ("Mar key tee oh", "Marketio"),
        ],
        "sentences": [
            "Your pipeline should not wait on another sales hire.",
            "Marketio is built for established marketing agencies.",
            "It deploys AI agents that prospect across LinkedIn, email, and social, then book meetings while your team focuses on closing.",
            "Deliverability runs underneath, and replies sync into your CRM.",
            "Stop building a sales team.",
            "Deploy one.",
            "Visit marketio.net.",
        ],
    },
    "shikarpuri-achar-ad": {
        "tts_text": (
            "One spoon changes the whole plate. "
            "Store-bought ah chaar is oil, salt, and shortcuts. "
            "Shee kar poo ree Ah chaar is mixed golden pickle in pure mustard oil, "
            "with mango, carrot, lemon, green chilli, ginger, garlic, and signature spices. "
            "Crafted in Suk-kur since 1974. "
            "Bring real Shee kar poo ree flavor to your table. "
            "Order at Shee kar poo ree Ah chaar dot P K."
        ),
        "replacements": [
            ("Shee kar poo ree Ah chaar dot P K", "ShikarpuriAchar.pk"),
            ("Shee kar poo ree Ah chaar", "Shikarpuri Achar"),
            ("Shee kar poo ree", "Shikarpuri"),
            ("ah chaar", "achar"),
            ("Ah chaar", "Achar"),
            ("Suk-kur", "Sukkur"),
        ],
        "sentences": [
            "One spoon changes the whole plate.",
            "Store-bought achar is oil, salt, and shortcuts.",
            "Shikarpuri Achar is mixed golden pickle in pure mustard oil, with mango, carrot, lemon, green chilli, ginger, garlic, and signature spices.",
            "Crafted in Sukkur since 1974.",
            "Bring real Shikarpuri flavor to your table.",
            "Order at ShikarpuriAchar.pk.",
        ],
    },
    "seasonal-offer-ad": {
        "tts_text": (
            "A limited bundle, made for the season. "
            "This concept sample shows a clear offer: one hero product, one add-on, and one reason to order now. "
            "No clutter. "
            "The price, the deadline, and the button stay on screen. "
            "When the offer is easy to see, the next step is easy to take. "
            "Concept sample by Smesh dot dev."
        ),
        "replacements": [
            ("Smesh dot dev", "Smesh.dev"),
        ],
        "sentences": [
            "A limited bundle, made for the season.",
            "This concept sample shows a clear offer: one hero product, one add-on, and one reason to order now.",
            "No clutter.",
            "The price, the deadline, and the button stay on screen.",
            "When the offer is easy to see, the next step is easy to take.",
            "Concept sample by Smesh.dev.",
        ],
    },
    "tech-website-explainer": {
        "tts_text": (
            "A website should do more than look finished. "
            "Smesh dot dev builds production web apps, SaaS products, and AI features "
            "for founders who want to own the code. "
            "Scope comes first. "
            "Then the data model, the screens, and a working repository you can review. "
            "You work directly with the engineer. "
            "Book a free thirty minute scoping call at Smesh dot dev."
        ),
        "replacements": [
            ("Smesh dot dev", "Smesh.dev"),
            ("thirty minute", "30-minute"),
        ],
        "sentences": [
            "A website should do more than look finished.",
            "Smesh.dev builds production web apps, SaaS products, and AI features for founders who want to own the code.",
            "Scope comes first.",
            "Then the data model, the screens, and a working repository you can review.",
            "You work directly with the engineer.",
            "Book a free 30-minute scoping call at smesh.dev.",
        ],
    },
    "auto-lead-walkthrough": {
        "tts_text": (
            "An enquiry arrives on your site or on WhatsApp. "
            "If nobody answers quickly, that lead goes cold. "
            "Auto lead handling captures the message, asks the qualifying questions, "
            "and sends the owner a clear summary right away. "
            "The owner sees who wrote, what they need, and what to do next. "
            "See the simulated demo at Smesh dot dev."
        ),
        "replacements": [
            ("Smesh dot dev", "Smesh.dev"),
        ],
        "sentences": [
            "An enquiry arrives on your site or on WhatsApp.",
            "If nobody answers quickly, that lead goes cold.",
            "Auto lead handling captures the message, asks the qualifying questions, and sends the owner a clear summary right away.",
            "The owner sees who wrote, what they need, and what to do next.",
            "See the simulated demo at smesh.dev.",
        ],
    },
}

# Hard pronunciation lock guard: zero raw brand strings in TTS inputs!
for _slug, _cfg in DEMOS.items():
    low = _cfg["tts_text"].lower()
    assert "marketio" not in low, f"Raw 'marketio' leaked into TTS input for {_slug}"
    assert "markeetio" not in low, f"Raw 'markeetio' leaked into TTS input for {_slug}"
    assert "mar-kee-tee-oh" not in low, f"Old hyphenated 'mar-kee-tee-oh' leaked into TTS input for {_slug}"
    assert "shikarpuri" not in low, f"Raw 'shikarpuri' leaked into TTS input for {_slug}"
    assert "shi-kar-poori" not in low, f"Old 'shi-kar-poori' leaked into TTS input for {_slug}"

def norm_tok(s):
    return re.sub(r"[^a-z0-9]", "", s.lower())

def clean_words(words, replacements):
    expanded = []
    for w in words:
        parts = w["text"].split()
        if len(parts) > 1:
            dur = (w["end"] - w["start"]) / len(parts)
            for idx, p in enumerate(parts):
                expanded.append({
                    "text": p,
                    "start": round(w["start"] + idx * dur, 3),
                    "end": round(w["start"] + (idx + 1) * dur, 3),
                })
        else:
            expanded.append(dict(w))

    parsed = sorted([(src.split(), dst) for src, dst in replacements], key=lambda x: -len(x[0]))
    out = []
    i = 0
    n = len(expanded)
    while i < n:
        hit = False
        for toks, dst in parsed:
            k = len(toks)
            if i + k <= n:
                if [norm_tok(expanded[i+j]["text"]) for j in range(k)] == [norm_tok(t) for t in toks]:
                    trail_m = re.search(r"([.,!?:;]+)$", expanded[i+k-1]["text"])
                    trail = trail_m.group(1) if trail_m else ""
                    out.append({
                        "text": dst + trail,
                        "start": expanded[i]["start"],
                        "end": expanded[i+k-1]["end"],
                    })
                    i += k
                    hit = True
                    break
        if not hit:
            out.append(expanded[i])
            i += 1
    return out

def restore_punctuation(raw_words, tts_text):
    tts_tokens = tts_text.split()
    ti = 0
    for w in raw_words:
        wn = norm_tok(w["text"])
        if not wn:
            continue
        for look in range(ti, min(ti + 4, len(tts_tokens))):
            tn = norm_tok(tts_tokens[look])
            if tn == wn or (len(wn) >= 2 and tn.startswith(wn)) or (len(tn) >= 2 and wn.startswith(tn)):
                m = re.search(r"([.,!?:;]+)$", tts_tokens[look])
                if m and not re.search(r"[.,!?:;]+$", w["text"]):
                    w["text"] += m.group(1)
                ti = look + 1
                break
        else:
            parts = w["text"].split()
            if len(parts) > 1 and ti + len(parts) <= len(tts_tokens):
                last_t = tts_tokens[min(ti + len(parts) - 1, len(tts_tokens) - 1)]
                m = re.search(r"([.,!?:;]+)$", last_t)
                if m and not re.search(r"[.,!?:;]+$", w["text"]):
                    w["text"] += m.group(1)
                ti += len(parts)
    return raw_words

def chunk_captions(words, max_words=6, max_chars=40):
    chunks = []
    cur = []
    cur_len = 0
    for w in words:
        wt = w["text"]
        if cur and (len(cur) >= max_words or cur_len + len(wt) + 1 > max_chars):
            chunks.append({
                "start": round(cur[0]["start"], 3),
                "end": round(cur[-1]["end"], 3),
                "text": " ".join(x["text"] for x in cur),
                "words": cur,
            })
            cur = []
            cur_len = 0
        cur.append(w)
        cur_len += len(wt) + (1 if cur_len else 0)
        if re.search(r"[.!?]$", wt):
            chunks.append({
                "start": round(cur[0]["start"], 3),
                "end": round(cur[-1]["end"], 3),
                "text": " ".join(x["text"] for x in cur),
                "words": cur,
            })
            cur = []
            cur_len = 0
    if cur:
        chunks.append({
            "start": round(cur[0]["start"], 3),
            "end": round(cur[-1]["end"], 3),
            "text": " ".join(x["text"] for x in cur),
            "words": cur,
        })
    return chunks

async def synth_one(slug, cfg):
    mp3_path = os.path.join(OUT_DIR, f"{slug}.mp3")
    json_path = os.path.join(OUT_DIR, f"{slug}-words.json")
    src_json_path = os.path.join(SRC_DATA_DIR, f"{slug}-words.json")
    for attempt in range(1, 5):
        try:
            comm = edge_tts.Communicate(cfg["tts_text"], voice=VOICE, rate=RATE, pitch=PITCH, boundary="WordBoundary")
            audio_bytes = bytearray()
            raw_words = []
            async for msg in comm.stream():
                if msg["type"] == "audio":
                    audio_bytes.extend(msg["data"])
                elif msg["type"] == "WordBoundary":
                    st = msg["offset"] / 10_000_000.0
                    du = msg["duration"] / 10_000_000.0
                    raw_words.append({"text": msg["text"], "start": round(st, 3), "end": round(st + du, 3)})
            if len(audio_bytes) < 5000 or not raw_words:
                raise RuntimeError("Empty audio or no WordBoundary events")
            with open(mp3_path, "wb") as f:
                f.write(audio_bytes)
            raw_words = restore_punctuation(raw_words, cfg["tts_text"])
            disp_words = clean_words(raw_words, cfg["replacements"])
            joined_low = " ".join(w["text"] for w in disp_words).lower()
            for bad in ["key tee oh", "kar poo ree", "ah chaar", "smesh dot dev"]:
                assert bad not in joined_low, f"Phonetic token '{bad}' leaked into captions for {slug}: {joined_low}"
            captions = chunk_captions(disp_words)
            payload = {
                "slug": slug,
                "voice": VOICE,
                "rate": RATE,
                "tts_text": cfg["tts_text"],
                "sentences": cfg["sentences"],
                "words": disp_words,
                "captions": captions,
                "last_end": disp_words[-1]["end"] if disp_words else 0.0,
            }
            with open(json_path, "w") as f:
                json.dump(payload, f, indent=2)
            shutil.copyfile(json_path, src_json_path)
            print(f"OK {slug} (try {attempt}): {len(audio_bytes)}B, {len(disp_words)} words, {len(captions)} caps, end={payload['last_end']:.3f}s")
            return
        except Exception as e:
            print(f"RETRY {slug} try {attempt}: {type(e).__name__}: {str(e)[:120]}")
            await asyncio.sleep(1.2 * attempt)
    raise RuntimeError(f"Failed to synthesize {slug}")

async def main():
    await asyncio.gather(*(synth_one(s, c) for s, c in DEMOS.items()))

if __name__ == "__main__":
    asyncio.run(main())
