#!/usr/bin/env python3
"""Split a transparent logo PNG into animatable layers.

- mascot.png  : every connected shape whose bbox starts at x >= --mascot-x
- wordmark.png: the rest
- learn.png / by.png / doing.png : the wordmark split by colour (yellow vs white) and by
  component ids for the white part (print the ids with --list, then pass --by-ids).
All word layers keep the wordmark canvas size, so stacked they line up perfectly.

Usage:
  python3 split_logo.py logo.png out/ --mascot-x 1880 --list
  python3 split_logo.py logo.png out/ --mascot-x 1880 --by-ids 1,3
"""
import argparse, os
import numpy as np
from PIL import Image
from scipy import ndimage

ap = argparse.ArgumentParser()
ap.add_argument('logo'); ap.add_argument('out')
ap.add_argument('--mascot-x', type=int, required=True)
ap.add_argument('--by-ids', default=''); ap.add_argument('--list', action='store_true')
a = ap.parse_args(); os.makedirs(a.out, exist_ok=True)

arr = np.array(Image.open(a.logo).convert('RGBA')); al = arr[:, :, 3] > 0
lab, n = ndimage.label(al); objs = ndimage.find_objects(lab)
mm = np.zeros(al.shape, bool)
for i, o in enumerate(objs):
    if o[1].start >= a.mascot_x: mm |= lab == i + 1
def save(mask, name, crop=True):
    o = arr.copy(); o[~mask, 3] = 0; im = Image.fromarray(o)
    if crop: im = im.crop(im.getbbox())
    im.save(os.path.join(a.out, name)); return im
save(mm, 'mascot.png'); wm = save(al & ~mm, 'wordmark.png')

w = np.array(wm); wal = w[:, :, 3] > 0
yel = (w[:, :, 0] > 180) & (w[:, :, 1] > 140) & (w[:, :, 2] < 120) & wal
wl, wn = ndimage.label(wal & ~yel)
if a.list:
    for i, o in enumerate(ndimage.find_objects(wl)):
        sz = (wl == i + 1).sum()
        if sz > 500: print('id', i + 1, 'px', sz, 'x', o[1].start, o[1].stop, 'y', o[0].start, o[0].stop)
if a.by_ids:
    ids = [int(x) for x in a.by_ids.split(',')]
    groups = {'learn': yel, 'by': np.isin(wl, ids), 'doing': (wl > 0) & ~np.isin(wl, ids)}
    dist = np.stack([ndimage.distance_transform_edt(~m) for m in groups.values()])
    near = np.argmin(dist, 0)  # anti-aliased edge pixels go to the nearest layer
    for k, key in enumerate(groups):
        o = w.copy(); o[(near != k) | ~wal, 3] = 0; Image.fromarray(o).save(os.path.join(a.out, key + '.png'))
print('ok')
