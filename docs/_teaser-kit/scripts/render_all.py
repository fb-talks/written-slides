#!/usr/bin/env python3
"""Render every scene of the page (reads window.SC = [[id,start,end],...]) in parallel lanes,
join them with the concat demuxer (no re-encode) and optionally add music.

Usage:
  python3 render_all.py page.html out.mp4 [--only s2,s5] [--lanes 2] [--w 1080 --h 1920]
         [--music track.mp3 --music-offset 0.9 --fade-out 2.5]
"""
import argparse, json, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright

ap = argparse.ArgumentParser()
ap.add_argument('html'); ap.add_argument('output')
ap.add_argument('--only', default=''); ap.add_argument('--lanes', type=int, default=os.cpu_count() or 2)
ap.add_argument('--scenes-dir', default='scenes')
ap.add_argument('--music'); ap.add_argument('--music-offset', type=float, default=0.0)
ap.add_argument('--fade-out', type=float, default=2.5)
ap.add_argument('--w', type=int, default=1920); ap.add_argument('--h', type=int, default=1080)
a = ap.parse_args()
here = os.path.dirname(os.path.abspath(__file__))

with sync_playwright() as p:
    br = p.chromium.launch(); pg = br.new_page()
    pg.goto('file://' + os.path.abspath(a.html)); pg.wait_for_timeout(400)
    SC = pg.evaluate('window.SC'); DUR = pg.evaluate('window.DUR'); br.close()

todo = [s for s in SC if not a.only or s[0] in a.only.split(',')]
# longest first, so lanes finish together
todo.sort(key=lambda s: s[1] - s[2])
def run(s):
    return subprocess.run([sys.executable, os.path.join(here, 'render.py'), a.html, s[0], str(s[1]), str(s[2]),
                           '--out', a.scenes_dir, '--w', str(a.w), '--h', str(a.h)]).returncode
with ThreadPoolExecutor(a.lanes) as ex:
    if any(ex.map(run, todo)): sys.exit('a scene failed')

lst = os.path.join(a.scenes_dir, 'list.txt')
with open(lst, 'w') as f:
    for s in SC: f.write(f"file '{os.path.abspath(os.path.join(a.scenes_dir, s[0] + '.mp4'))}'\n")
silent = a.output if not a.music else a.output.replace('.mp4', '_silent.mp4')
# Re-encode the joined scenes into ONE stream: with -c copy, scenes encoded in different runs
# (e.g. after --only) can freeze some players (QuickTime) at the cut. Also limited-range yuv420p.
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst,
                '-vf', 'scale=out_range=tv,format=yuv420p', '-c:v', 'libx264', '-crf', '16', '-preset', 'medium',
                '-color_range', 'tv', '-r', '30', '-movflags', '+faststart', silent], check=True)
if a.music:
    fo = max(0, DUR - a.fade_out)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', silent, '-ss', str(a.music_offset), '-i', a.music,
                    '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
                    '-af', f'afade=t=in:st=0:d=0.3,afade=t=out:st={fo}:d={a.fade_out}',
                    '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', a.output], check=True)
print('wrote', a.output, f'{DUR:.2f}s')
