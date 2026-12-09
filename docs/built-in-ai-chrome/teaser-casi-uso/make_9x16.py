#!/usr/bin/env python3
"""Builds teaser_9x16.html (1080×1920) from teaser.html (1920×1080): same scenes, timing and music,
re-laid out for vertical: the app on top (scaled with the CSS `scale` property, so the JS transforms still work),
the caption and the APIs below it.
Run it again after every change to teaser.html, then render with --w 1080 --h 1920.

Usage: python3 make_9x16.py   (from this folder)
"""
import pathlib, sys

here = pathlib.Path(__file__).parent
src = (here / 'teaser.html').read_text()

# the apps: 1180×780 at (110,170) become 0.85× at (38,420)
K, AX, AY = .85, 38, 420
TX, TY = AX - 110 * K, AY - 170 * K

CSS = f"""
/* ===== 9:16 overrides (make_9x16.py) ===== */
body{{width:1080px;height:1920px}}
#wipe,#wipe2{{top:-340px!important;height:2600px!important}}
/* s0 course title: logo on top, the title below */
#s0logo{{left:190px!important;top:300px!important}}
#s0>.abs:last-child{{left:110px!important;top:1120px!important;width:900px!important}}
/* s1 hook */
#s1>.abs:first-child{{left:70px!important;top:640px!important;width:940px!important}}
#s1l1,#s1l2{{font-size:104px!important;white-space:normal!important}}
#s1pills{{flex-wrap:wrap}}
/* use-case scenes */
.app{{left:{AX}px!important;top:{AY}px!important;scale:{K};transform-origin:0 0}}
.label{{right:50px!important;top:{AY - 120}px!important;font-size:40px!important}}
.side{{left:70px!important;top:{AY + 780 * K + 90:.0f}px!important;width:940px!important}}
.cap{{font-size:92px!important}}
.apis{{flex-direction:row!important;flex-wrap:wrap;margin-top:50px!important}}
.api{{font-size:30px!important}}
#s3arrow{{transform-origin:0 0;transform:translate({TX:.1f}px,{TY:.1f}px) scale({K})}}
/* s7 offline */
#s7cards{{left:60px!important;right:60px!important;top:380px!important;grid-template-columns:repeat(3,1fr)!important;gap:20px!important}}
#s7wifi{{left:70px!important;top:910px!important}}
#s7h{{left:70px!important;right:60px!important;top:1010px!important;font-size:100px!important}}
#s7stats{{left:70px!important;top:1570px!important;gap:56px!important}}
#s7stats>div>div:first-child{{font-size:76px!important}}
/* s8 logo + CTA */
#s8logo{{width:1080px!important;height:1920px!important}}
#s8m{{left:395px!important;top:560px!important}}
#s8shadow{{left:420px!important;top:930px!important}}
#s8wm{{left:197px!important;top:1000px!important}}
#s8cta{{top:1400px!important;padding:0 50px!important;text-align:center}}
#s8c1{{font-size:38px!important}}
#s8c2{{flex-wrap:wrap!important;justify-content:center!important}}
"""

R = [
    ('</style>', CSS + '</style>'),
    # burst around the mascot's feet
    ('1370+Math.cos(a)*d', '540+Math.cos(a)*d'),
    ('560+Math.sin(a)*d*.6-bx*60', '900+Math.sin(a)*d*.6-bx*60'),
    # background glows: centred on the narrow frame
    ('500+Math.sin(t*.6)*260,700+Math.cos(t*.5)*120,700', '300+Math.sin(t*.6)*200,1300+Math.cos(t*.5)*160,700'),
    ('1500+Math.cos(t*.45)*240,350+Math.sin(t*.7)*120,650', '800+Math.cos(t*.45)*200,500+Math.sin(t*.7)*160,650'),
    ('960+Math.sin(t*.3)*400,540,500', '540+Math.sin(t*.3)*250,960,500'),
]
out = src
for a, b in R:
    if a not in out:
        sys.exit(f'not found: {a[:60]}')
    out = out.replace(a, b)
(here / 'teaser_9x16.html').write_text(out)
print('wrote teaser_9x16.html')
