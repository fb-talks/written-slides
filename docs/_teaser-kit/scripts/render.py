#!/usr/bin/env python3
"""Render one scene (time range) of a timeline HTML page to an MP4.

The page must expose window.seek(t) that draws the frame at time t (seconds).

Usage:
  python3 render.py <page.html> <scene_name> <start_s> <end_s> [--out scenes] [--fps 30]
"""
import argparse, os, subprocess
from playwright.sync_api import sync_playwright

ap = argparse.ArgumentParser()
ap.add_argument('html'); ap.add_argument('name')
ap.add_argument('start', type=float); ap.add_argument('end', type=float)
ap.add_argument('--out', default='scenes'); ap.add_argument('--fps', type=int, default=30)
ap.add_argument('--w', type=int, default=1920); ap.add_argument('--h', type=int, default=1080)
a = ap.parse_args()

os.makedirs(a.out, exist_ok=True)
fa, fb = round(a.start * a.fps), round(a.end * a.fps)
out = os.path.join(a.out, f'{a.name}.mp4'); tmp = os.path.join(a.out, f'{a.name}.tmp.mp4')
ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'image2pipe', '-framerate', str(a.fps),
                       '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast',
                       '-pix_fmt', 'yuv420p', '-r', str(a.fps), tmp], stdin=subprocess.PIPE)
with sync_playwright() as p:
    br = p.chromium.launch(); pg = br.new_page(viewport={'width': a.w, 'height': a.h})
    pg.on('pageerror', lambda e: print('PAGE ERROR', e))
    pg.goto('file://' + os.path.abspath(a.html)); pg.wait_for_timeout(600)
    for f in range(fa, fb):
        pg.evaluate(f'seek({f / a.fps})')
        ff.stdin.write(pg.screenshot(type='jpeg', quality=92))
    br.close()
ff.stdin.close()
if ff.wait() == 0:
    os.replace(tmp, out)  # rename only on success: a killed render never looks finished
    print('done', a.name, fb - fa, 'frames')
