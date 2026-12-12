import os, io, urllib.request
from PIL import Image

BASE = "assets/products"
items = [
 ("knee-brace.jpg", "https://t1a.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/2026/02/27/11/4/dca5b75e-a377-41a3-9334-fc0db7463308.jpg"),
 ("kimjang-cabbage.jpg", "https://thumbnail6.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/353b/877cf2fc06919efe39507b0df592e98822dc9b607a33c0f9f6b761ad092b.jpg"),
 ("cheonhyehyang.jpg", "https://thumbnail4.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/35df/4bf0f1de8ed8861051a800f649c69a5c36b119972a5cb4de7a373ddc4864.png"),
 ("hapssal-10kg.jpg", "https://thumbnail2.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/3720/f3bb9faef15c3bfaeb7468ff08e8b9bbb336ebb7e9de070df14937bdca8b.JPG"),
 ("cheongsong-apple.jpg", "https://t2a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/787c/4f2a16cca8e8e30cf9d304b6b237e68ed14abb762bc71437971d4776c6f2.png"),
 ("pulas-humidifier.jpg", "https://thumbnail7.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/b964/7c61c7452760aff8e94613ed54a6ec4a93aebff6db2a1f0f92a6f61febb8.png"),
 ("pyeongchang-water.jpg", "https://thumbnail1.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/459497738488671-4b23932d-51a4-449e-a8d8-548412b51aae.jpg"),
 ("cellolab-serum.jpg", "https://t3a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/image_audit/prod/61ee3103-96c1-4280-8039-be650bbe3904_fixing_v2.png"),
 ("xmas-string-light.jpg", "https://thumbnail15.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/image_audit/stage/manual/9f2bdb2d51c2c29e4ae83108b1c17eab875ec14bf5929e8c8b2517ad43fb_1795767087949.png"),
 ("diary-2027.jpg", "https://t4c.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/b656/de20013ddc60f710f9e10c3c8097d5e0096aacfa51ab2ffaaf2b0e0e49d8.png"),
 ("yankee-candle.jpg", "https://t4a.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/513191565514987-3f6a3367-98c2-4d97-aaed-cdb54ffd0172.png"),
 ("nakgopsae.jpg", "https://thumbnail6.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/4973/682c86f370ff41fa24f7f880e7266d43881a0347c7c46752b2b00327757c.jpg"),
 ("hanil-electric-mat.jpg", "https://t2c.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/37a7/45d1f9cc2e67134b2ee799cac5fd574b4e69a15cd09af13e4cc6e932a56c.png"),
 ("14k-earring.jpg", "https://t3a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/361e/b5a9e16d2035c9f87bbc3873597c807155e795b07c225c1e2bd216d5f8bb.jpg"),
 ("medicube-booster.jpg", "https://thumbnail15.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/31c6/931e6819eaf8fcf04a7e656dcf005c237ed790004bb841a0c747401cce2f.jpg"),
]
headers = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36",
           "Referer": "https://partners.coupang.com/"}
for name, url in items:
    try:
        req = urllib.request.Request(url, headers=headers)
        data = urllib.request.urlopen(req, timeout=30).read()
        im = Image.open(io.BytesIO(data)).convert("RGBA")
        w, h = im.size
        side = max(w, h)
        canvas = Image.new("RGBA", (side, side), (255, 255, 255, 255))
        canvas.paste(im, ((side - w) // 2, (side - h) // 2), im)
        canvas = canvas.convert("RGB").resize((400, 400), Image.LANCZOS)
        out = os.path.join(BASE, name)
        canvas.save(out, "JPEG", quality=88)
        print("OK", name, w, h, len(data))
    except Exception as e:
        print("FAIL", name, type(e).__name__, e, url[:60])
