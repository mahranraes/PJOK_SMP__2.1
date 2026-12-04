"""Membuat ikon vektor olahraga (digambar ulang dari icon.svg) -> semua ukuran PNG.
Jalankan: python3 resources/make_icons.py  (butuh Pillow)"""
import os, base64, io
from PIL import Image, ImageDraw

S = 4            # supersampling
B = 432          # kanvas dasar (satuan SVG)
GOLD = (245, 197, 66, 255); WHITE = (255, 255, 255, 255); NAVY = (10, 42, 110, 255)

def bez(p0, p1, p2, n=40):
    pts = []
    for i in range(n + 1):
        t = i / n
        pts.append(((1-t)**2*p0[0]+2*(1-t)*t*p1[0]+t*t*p2[0], (1-t)**2*p0[1]+2*(1-t)*t*p1[1]+t*t*p2[1]))
    return pts

SC = 0.92
def T(p): return (216+(p[0]-216)*SC, 216+(p[1]-216)*SC)

def stroke(d, pts, w, col):
    k = S
    pts = [T(p) for p in pts]; w = w*SC
    for a, b in zip(pts, pts[1:]):
        d.line([a[0]*k, a[1]*k, b[0]*k, b[1]*k], fill=col, width=int(w*k))
    for x, y in pts:
        r = w*k/2
        d.ellipse([x*k-r, y*k-r, x*k+r, y*k+r], fill=col)

def circle(d, cx, cy, r, col):
    k = S
    cx, cy = T((cx, cy)); r = r*SC
    d.ellipse([(cx-r)*k, (cy-r)*k, (cx+r)*k, (cy+r)*k], fill=col)

def foreground():
    im = Image.new("RGBA", (B*S, B*S), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    for pts in ([(232,168),(204,236)], [(224,186),(252,214),(292,196)], [(224,186),(186,200),(160,176)],
                [(204,236),(248,262),(240,312)], [(204,236),(176,280),(128,292)]):
        stroke(d, pts, 30, WHITE)
    circle(d, 260, 124, 26, WHITE)
    stroke(d, bez((110,336),(216,366),(322,336)), 12, GOLD)
    stroke(d, bez((132,354),(216,378),(300,354)), 8, (245,197,66,205))
    BX, BY = 322, 150
    circle(d, BX, BY, 30, GOLD)
    d.polygon([(T(p)[0]*S, T(p)[1]*S) for p in [(BX,BY-20),(BX+14,BY-10),(BX+9,BY+7),(BX-9,BY+7),(BX-14,BY-10)]], fill=NAVY)
    for a, b in [((BX,BY-20),(BX,BY-28)),((BX+14,BY-10),(BX+24,BY-14)),((BX+9,BY+7),(BX+16,BY+16)),((BX-9,BY+7),(BX-16,BY+16)),((BX-14,BY-10),(BX-24,BY-14))]:
        stroke(d, [a, b], 4, NAVY)
    return im

def background():
    im = Image.new("RGBA", (B*S, B*S)); px = im.load()
    c0, c1 = (23, 71, 184), (10, 42, 110)
    for y in range(B*S):
        for x in range(0, B*S):
            t = (x + y) / (2*B*S - 2)
            px[x, y] = tuple(int(c0[i] + (c1[i]-c0[i])*t) for i in range(3)) + (255,)
    d = ImageDraw.Draw(im)
    k = S; r = 196*k; w = 8*k
    d.ellipse([216*k-r, 216*k-r, 216*k+r, 216*k+r], outline=GOLD, width=w)
    return im

FG = foreground(); BG = background()
FULL = Image.alpha_composite(BG, FG)

def rs(im, n): return im.resize((n, n), Image.LANCZOS)
def rounded(im, n, radius_frac):
    m = Image.new("L", (n*4, n*4), 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, n*4-1, n*4-1], radius=int(n*4*radius_frac), fill=255)
    out = rs(im, n); out.putalpha(m.resize((n, n), Image.LANCZOS)); return out
def circ(im, n):
    m = Image.new("L", (n*4, n*4), 0); ImageDraw.Draw(m).ellipse([0, 0, n*4-1, n*4-1], fill=255)
    out = rs(im, n); out.putalpha(m.resize((n, n), Image.LANCZOS)); return out

root = os.path.dirname(os.path.abspath(__file__))
res = os.path.join(root, "android-res")
dens = {"mdpi": (48, 108), "hdpi": (72, 162), "xhdpi": (96, 216), "xxhdpi": (144, 324), "xxxhdpi": (192, 432)}
for name, (legacy, fg) in dens.items():
    d = os.path.join(res, f"mipmap-{name}"); os.makedirs(d, exist_ok=True)
    rounded(FULL, legacy, 0.18).save(os.path.join(d, "ic_launcher.png"))
    circ(FULL, legacy).save(os.path.join(d, "ic_launcher_round.png"))
    rs(FG, fg).save(os.path.join(d, "ic_launcher_foreground.png"))
v = os.path.join(res, "values"); os.makedirs(v, exist_ok=True)
open(os.path.join(v, "ic_launcher_background.xml"), "w").write(
    '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#0A2A6E</color>\n</resources>\n')

# Ikon PWA / web
icons = os.path.join(root, "..", "www", "icons"); os.makedirs(icons, exist_ok=True)
rounded(FULL, 512, 0.18).save(os.path.join(icons, "icon-512.png"))
rounded(FULL, 192, 0.18).save(os.path.join(icons, "icon-192.png"))
rs(FULL, 1024).save(os.path.join(root, "icon-1024.png"))
buf = io.BytesIO(); rounded(FULL, 96, 0.18).save(buf, "PNG", optimize=True)
open(os.path.join(root, "icon-datauri.txt"), "w").write("data:image/png;base64," + base64.b64encode(buf.getvalue()).decode())
print("selesai")
