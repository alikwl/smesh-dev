import json
import os
import subprocess
import numpy as np
from scipy import signal
from scipy.io import wavfile

SR = 48000
AUDIO_DIR = "/workspace/smesh-dev-work/remotion/public/audio"
SFX_DIR = os.path.join(AUDIO_DIR, "sfx_v3")
os.makedirs(SFX_DIR, exist_ok=True)

with open("/workspace/smesh-dev-work/remotion/src/data/timelines.json") as f:
    TIMELINES = json.load(f)

def pink_noise(n, rng):
    # Voss-McCartney style / spectral 1/f shaping
    white = rng.standard_normal(n)
    fft = np.fft.rfft(white)
    freqs = np.fft.rfftfreq(n, 1.0 / SR)
    scale = 1.0 / np.maximum(np.sqrt(freqs / 80.0), 0.35)
    fft *= scale
    pink = np.fft.irfft(fft, n=n)
    pink /= np.max(np.abs(pink)) + 1e-9
    return pink

def make_whoosh(rng):
    # Filtered pink-noise whoosh: 220Hz -> 1900Hz -> 320Hz, 260ms, peak centered at 120ms!
    dur = 0.28
    n = int(SR * dur)
    t = np.linspace(0, dur, n, endpoint=False)
    noise = pink_noise(n, rng)
    # Smooth bell envelope peaking at 0.125s (exact cut frame alignment)
    env = np.exp(-0.5 * ((t - 0.125) / 0.052) ** 2)
    env *= np.clip(t / 0.02, 0, 1) * np.clip((dur - t) / 0.03, 0, 1)

    # Time-varying bandpass approximation via crossfaded 3-band sweep
    b1, a1 = signal.butter(3, [180 / (SR / 2), 520 / (SR / 2)], btype="band")
    b2, a2 = signal.butter(3, [500 / (SR / 2), 1400 / (SR / 2)], btype="band")
    b3, a3 = signal.butter(3, [950 / (SR / 2), 2600 / (SR / 2)], btype="band")
    low = signal.filtfilt(b1, a1, noise)
    mid = signal.filtfilt(b2, a2, noise)
    high = signal.filtfilt(b3, a3, noise)
    u = np.clip(t / dur, 0, 1)
    # Sweep up then down smoothly
    w_high = np.sin(np.pi * u) ** 2.2
    w_mid = np.sin(np.pi * u) ** 0.9 * (1.0 - 0.55 * w_high)
    w_low = np.clip(1.0 - np.sin(np.pi * u) * 1.1, 0, 1)
    y = (low * w_low + mid * w_mid + high * w_high) * env
    # Subtle stereo width using tiny decorrelated air tail
    left = y * 1.0
    right = np.roll(y, int(SR * 0.0022)) * 0.94 + low * env * 0.08
    st = np.stack([left, right], axis=1)
    st /= np.max(np.abs(st)) + 1e-9
    return (st * 0.52).astype(np.float32), 0.125  # return peak offset in seconds!

def make_thump(rng):
    # Tight pitch-dropped sub-bass punch (125Hz -> 42Hz, 140ms) + crisp 6ms transient click
    dur = 0.22
    n = int(SR * dur)
    t = np.linspace(0, dur, n, endpoint=False)
    f0, f1 = 132.0, 42.0
    inst_freq = f1 + (f0 - f1) * np.exp(-t / 0.032)
    phase = 2 * np.pi * np.cumsum(inst_freq) / SR
    sub = np.sin(phase) * np.exp(-t / 0.068) * (1.0 - np.exp(-t / 0.002))
    # Subtle warm 2nd harmonic saturation
    sub = np.tanh(sub * 1.45) * 0.92
    # Micro transient click (6ms high-pass noise burst)
    click_n = int(SR * 0.010)
    click = rng.standard_normal(click_n)
    bh, ah = signal.butter(2, 2200 / (SR / 2), btype="high")
    click = signal.lfilter(bh, ah, click) * np.exp(-np.linspace(0, 0.010, click_n) / 0.0022)
    y = sub.copy()
    y[:click_n] += click * 0.22
    y /= np.max(np.abs(y)) + 1e-9
    st = np.stack([y, y], axis=1) * 0.58
    return st.astype(np.float32), 0.006

def make_pop(rng):
    # Damped woody/glass resonant UI pop (480Hz -> 860Hz, 65ms exponential decay)
    dur = 0.095
    n = int(SR * dur)
    t = np.linspace(0, dur, n, endpoint=False)
    inst_freq = 470.0 + (890.0 - 470.0) * (1.0 - np.exp(-t / 0.016))
    phase = 2 * np.pi * np.cumsum(inst_freq) / SR
    body = np.sin(phase) * np.exp(-t / 0.024) * (1.0 - np.exp(-t / 0.0015))
    # Glassy subtle overtone
    over = np.sin(2.0 * phase + 0.4) * np.exp(-t / 0.013) * 0.22
    # Tiny woody tap transient
    tap_n = int(SR * 0.005)
    tap = rng.standard_normal(tap_n) * np.exp(-np.linspace(0, 0.005, tap_n) / 0.0012) * 0.10
    y = body + over
    y[:tap_n] += tap
    y /= np.max(np.abs(y)) + 1e-9
    st = np.stack([y, y * 0.96], axis=1) * 0.36
    return st.astype(np.float32), 0.003

def make_chime():
    # Warm major-9th harmonic payoff chord shimmer (C5, E5, G5, B5, D6)
    dur = 1.15
    n = int(SR * dur)
    t = np.linspace(0, dur, n, endpoint=False)
    freqs = [523.25, 659.25, 783.99, 987.77, 1174.66]
    amps = [0.34, 0.24, 0.22, 0.14, 0.12]
    delays = [0.0, 0.022, 0.044, 0.068, 0.095]
    left = np.zeros(n)
    right = np.zeros(n)
    for i, (freq, amp, dly) in enumerate(zip(freqs, amps, delays)):
        ts = np.maximum(t - dly, 0.0)
        active = (t >= dly).astype(np.float64)
        env = (1.0 - np.exp(-ts / 0.012)) * np.exp(-ts / (0.52 - i * 0.03)) * active
        tone = np.sin(2 * np.pi * freq * ts) + 0.18 * np.sin(2 * np.pi * freq * 2.0 * ts) * np.exp(-ts / 0.18)
        pan = 0.25 + 0.5 * (i / (len(freqs) - 1))
        left += tone * env * amp * (1.0 - pan * 0.55)
        right += tone * env * amp * (0.45 + pan * 0.55)
    # Soft warm low-pass
    bl, al = signal.butter(2, 5200 / (SR / 2), btype="low")
    left = signal.filtfilt(bl, al, left)
    right = signal.filtfilt(bl, al, right)
    st = np.stack([left, right], axis=1)
    st /= np.max(np.abs(st)) + 1e-9
    return (st * 0.42).astype(np.float32), 0.018

def make_ambient_bed(total_sec, bpm):
    # Subtle warm modern Rhodes-like chord groove + soft muted kick pulse
    n = int(SR * total_sec)
    t = np.linspace(0, total_sec, n, endpoint=False)
    beat = 60.0 / bpm
    bar = beat * 4.0

    # Tasteful editorial progression: Cmaj9 -> Am9 -> Fmaj7 -> G6 (warm, clean, modern)
    chords = [
        [130.81, 196.00, 246.94, 293.66, 329.63],  # Cmaj9
        [110.00, 164.81, 196.00, 246.94, 261.63],  # Am9
        [87.31,  174.61, 220.00, 261.63, 329.63],  # Fmaj7
        [98.00,  146.83, 196.00, 246.94, 329.63],  # G6
    ]

    left = np.zeros(n, dtype=np.float64)
    right = np.zeros(n, dtype=np.float64)

    # Lush warm Rhodes-style chord swells every bar
    num_bars = int(np.ceil(total_sec / bar))
    for b_idx in range(num_bars):
        start_s = b_idx * bar
        s0 = int(start_s * SR)
        dur = min(bar + 0.35, total_sec - start_s)
        if dur <= 0.1:
            continue
        sn = int(dur * SR)
        ts = np.linspace(0, dur, sn, endpoint=False)
        chord = chords[b_idx % len(chords)]
        env = (1.0 - np.exp(-ts / 0.09)) * np.exp(-ts / (bar * 0.95))
        pad_l = np.zeros(sn)
        pad_r = np.zeros(sn)
        for ci, freq in enumerate(chord):
            detune = 1.0 + (ci - 2) * 0.0014
            v = np.sin(2 * np.pi * freq * ts) * 0.65 + np.sin(2 * np.pi * freq * detune * ts) * 0.35
            v += 0.12 * np.sin(2 * np.pi * freq * 2.0 * ts) * np.exp(-ts / 0.6)
            w = 0.25 if ci == 0 else 0.16
            pan = 0.3 + 0.4 * (ci / max(len(chord) - 1, 1))
            pad_l += v * env * w * (1.0 - pan * 0.5)
            pad_r += v * env * w * (0.5 + pan * 0.5)
        left[s0:s0+sn] += pad_l
        right[s0:s0+sn] += pad_r

    # Soft muted sub-kick pulse on beats 1 and 3 (very subtle editorial movement)
    beat_idx = 0
    while beat_idx * beat < total_sec - 0.15:
        if beat_idx % 2 == 0:
            s0 = int(beat_idx * beat * SR)
            kn = min(int(0.18 * SR), n - s0)
            kt = np.linspace(0, kn / SR, kn, endpoint=False)
            kf = 48.0 + (92.0 - 48.0) * np.exp(-kt / 0.028)
            kp = 2 * np.pi * np.cumsum(kf) / SR
            kick = np.sin(kp) * np.exp(-kt / 0.065) * (1.0 - np.exp(-kt / 0.005)) * 0.26
            left[s0:s0+kn] += kick
            right[s0:s0+kn] += kick
        # Subtle brushed shaker on off-beats
        if beat_idx % 2 == 1:
            s0 = int((beat_idx * beat) * SR)
            sn = min(int(0.055 * SR), n - s0)
            st_t = np.linspace(0, sn / SR, sn, endpoint=False)
            rng_s = np.random.default_rng(1000 + beat_idx)
            sh = rng_s.standard_normal(sn) * np.exp(-st_t / 0.014) * 0.025
            left[s0:s0+sn] += sh
            right[s0:s0+sn] += sh * 0.85
        beat_idx += 1

    # Warm low-pass so bed sits neatly behind voiceover frequencies
    bl, al = signal.butter(3, 1250 / (SR / 2), btype="low")
    left = signal.filtfilt(bl, al, left)
    right = signal.filtfilt(bl, al, right)

    # Smooth fade in & fade out
    fi = int(0.35 * SR)
    fo = int(1.2 * SR)
    fade = np.ones(n)
    fade[:fi] = np.linspace(0, 1, fi)
    fade[-fo:] = np.linspace(1, 0, fo) ** 1.6
    left *= fade
    right *= fade

    st = np.stack([left, right], axis=1)
    st /= np.max(np.abs(st)) + 1e-9
    return st.astype(np.float32)

def load_mp3_as_float(path):
    raw_wav = "/tmp/_vo_tmp.wav"
    subprocess.run([
        "ffmpeg", "-y", "-i", path, "-ac", "2", "-ar", str(SR), "-sample_fmt", "s16", raw_wav
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    sr, data = wavfile.read(raw_wav)
    assert sr == SR
    return (data.astype(np.float32) / 32768.0)

def place_stereo(buf, clip, at_sec, peak_offset_sec, gain):
    start_idx = int(round((at_sec - peak_offset_sec) * SR))
    if start_idx < 0:
        clip = clip[-start_idx:]
        start_idx = 0
    end_idx = min(start_idx + len(clip), len(buf))
    if end_idx <= start_idx:
        return
    buf[start_idx:end_idx] += clip[:end_idx - start_idx] * gain

rng = np.random.default_rng(42)
whoosh_clip, whoosh_pk = make_whoosh(rng)
thump_clip, thump_pk = make_thump(rng)
pop_clip, pop_pk = make_pop(rng)
chime_clip, chime_pk = make_chime()

# Save individual reference SFX WAVs too
for name, clip in [("whoosh", whoosh_clip), ("thump", thump_clip), ("pop", pop_clip), ("chime", chime_clip)]:
    wavfile.write(os.path.join(SFX_DIR, f"{name}.wav"), SR, np.clip(clip * 32767, -32768, 32767).astype(np.int16))

CLIPS = {
    "whoosh": (whoosh_clip, whoosh_pk),
    "thump": (thump_clip, thump_pk),
    "pop": (pop_clip, pop_pk),
    "chime": (chime_clip, chime_pk),
}

for slug, tl in TIMELINES.items():
    total_sec = tl["totalSeconds"]
    lead_in = tl["leadIn"]
    n = int(round(total_sec * SR))

    # 1) Place voiceover cleanly at LEAD_IN
    vo_buf = np.zeros((n, 2), dtype=np.float32)
    vo_clip = load_mp3_as_float(os.path.join(AUDIO_DIR, f"{slug}.mp3"))
    # Slight warm presence EQ on voiceover (gentle high-pass at 85Hz to remove mud)
    bh, ah = signal.butter(2, 85 / (SR / 2), btype="high")
    vo_clip[:, 0] = signal.filtfilt(bh, ah, vo_clip[:, 0])
    vo_clip[:, 1] = signal.filtfilt(bh, ah, vo_clip[:, 1])
    vo_clip /= np.max(np.abs(vo_clip)) + 1e-9
    vo_clip *= 0.88
    place_stereo(vo_buf, vo_clip, lead_in, 0.0, 1.0)

    # 2) Build exact frame-locked SFX stem
    sfx_buf = np.zeros((n, 2), dtype=np.float32)
    for ev in tl["sfx"]:
        clip, pk = CLIPS[ev["type"]]
        place_stereo(sfx_buf, clip, ev["at"], pk, ev["gain"])

    # 3) Build ambient bed + smooth voiceover sidechain ducking (-20 dB under speech, -13 dB in gaps!)
    bed_buf = make_ambient_bed(total_sec, tl["bpm"])
    vo_mono_abs = np.max(np.abs(vo_buf), axis=1)
    # Fast attack, smooth release envelope detector
    win = int(0.06 * SR)
    vo_env = signal.convolve(vo_mono_abs, np.ones(win) / win, mode="same")
    # Smooth sidechain curve: active voice -> gain 0.095 (-20.4 dB), gap -> gain 0.21 (-13.5 dB)
    speech_active = np.clip((vo_env - 0.025) / 0.075, 0.0, 1.0)
    # Smooth transition over 180ms
    sm_win = int(0.18 * SR)
    speech_smooth = signal.convolve(speech_active, np.ones(sm_win) / sm_win, mode="same")
    duck_gain = 0.21 - speech_smooth * (0.21 - 0.095)
    bed_buf *= duck_gain[:, None]

    # 4) Sum stems (VO prominent + crisp frame-locked SFX + ducked bed)
    mix = vo_buf * 1.0 + sfx_buf * 0.44 + bed_buf * 0.85
    # Gentle soft limiter safety before EBU R128 loudnorm
    peak = np.max(np.abs(mix))
    if peak > 0.98:
        mix = mix / peak * 0.96

    raw_mix_path = os.path.join(SFX_DIR, f"{slug}-raw-mix.wav")
    master_wav_path = os.path.join(AUDIO_DIR, f"{slug}-master.wav")
    wavfile.write(raw_mix_path, SR, np.clip(mix * 32767, -32768, 32767).astype(np.int16))

    # 5) EBU R128 loudness normalization (-14 LUFS, TP -1.0 dBTP, LRA 9)
    subprocess.run([
        "ffmpeg", "-y", "-i", raw_mix_path,
        "-af", "loudnorm=I=-14:TP=-1.0:LRA=9:linear=true",
        "-ar", str(SR), "-ac", "2",
        master_wav_path,
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    # Report loudness check
    p = subprocess.run([
        "ffmpeg", "-i", master_wav_path, "-af", "ebur128=peak=true", "-f", "null", "-"
    ], capture_output=True, text=True)
    lufs_line = [ln for ln in p.stderr.splitlines() if "I:" in ln or "Peak:" in ln][-3:]
    print(f"MASTER {slug}: {total_sec:.2f}s ({len(tl['sfx'])} sfx) | " + " | ".join(x.strip() for x in lufs_line))
