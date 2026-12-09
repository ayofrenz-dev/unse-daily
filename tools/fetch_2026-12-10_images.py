import os, io, urllib.request
from PIL import Image

BASE = "work/unse-web/assets"
headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36",
    "Referer": "https://partners.coupang.com/",
}

products = [
    ("jebipyo-raincoat.jpg", "https://t1a.coupangcdn.com/thumbnails/remote/400x400ex/image/retail/images/2026/11/04/15/7/f2bc8b04-52df-4fed-8af8-5702d5b22478.jpg"),
    ("hongge-crab.jpg", "https://t1c.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/6f46/f479c5b18b93c1525538c3dab5ead946bb2d1c7f91f4ae9f8ce88c6d2a7d.jpg"),
    ("stena-humidifier.jpg", "https://t4c.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/f541/cee6215d0f04f7bf4ff474ff6f3d482f0e1b2eaec88006bc58bc00eab292.png"),
    ("namdaemun-scarf.jpg", "https://thumbnail1.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/8174/9f103d7e9a8e54d6f915da4fdbdcf6833da01e0f2d4c5bfbaaddebdf5708.jpg"),
    ("kancho-hoppang.jpg", "https://thumbnail12.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/9799/66b62d1191deab784503faea9baf060816bb79885aff024ef05b3f465ee3.jpg"),
    ("guryongpo-gwamegi.jpg", "https://thumbnail13.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/d672/98cc4d053e4f9832fcf05f13b2f9d370542b1fc3baf8cf82900d0d106a15.jpg"),
    ("samsung-ring-holder.jpg", "https://thumbnail6.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/a251/87ac76435f46ccc2d39adf0126b9910605adedd5abbf243569f2a46b1ffe.jpg"),
]

news = [
    ("kindergarten-exam.jpg", "https://images-cdn.newspic.kr/thumb3/2026/12/09/b240ddbc-6cb1-4633-9fe8-74b187c3dbe1.jpg"),
    ("thor-hanwoo.jpg", "https://images-cdn.newspic.kr/thumb3/2026/12/09/e28685e8-2e5c-4808-9459-8c935c65d8c0.jpg"),
    ("bera-parttime.jpg", "https://images-cdn.newspic.kr/thumb3/2026/11/18/7fca74f4-5a3c-4601-b6bd-d0f01597100c.jpg"),
    ("marriage-outdated.jpg", "https://images-cdn.newspic.kr/thumb3/2026/11/30/b0f7a3be-2e24-43c5-8c92-96a206ab22a1.jpg"),
    ("med-student-2027.jpg", "https://images-cdn.newspic.kr/thumb3/2026/11/18/7e8c62af-99b3-4ee7-a384-05e93576b2f9.jpg"),
]


def get(url):
    req = urllib.request.Request(url, headers=headers)
    return urllib.request.urlopen(req, timeout=30).read()


def square(name, url, size=400):
    data = get(url)
    im = Image.open(io.BytesIO(data)).convert("RGBA")
    w, h = im.size
    side = max(w, h)
    canvas = Image.new("RGBA", (side, side), (255, 255, 255, 255))
    canvas.paste(im, ((side - w) // 2, (side - h) // 2), im)
    canvas.convert("RGB").resize((size, size), Image.LANCZOS).save(
        os.path.join(BASE, "products", name), "JPEG", quality=88
    )
    print("OK product", name, w, h)


def wide(name, url, tw=480, th=270):
    data = get(url)
    im = Image.open(io.BytesIO(data)).convert("RGB")
    w, h = im.size
    scale = max(tw / w, th / h)
    nw, nh = int(w * scale + 0.5), int(h * scale + 0.5)
    im = im.resize((nw, nh), Image.LANCZOS)
    left, top = (nw - tw) // 2, (nh - th) // 2
    im.crop((left, top, left + tw, top + th)).save(
        os.path.join(BASE, "news", name), "JPEG", quality=88
    )
    print("OK news", name, w, h)


for name, url in products:
    try:
        square(name, url)
    except Exception as e:
        print("FAIL product", name, type(e).__name__, e)

for name, url in news:
    try:
        wide(name, url)
    except Exception as e:
        print("FAIL news", name, type(e).__name__, e)
