#!/usr/bin/env python3
"""Synthesize the Smesh.dev audio stingers (original, generated tones — no third-party samples).
Intro: 3.0 s rising three-note motif with a soft swell. Outro: 4.0 s resolving chord with a gentle tail.
Usage: python3 social-kit/scripts/make-stingers.py
"""
import math, os, struct, wave

SR = 48000
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "video-templates", "audio")
os.makedirs(OUT, exist_ok=True)

def note(freq, start, dur, amp, buf, attack=0.012, decay=2.6):
    n0 = int(start * SR)
    n = int(dur * SR)
    for i in range(n):
        t = i / SR
        env = min(1.0, t / attack) * math.exp(-decay * t)
        # soft mallet-like timbre: fundamental + quiet 2nd/3rd harmonics
        s = math.sin(2 * math.pi * freq * t) + 0.28 * math.sin(4 * math.pi * freq * t) * math.exp(-3 * t) + 0.08 * math.sin(6 * math.pi * freq * t)
        idx = n0 + i
        if idx < len(buf):
            buf[idx] += amp * env * s

def swell(start, dur, buf, amp=0.05):
    n0 = int(start * SR); n = int(dur * SR)
    for i in range(n):
        t = i / SR
        env = math.sin(math.pi * t / dur) ** 2
        f = 110 + 60 * (t / dur)
        idx = n0 + i
        if idx < len(buf):
            buf[idx] += amp * env * math.sin(2 * math.pi * f * t)

def write(path, buf):
    peak = max(1e-9, max(abs(x) for x in buf))
    g = 0.82 / peak
    # short fade-out at the very end to avoid clicks
    fade = int(0.08 * SR)
    with wave.open(path, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        frames = bytearray()
        for i, x in enumerate(buf):
            if i > len(buf) - fade:
                x *= (len(buf) - i) / fade
            v = int(max(-1, min(1, x * g)) * 32767)
            frames += struct.pack("<hh", v, v)
        w.writeframes(bytes(frames))

# Intro, 3.0 s: D4 – A4 – D5 motif over a low swell
intro = [0.0] * int(3.0 * SR)
swell(0.0, 1.6, intro, 0.06)
note(293.66, 0.18, 1.2, 0.55, intro)
note(440.00, 0.58, 1.2, 0.55, intro)
note(587.33, 0.98, 1.8, 0.65, intro, decay=1.8)
note(880.00, 0.98, 1.6, 0.12, intro, decay=2.2)
write(os.path.join(OUT, "intro-stinger.wav"), intro)

# Outro, 4.0 s: D major chord resolves and rings out
outro = [0.0] * int(4.0 * SR)
swell(0.0, 2.2, outro, 0.05)
note(293.66, 0.10, 1.0, 0.45, outro)
note(369.99, 0.45, 1.0, 0.45, outro)
note(440.00, 0.80, 1.0, 0.45, outro)
for f, a in ((293.66, 0.5), (369.99, 0.38), (440.00, 0.38), (587.33, 0.3)):
    note(f, 1.25, 2.7, a, outro, attack=0.02, decay=1.1)
write(os.path.join(OUT, "outro-stinger.wav"), outro)
print("wrote stingers to", os.path.normpath(OUT))
