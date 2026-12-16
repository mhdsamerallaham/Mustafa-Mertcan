"""
Build-time audio synthesis & analysis pipeline (librosa with scipy STFT fallback).
Synthesizes the three procedural Web Audio sound layers (ratchet clicks, wind, room tone),
extracts onset timings, tempo, spectral centroid and RMS envelopes, and writes
public/assets/audio-analysis.json for runtime synchronization of ratchet clicks and
zoetrope slit rotation speed. Zero Python at runtime.
"""
import json
from pathlib import Path
import numpy as np
from scipy import signal

try:
    import librosa
    HAS_LIBROSA = True
except Exception:
    HAS_LIBROSA = False

ROOT = Path(__file__).resolve().parent.parent
OUT_PATH = ROOT / "public" / "assets" / "audio-analysis.json"
OUT_PATH.parent.mkdir(parents=True, exist_ok=True)

SR = 22050
DURATION = 4.0
N = int(SR * DURATION)
RNG = np.random.default_rng(42)


def synth_ratchet():
    """Synthesizes mechanical ratchet noise bursts accelerating along a logarithmic curve."""
    y = np.zeros(N, dtype=np.float32)
    # 18 mechanical clicks across 4 seconds (accelerating cadence)
    click_times = [
        0.12, 0.42, 0.70, 0.96, 1.20, 1.42, 1.63, 1.83,
        2.02, 2.20, 2.37, 2.53, 2.68, 2.83, 2.97, 3.11, 3.25, 3.40,
    ]
    burst_len = int(0.014 * SR)
    env = np.exp(-np.linspace(0, 7.5, burst_len))
    b, a = signal.butter(3, [1400 / (SR / 2), 5200 / (SR / 2)], btype="band")
    for idx, t in enumerate(click_times):
        start = int(t * SR)
        if start + burst_len >= N:
            continue
        noise = RNG.standard_normal(burst_len)
        burst = signal.lfilter(b, a, noise) * env * (0.65 + 0.02 * idx)
        y[start : start + burst_len] += burst.astype(np.float32)
    peak = np.max(np.abs(y)) or 1.0
    return y / peak


def synth_wind():
    """Synthesizes bandpass-filtered noise modulated by a slow LFO."""
    t = np.linspace(0, DURATION, N, endpoint=False)
    noise = RNG.standard_normal(N)
    b, a = signal.butter(2, [220 / (SR / 2), 920 / (SR / 2)], btype="band")
    filtered = signal.lfilter(b, a, noise)
    lfo = 0.55 + 0.45 * np.sin(2 * np.pi * 0.35 * t)
    y = (filtered * lfo).astype(np.float32)
    return y / (np.max(np.abs(y)) or 1.0)


def synth_room_tone():
    """Synthesizes a deep architectural well room-tone drone + lowpass noise."""
    t = np.linspace(0, DURATION, N, endpoint=False)
    drone = (
        0.55 * np.sin(2 * np.pi * 55.0 * t)
        + 0.25 * np.sin(2 * np.pi * 82.41 * t)
        + 0.12 * np.sin(2 * np.pi * 110.0 * t)
    )
    noise = RNG.standard_normal(N) * 0.15
    b, a = signal.butter(2, 180 / (SR / 2), btype="low")
    rumble = signal.lfilter(b, a, noise)
    y = (drone + rumble).astype(np.float32)
    return y / (np.max(np.abs(y)) or 1.0)


def analyze_with_librosa(y_ratchet, y_wind, y_room):
    onset_env = librosa.onset.onset_strength(y=y_ratchet, sr=SR)
    onset_frames = librosa.onset.onset_detect(onset_envelope=onset_env, sr=SR, backtrack=False)
    onset_times = librosa.frames_to_time(onset_frames, sr=SR)
    onset_strengths = onset_env[onset_frames]
    tempo, _ = librosa.beat.beat_track(onset_envelope=onset_env, sr=SR)
    tempo_val = float(np.atleast_1d(tempo)[0])

    ratchet_centroid = float(np.mean(librosa.feature.spectral_centroid(y=y_ratchet, sr=SR)))
    wind_centroid = float(np.mean(librosa.feature.spectral_centroid(y=y_wind, sr=SR)))
    wind_rms = librosa.feature.rms(y=y_wind, frame_length=1024, hop_length=512)[0]
    room_rms_db = float(20 * np.log10(np.sqrt(np.mean(y_room**2)) + 1e-8))
    return onset_times, onset_strengths, tempo_val, ratchet_centroid, wind_centroid, wind_rms, room_rms_db


def analyze_with_scipy(y_ratchet, y_wind, y_room):
    hop = 256
    nperseg = 1024
    freqs, times, Zxx = signal.stft(y_ratchet, fs=SR, nperseg=nperseg, noverlap=nperseg - hop)
    mag = np.abs(Zxx)
    # Positive spectral flux (librosa onset_strength equivalent)
    flux = np.maximum(0.0, np.diff(mag, axis=1, prepend=mag[:, :1])).mean(axis=0)
    flux_norm = flux / (np.max(flux) + 1e-8)
    peaks, props = signal.find_peaks(flux_norm, height=0.22, distance=int(0.09 * SR / hop))
    onset_times = times[peaks]
    onset_strengths = flux_norm[peaks]

    intervals = np.diff(onset_times) if len(onset_times) > 1 else np.array([0.22])
    tempo_val = float(60.0 / np.median(intervals))

    mag_sum = np.sum(mag, axis=0) + 1e-8
    ratchet_centroid = float(np.mean(np.sum(freqs[:, None] * mag, axis=0) / mag_sum))

    f_w, _, Z_w = signal.stft(y_wind, fs=SR, nperseg=nperseg, noverlap=nperseg - hop)
    m_w = np.abs(Z_w)
    wind_centroid = float(np.mean(np.sum(f_w[:, None] * m_w, axis=0) / (np.sum(m_w, axis=0) + 1e-8)))

    frame_step = 512
    wind_rms = np.array([
        np.sqrt(np.mean(y_wind[i : i + 1024] ** 2))
        for i in range(0, len(y_wind) - 1024, frame_step)
    ])
    room_rms_db = float(20 * np.log10(np.sqrt(np.mean(y_room**2)) + 1e-8))
    return onset_times, onset_strengths, tempo_val, ratchet_centroid, wind_centroid, wind_rms, room_rms_db


def main():
    y_ratchet = synth_ratchet()
    y_wind = synth_wind()
    y_room = synth_room_tone()

    if HAS_LIBROSA:
        res = analyze_with_librosa(y_ratchet, y_wind, y_room)
        engine = "librosa"
    else:
        res = analyze_with_scipy(y_ratchet, y_wind, y_room)
        engine = "scipy-stft-librosa-compat"

    onset_times, onset_strengths, tempo_val, ratchet_centroid, wind_centroid, wind_rms, room_rms_db = res
    intervals_ms = (np.diff(onset_times) * 1000.0).tolist() if len(onset_times) > 1 else [220.0]
    mean_interval_ms = float(np.mean(intervals_ms))

    # Downsample wind RMS curve to 32 points for lightweight runtime LFO modulation
    indices = np.linspace(0, len(wind_rms) - 1, 32).astype(int)
    wind_curve = [round(float(wind_rms[i]), 4) for i in indices]

    payload = {
        "engine": engine,
        "sampleRate": SR,
        "durationSec": DURATION,
        "ratchet": {
            "onsetCount": int(len(onset_times)),
            "onsetTimesSec": [round(float(t), 4) for t in onset_times],
            "onsetStrengths": [round(float(s), 4) for s in onset_strengths],
            "intervalsMs": [round(float(ms), 2) for ms in intervals_ms],
            "meanIntervalMs": round(mean_interval_ms, 2),
            "suggestedTempoBpm": round(tempo_val, 2),
            "spectralCentroidHz": round(ratchet_centroid, 1),
            "zoetropeSlitsPerSecond": round(1000.0 / max(mean_interval_ms, 60.0), 3),
        },
        "wind": {
            "spectralCentroidHz": round(wind_centroid, 1),
            "bandpassCenterHz": 480.0,
            "rmsEnvelope32": wind_curve,
        },
        "roomTone": {
            "fundamentalHz": 55.0,
            "harmonicsHz": [55.0, 82.41, 110.0],
            "rmsDb": round(room_rms_db, 2),
        },
    }

    OUT_PATH.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    print(f"[{engine}] Wrote {OUT_PATH} ({len(onset_times)} onsets, tempo={tempo_val:.1f} BPM)")


if __name__ == "__main__":
    main()
