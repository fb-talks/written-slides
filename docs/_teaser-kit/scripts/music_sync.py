#!/usr/bin/env python3
"""Find tempo, beats and the energy 'drop' of a music track, to line up scene cuts.

Usage: python3 music_sync.py track.mp3 [--zoom 10 20]
Tip: if the drop is at D seconds in the track and you want it on the video at V seconds,
use --music-offset (D - V) in render_all.py. Cuts every 2 or 3 beats feel 'on the music'.
"""
import argparse
import librosa, numpy as np

ap = argparse.ArgumentParser(); ap.add_argument('track')
ap.add_argument('--zoom', nargs=2, type=float, help='print fine RMS between these seconds')
a = ap.parse_args()
y, sr = librosa.load(a.track, sr=22050, mono=True)
tempo, beats = librosa.beat.beat_track(y=y, sr=sr); bt = librosa.frames_to_time(beats, sr=sr)
t = float(np.atleast_1d(tempo)[0])
print(f'duration {len(y)/sr:.1f}s  tempo {t:.1f} BPM  beat {60/t:.3f}s')
print('first beats', np.round(bt[:8], 2))
r = librosa.feature.rms(y=y, hop_length=sr // 2)[0]
print('energy per 2s:', ' '.join(f'{i*2}:{v:.2f}' for i, v in enumerate(r[: len(r)//4*4].reshape(-1, 4).mean(1))))
if a.zoom:
    rf = librosa.feature.rms(y=y, hop_length=int(sr * .05))[0]
    for s in np.arange(a.zoom[0], a.zoom[1], .25):
        v = rf[int(s / .05): int(s / .05) + 5].mean(); print(f'{s:6.2f} {v:.3f} ' + '#' * int(v * 100))
