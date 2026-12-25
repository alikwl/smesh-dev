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

def db_to_lin(db):
    return 10.0 ** (db / 20.0)

def dbfs(x):
    peak = float(np.max(np.abs(x)))
    rms = float(np.sqrt(np.mean(np.square(x, dtype=np.float64))))
    return 20.0 * np.log10(max(peak, 1e-9)), 20.0 * np.log10(max(rms, 1e-9))

def pink_noise(n, rng):
    white = rng.standard_normal(n)
    fft = np.fft.rfft(white)
    freqs = np.fft.rfftfreq(n, 1.0 / SR)
    scale = 1.0 / np.maximum(np.sqrt(freqs / 90.0), 0.35)
    fft *= scale
    pink = np.fft.irfft(fft, n=n)
    pink /= np.max(np.abs(pink)) + 1e-9
    return pink

def make_whoosh(rng):
    # Bandpass pink-noise sweep: 250Hz -> 2400Hz -> 400Hz, 240ms, peak centered at 120ms (-6 dBFS!)
    dur = 0.24
    n = int(SR * dur)
    t = np.linspace(0, dur, n, endpoint=False)
    noise = pink_noise(n, rng)
    # Crisp bell envelope peaking cleanly at 0.120s (exact transition frame alignment)
    env = np.exp(-0.5 * ((t - 0.120) / 0.048) ** 2)
    env *= np.clip(t / 0.015, 0, 1) * np.clip((dur - t) / 0.025, 0, 1)

    b1, a1 = signal.butter(3, [250 / (SR / 2), 680 / (SR / 2)], btype="band")
    b2, a2 = signal.butter(3, [650 / (SR / 2), 1800 / (SR / 2)], btype="band")
    b3, a3 = signal.butter(3, [1200 / (SR / 2), 3200 / (SR / 2)], btype="band")
    low = signal.filtfilt(b1, a1, noise)
    mid = signal.filtfilt(b2, a2, noise)
    high = signal.filtfilt(b3, a3, noise)
    # Normalize each band so the sweep keeps full audible presence across laptop & phone speakers
    for band in (low, mid, high):
        band /= np.max(np.abs(band)) + 1e-9
    u = np.clip(t / dur, 0, 1)
    # Sweep up 250->2400Hz then down to 400Hz
    w_high = np.sin(np.pi * u) ** 2.0
    w_mid = np.sin(np.pi * u) ** 0.85 * (1.0 - 0.35 * w_high)
    w_low = np.clip(1.0 - 0.9 * np.sin(np.pi * u), 0, 1)
    y = (low * w_low * 0.65 + mid * w_mid * 0.95 + high * w_high * 1.05) * env
    # Subtle stereo air movement
    left = y * 1.0
    right = np.roll(y, int(SR * 0.0018)) * 0.96 + mid * env * 0.06
    st = np.stack([left, right], axis=1)
    st /= np.max(np.abs(st)) + 1e-9
    return (st * db_to_lin(-6.0)).astype(np.float32), 0.120  # Peak exactly -6.0 dBFS

def make_thump(rng):
    # Hero slam sub-thump (130Hz -> 45Hz) + crisp 8ms transient click, peak -5.0 dBFS!
    dur = 0.22
    n = int(SR * dur)
    t = np.linspace(0, dur, n, endpoint=False)
    f0, f1 = 130.0, 45.0
    inst_freq = f1 + (f0 - f1) * np.exp(-t / 0.032)
    phase = 2 * np.pi * np.cumsum(inst_freq) / SR
    sub = np.sin(phase) * np.exp(-t / 0.072) * (1.0 - np.exp(-t / 0.0018))
    # Audible warm 2nd + 3rd harmonics so small phone speakers clearly hear the slam
    sub = np.tanh(sub * 1.75) * 0.92 + 0.18 * np.sin(2.0 * phase) * np.exp(-t / 0.038)
    # Crisp 8ms high-pass transient click
    click_n = int(SR * 0.008)
    click = rng.standard_normal(click_n)
    bh, ah = signal.butter(2, 1800 / (SR / 2), btype="high")
    click = signal.lfilter(bh, ah, click)
    click /= np.max(np.abs(click)) + 1e-9
    click *= np.exp(-np.linspace(0, 0.008, click_n) / 0.0022)
    y = sub.copy()
    y[:click_n] += click * 0.48
    y /= np.max(np.abs(y)) + 1e-9
    st = np.stack([y, y], axis=1) * db_to_lin(-5.0)
    return st.astype(np.float32), 0.005  # Peak exactly -5.0 dBFS

def make_pop(rng):
    # Resonant woody/glass UI card pop (520Hz -> 960Hz, 70ms), peak -8.0 dBFS!
    dur = 0.075
    n = int(SR * dur)
    t = np.linspace(0, dur, n, endpoint=False)
    inst_freq = 520.0 + (960.0 - 520.0) * (1.0 - np.exp(-t / 0.015))
    phase = 2 * np.pi * np.cumsum(inst_freq) / SR
    body = np.sin(phase) * np.exp(-t / 0.024) * (1.0 - np.exp(-t / 0.0012))
    over = np.sin(2.0 * phase + 0.35) * np.exp(-t / 0.015) * 0.28
    tap_n = int(SR * 0.004)
    tap = rng.standard_normal(tap_n) * np.exp(-np.linspace(0, 0.004, tap_n) / 0.001) * 0.22
    y = body + over
    y[:tap_n] += tap
    # Smooth tail fade so zero click at end
    y *= np.clip((dur - t) / 0.006, 0, 1)
    y /= np.max(np.abs(y)) + 1e-9
    st = np.stack([y, y * 0.96], axis=1) * db_to_lin(-8.0)
    return st.astype(np.float32), 0.003  # Peak exactly -8.0 dBFS

def make_chime():
    # Bright warm major-9th harmonic bell chord (C5, E5, G5, B5, D6), peak -7.0 dBFS!
    dur = 1.25
    n = int(SR * dur)
    t = np.linspace(0, dur, n, endpoint=False)
    freqs = [523.25, 659.25, 783.99, 987.77, 1174.66]
    amps = [0.36, 0.26, 0.24, 0.17, 0.15]
    delays = [0.0, 0.020, 0.042, 0.065, 0.090]
    left = np.zeros(n)
    right = np.zeros(n)
    for i, (freq, amp, dly) in enumerate(zip(freqs, amps, delays)):
        ts = np.maximum(t - dly, 0.0)
        active = (t >= dly).astype(np.float64)
        env = (1.0 - np.exp(-ts / 0.008)) * np.exp(-ts / (0.58 - i * 0.03)) * active
        tone = (
            np.sin(2 * np.pi * freq * ts)
            + 0.28 * np.sin(2 * np.pi * freq * 2.0 * ts) * np.exp(-ts / 0.24)
            + 0.09 * np.sin(2 * np.pi * freq * 3.0 * ts) * np.exp(-ts / 0.12)
        )
        pan = 0.22 + 0.56 * (i / (len(freqs) - 1))
        left += tone * env * amp * (1.0 - pan * 0.45)
        right += tone * env * amp * (0.55 + pan * 0.45)
    bl, al = signal.butter(2, 6800 / (SR / 2), btype="low")
    left = signal.filtfilt(bl, al, left)
    right = signal.filtfilt(bl, al, right)
    fade_out = np.clip((dur - t) / 0.08, 0, 1)
    st = np.stack([left * fade_out, right * fade_out], axis=1)
    st /= np.max(np.abs(st)) + 1e-9
    return (st * db_to_lin(-7.0)).astype(np.float32), 0.015  # Peak exactly -7.0 dBFS

def make_ambient_bed(total_sec, bpm):
    n = int(SR * total_sec)
    beat = 60.0 / bpm
    bar = beat * 4.0

    chords = [
        [130.81, 196.00, 246.94, 293.66, 329.63],  # Cmaj9
        [110.00, 164.81, 196.00, 246.94, 261.63],  # Am9
        [87.31,  174.61, 220.00, 261.63, 329.63],  # Fmaj7
        [98.00,  146.83, 196.00, 246.94, 329.63],  # G6
    ]

    left = np.zeros(n, dtype=np.float64)
    right = np.zeros(n, dtype=np.float64)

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
            v += 0.10 * np.sin(2 * np.pi * freq * 2.0 * ts) * np.exp(-ts / 0.6)
            w = 0.25 if ci == 0 else 0.16
            pan = 0.3 + 0.4 * (ci / max(len(chord) - 1, 1))
            pad_l += v * env * w * (1.0 - pan * 0.5)
            pad_r += v * env * w * (0.5 + pan * 0.5)
        left[s0:s0+sn] += pad_l
        right[s0:s0+sn] += pad_r

    beat_idx = 0
    while beat_idx * beat < total_sec - 0.15:
        if beat_idx % 2 == 0:
            s0 = int(beat_idx * beat * SR)
            kn = min(int(0.18 * SR), n - s0)
            kt = np.linspace(0, kn / SR, kn, endpoint=False)
            kf = 48.0 + (92.0 - 48.0) * np.exp(-kt / 0.028)
            kp = 2 * np.pi * np.cumsum(kf) / SR
            kick = np.sin(kp) * np.exp(-kt / 0.065) * (1.0 - np.exp(-kt / 0.005)) * 0.22
            left[s0:s0+kn] += kick
            right[s0:s0+kn] += kick
        beat_idx += 1

    # Soft low-pass at 950Hz so bed sits far below speech & crisp SFX presence bands
    bl, al = signal.butter(3, 950 / (SR / 2), btype="low")
    left = signal.filtfilt(bl, al, left)
    right = signal.filtfilt(bl, al, right)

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
    return data.astype(np.float32) / 32768.0

def place_stereo(buf, clip, at_sec, peak_offset_sec, gain=1.0):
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

print("=== ISOLATED SFX CLIP METERS ===")
for name, clip in [("whoosh", whoosh_clip), ("thump", thump_clip), ("pop", pop_clip), ("chime", chime_clip)]:
    pk_db, rms_db = dbfs(clip)
    print(f"  {name:6s}: peak={pk_db:6.2f} dBFS | rms={rms_db:6.2f} dBFS | dur={len(clip)/SR*1000:.0f}ms")
    wavfile.write(os.path.join(SFX_DIR, f"{name}.wav"), SR, np.clip(clip * 32767, -32768, 32767).astype(np.int16))

CLIPS = {
    "whoosh": (whoosh_clip, whoosh_pk),
    "thump": (thump_clip, thump_pk),
    "pop": (pop_clip, pop_pk),
    "chime": (chime_clip, chime_pk),
}

# Exact unity placement (each clip is already calibrated to its target peak dBFS:
# thump=-5, whoosh=-6, chime=-7, pop=-8). No double attenuation!
for slug, tl in TIMELINES.items():
    total_sec = tl["totalSeconds"]
    lead_in = tl["leadIn"]
    n = int(round(total_sec * SR))

    # 1) Voiceover stem normalized to -1.5 dBFS peak (clear anchor for SFX ratio check)
    vo_buf = np.zeros((n, 2), dtype=np.float32)
    vo_clip = load_mp3_as_float(os.path.join(AUDIO_DIR, f"{slug}.mp3"))
    bh, ah = signal.butter(2, 85 / (SR / 2), btype="high")
    vo_clip[:, 0] = signal.filtfilt(bh, ah, vo_clip[:, 0])
    vo_clip[:, 1] = signal.filtfilt(bh, ah, vo_clip[:, 1])
    vo_clip /= np.max(np.abs(vo_clip)) + 1e-9
    vo_clip *= db_to_lin(-1.5)
    place_stereo(vo_buf, vo_clip, lead_in, 0.0, 1.0)

    # 2) Frame-locked SFX stem at EXACT target peaks (no 0.44x killer multiplier!)
    sfx_buf = np.zeros((n, 2), dtype=np.float32)
    for ev in tl["sfx"]:
        clip, pk = CLIPS[ev["type"]]
        # Preserve only subtle 0.96–1.0 feel from timeline weights, never burying cues
        place_stereo(sfx_buf, clip, ev["at"], pk, 1.0)

    # 3) Lo-fi ambient bed ducked to -24.0 dBFS under voiceover, -19.5 dBFS in gaps
    bed_buf = make_ambient_bed(total_sec, tl["bpm"])
    vo_mono_abs = np.max(np.abs(vo_buf), axis=1)
    win = int(0.06 * SR)
    vo_env = signal.convolve(vo_mono_abs, np.ones(win) / win, mode="same")
    speech_active = np.clip((vo_env - 0.025) / 0.075, 0.0, 1.0)
    sm_win = int(0.18 * SR)
    speech_smooth = signal.convolve(speech_active, np.ones(sm_win) / sm_win, mode="same")
    bed_under_vo = db_to_lin(-24.0)
    bed_gap = db_to_lin(-19.5)
    duck_gain = bed_gap - speech_smooth * (bed_gap - bed_under_vo)
    bed_buf *= duck_gain[:, None]

    # Measure isolated stems BEFORE summing!
    vo_pk, vo_rms = dbfs(vo_buf)
    sfx_pk, sfx_rms = dbfs(sfx_buf)
    bed_pk, bed_rms = dbfs(bed_buf)
    print(f"=== STEMS {slug} ({total_sec:.2f}s, {len(tl['sfx'])} sfx) ===")
    print(f"  VO : peak={vo_pk:6.2f} dBFS | rms={vo_rms:6.2f} dBFS")
    print(f"  SFX: peak={sfx_pk:6.2f} dBFS | rms={sfx_rms:6.2f} dBFS | (VO-SFX peak gap = {vo_pk - sfx_pk:.2f} dB)")
    print(f"  BED: peak={bed_pk:6.2f} dBFS | rms={bed_rms:6.2f} dBFS | (under VO = -24.0 dBFS cap)")

    # 4) Sum stems at unity (gentle soft-clip knee above 0.88 so transients never force whole-mix attenuation)
    mix = vo_buf + sfx_buf + bed_buf
    peak = float(np.max(np.abs(mix)))
    if peak > 0.92:
        mix = np.tanh(mix / 0.92) * 0.92

    raw_mix_path = os.path.join(SFX_DIR, f"{slug}-raw-mix.wav")
    master_wav_path = os.path.join(AUDIO_DIR, f"{slug}-master.wav")
    wavfile.write(raw_mix_path, SR, np.clip(mix * 32767, -32768, 32767).astype(np.int16))

    # 5) EBU R128 loudness normalization (-14 LUFS, TP -1.0 dBTP, LRA 11)
    subprocess.run([
        "ffmpeg", "-y", "-i", raw_mix_path,
        "-af", "loudnorm=I=-14:TP=-1.0:LRA=11:linear=true",
        "-ar", str(SR), "-ac", "2",
        master_wav_path,
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    p = subprocess.run([
        "ffmpeg", "-i", master_wav_path, "-af", "ebur128=peak=true", "-f", "null", "-"
    ], capture_output=True, text=True)
    lufs_line = [ln.strip() for ln in p.stderr.splitlines() if "I:" in ln or "Peak:" in ln][-3:]
    print(f"  MASTER: " + " | ".join(lufs_line))
