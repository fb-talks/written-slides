#!/usr/bin/env python3
"""Builds teaser_9x16.html (1080×1920) from teaser.html (1920×1080): same scenes, timing and music,
re-laid out for vertical (stacked titles, narrower centred cards, scaled diagram).
Run it again after every change to teaser.html, then render with --w 1080 --h 1920.

Usage: python3 make_9x16.py   (from this folder)
"""
import pathlib, sys

here = pathlib.Path(__file__).parent
src = (here / 'teaser.html').read_text()

CSS = """
/* ===== 9:16 overrides (make_9x16.py) ===== */
body{width:1080px;height:1920px}
#wipe,#wipe2{top:-340px!important;height:2600px!important}
/* s1 hook */
#s1>.abs:first-child{left:70px!important;top:330px!important;width:940px!important}
#s1l1,#s1l2{font-size:100px!important;white-space:normal!important}
#s1bar{top:600px!important;width:940px!important;gap:20px!important}
#s1essay{left:70px!important;right:auto!important;top:1300px!important;width:940px!important}
/* s2 aha */
#s2card{left:60px!important;top:300px!important;width:960px!important;height:600px!important;padding:50px 56px!important}
#s2>.abs:last-child{left:70px!important;top:1010px!important;width:940px!important}
/* s0 course title: logo on top, the title below */
#s0logo{left:190px!important;top:300px!important}
#s0>.abs:last-child{left:110px!important;top:1120px!important;width:900px!important}
/* s3 title */
#s3t1,#s3t2{font-size:150px!important}
#s3sub{font-size:36px!important}
#s3rays{left:-460px!important;top:-40px!important}
/* s4 montage */
#s4stage .card{left:40px!important;top:640px!important;width:1000px!important;height:563px!important}
#s4stage .chip{font-size:32px!important;padding:12px 22px!important;gap:12px!important}
#s4stage .chip b{font-size:28px!important}
#s4bgword{top:330px!important}
#s4count{right:60px!important;bottom:580px!important}
#s4wall{left:-760px!important;top:240px!important}
#s4txt{left:70px!important;right:70px!important;bottom:300px!important;font-size:92px!important}
/* s5 numbers */
#s5stats{left:70px!important;right:70px!important;top:250px!important;grid-template-columns:1fr!important;gap:26px!important}
#s5stats .w{font-size:190px!important}
#s5stats [id^=sl]{font-size:38px!important}
#s5line{left:70px!important;top:1130px!important}
#s5pills{left:70px!important;top:1190px!important;width:940px!important;flex-wrap:wrap!important;gap:20px!important}
#s5cap{left:70px!important;top:1450px!important;width:940px!important}
/* s5b diagram + demos */
#ip1>.abs:first-child,#ip2>.abs:first-child{left:70px!important;top:330px!important;width:940px!important}
#i1t,#i2t{font-size:72px!important}
/* s6 tagline */
#s6l1,#s6l2{font-size:108px!important}
/* s7 site + logo + CTA */
#s7logo{width:1080px!important;height:1920px!important}
#s7win{left:40px!important;top:420px!important;width:1000px!important;height:1000px!important}
#s7site{width:1000px!important}
#s7m{left:395px!important;top:560px!important}
#s7shadow{left:420px!important;top:930px!important}
#s7wm{left:197px!important;top:1000px!important}
#s7cta{top:1400px!important;padding:0 50px!important;text-align:center}
#s7c1{font-size:38px!important}
#s7c2{flex-wrap:wrap!important;justify-content:center!important}
"""

R = [
    ('</style>', CSS + '</style>'),
    # s1 underline: container moved to (70, 330)
    ("dr.left-160)+'px';", "dr.left-70)+'px';"),
    ("dr.bottom-250+2)+'px';", "dr.bottom-330+2)+'px';"),
    # s4 montage cards are positioned above with !important; nothing to patch in JS
    # s5 line width
    ('(1620*eoX(P(lt,.9,1.7)', '(940*eoX(P(lt,.9,1.7)'),
    # s5b: the 1920-wide diagram goes in a scaled wrapper (0.6), title stays outside
    ('<svg id="isvg"', '<div id="ip1s" class="abs" style="left:0;top:0;width:1920px;height:1080px;transform-origin:0 0;transform:translate(-50px,640px) scale(.6)">\n    <svg id="isvg"'),
    ('">no</div>\n  </div>\n  <div id="ip2"', '">no</div>\n    </div>\n  </div>\n  <div id="ip2"'),
    # demo cards: 2 columns × 3 rows
    ('left:${150+(i%3)*550}px;top:${290+Math.floor(i/3)*330}px;width:520px;height:293px',
     'left:${70+(i%2)*480}px;top:${560+Math.floor(i/2)*290}px;width:460px;height:259px'),
    # s7 site scroll for a 1000-wide, 942-tall viewport
    ('2000*1400/1512-850', '2000*1000/1512-940'),
    # s7 burst around the mascot's feet
    ('1370+Math.cos(a)*d', '540+Math.cos(a)*d'),
    ('560+Math.sin(a)*d*.6-bx*60', '900+Math.sin(a)*d*.6-bx*60'),
    # background glows
    ('500+Math.sin(t*.6)*260,700+Math.cos(t*.5)*120', '300+Math.sin(t*.6)*200,1300+Math.cos(t*.5)*200'),
    ('1500+Math.cos(t*.45)*240,350+Math.sin(t*.7)*120', '800+Math.cos(t*.45)*200,600+Math.sin(t*.7)*160'),
    ('960+Math.sin(t*.3)*400,540', '540+Math.sin(t*.3)*300,960'),
]
for a, b in R:
    n = src.count(a)
    if n != 1:
        sys.exit(f'make_9x16: expected 1 match, found {n}: {a[:80]}')
    src = src.replace(a, b)
(here / 'teaser_9x16.html').write_text(src)
print('wrote teaser_9x16.html')
