#!/usr/bin/env python3
"""Snapshot single frames of the timeline page at given times + a contact sheet, to check
layout before a full render.

Usage: python3 shoot.py page.html outdir 1.2 3.6 7.5 ... [--w 1080 --h 1920]
"""
import os, sys
from playwright.sync_api import sync_playwright
from PIL import Image

args = sys.argv[1:]; W, H = 1920, 1080
if '--w' in args: i = args.index('--w'); W = int(args[i + 1]); del args[i:i + 2]
if '--h' in args: i = args.index('--h'); H = int(args[i + 1]); del args[i:i + 2]
html, out, ts = args[0], args[1], [float(x) for x in args[2:]]
os.makedirs(out, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': W, 'height': H})
    pg.on('pageerror', lambda e: print('PAGE ERROR', e))
    pg.goto('file://' + os.path.abspath(html)); pg.wait_for_timeout(500)
    files = []
    for t in ts:
        pg.evaluate(f'seek({t})'); f = f'{out}/t_{t:06.2f}.jpg'
        pg.screenshot(path=f, type='jpeg', quality=80); files.append(f)
    b.close()
tw, th = W // 2, H // 2; cols = 3 if W > H else 5; rows = (len(files) + cols - 1) // cols
sheet = Image.new('RGB', (tw * cols, th * rows))
for i, f in enumerate(files):
    sheet.paste(Image.open(f).resize((tw, th)), ((i % cols) * tw, (i // cols) * th))
sheet.save(f'{out}/_sheet.jpg', quality=85); print('sheet:', f'{out}/_sheet.jpg')
