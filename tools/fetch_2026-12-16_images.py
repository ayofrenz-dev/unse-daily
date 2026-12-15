import os, io, urllib.request
from PIL import Image

BASE = "work/unse-web/assets/products"
items = [
 ("tongyeong-oyster.jpg", "https://thumbnail5.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/1de6/d040f652ca54b009dae3058c2eb3cfdd93bfbb07e978b0b7c456f25a4eb1.jpg"),
 ("shinil-heater-2in1.jpg", "https://t1a.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/132f/df3fd123eeab9ff451f484cc5d2df7f2d159ee702b24584cc777017204ba.png"),
 ("jeju-bangeo-fillet.jpg", "https://thumbnail13.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/390d/90e08d9d0add87485fcf55c40b11c5d50263fa59ab76ecb2223d4ca6e6ee.png"),
 ("bisulsan-rice-10kg.jpg", "https://thumbnail6.coupangcdn.com/thumbnails/remote/400x400ex/image/retail/images/1813524615871594-3247ac55-10c2-4835-a284-855fec7a4c7f.jpg"),
 ("romin-mini-vacuum.jpg", "https://t5c.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/image_audit/advertiser/1790899334240/c9226cb8-51df-4776-9040-aa8da9af9921.png"),
 ("haenam-goguma.jpg", "https://t3c.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/82c6/1f476dcf3f24eb15097ed1cacdb8586253e9bccc3402ef6ae0015cf7e466.jpg"),
 ("kklizen-humidifier-6l.jpg", "https://t3a.coupangcdn.com/thumbnails/remote/400x400ex/image/retail/images/2025/08/08/14/6/d1ad91ab-0ba2-41c2-8f53-665386b28504.jpg"),
 ("nonsan-strawberry.jpg", "https://t3c.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/f466/b382eb1aec3ccb9e4b88d4e3c212b21d3ac32536866c892a527305994187.png"),
 ("jeju-tangerine.jpg", "https://thumbnail12.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/9cfa/b50f2e58a8cdca1763f5dc54a260264b445c010aeca2fb6049b354f8e314.png"),
 ("baked-eggs-30.jpg", "https://thumbnail10.coupangcdn.com/thumbnails/remote/400x400ex/image/retail/images/657600790749482-ae44d67c-d5ee-417b-b5e6-ded1b5cd2f80.jpg"),
 ("angle-shelf-4tier.jpg", "https://thumbnail1.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/0d6d/a44bbe520fe953f841f1466ddc900ba6fcd83daff927bd7b34c8c7d1995d.jpg"),
 ("edgehome-low-pillow.jpg", "https://t5a.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/12a0/396723ca32ea486a37a125897c00297f938718b3dc3a957c247ecbb93ae8.jpg"),
 ("homeplanet-convection-heater.jpg", "https://t5c.coupangcdn.com/thumbnails/remote/400x400ex/image/retail/images/4263455229786188-38839181-a2b0-4095-b618-d1aa9b743c9d.jpg"),
 ("hanil-carbonmat.jpg", "https://t3a.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/1dd0/46c78c996ab0eb7d751b45d651a8d844726a08ba58952335a0a7b0bbc6ba.jpg"),
 ("cheongsong-apple.jpg", "https://t4a.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/2b22/f207835547c65207e9f90e744620138551b13da01d38fbb3e8458223e498.PNG"),
 ("sunmate-curtain.jpg", "https://t4a.coupangcdn.com/thumbnails/remote/400x400ex/image/retail/images/458264591013660-445aea72-4fb4-415e-bbbf-f14da494e043.jpg"),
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
        canvas.save(os.path.join(BASE, name), "JPEG", quality=88)
        print("OK", name, w, h, len(data))
    except Exception as e:
        print("FAIL", name, type(e).__name__, e, url[:60])

# news thumbnails (640x336 cover crop)
NEWS = "work/unse-web/assets/news"
news = [
 ("shilla-cake.jpg", "https://images-cdn.newspic.kr/detail_image/591/2026/12/15/31e3cafc-710c-4d2f-b3db-24b8e7d9c1c2.webp"),
 ("king-movie.jpg", "https://images-cdn.newspic.kr/detail_image/591/2026/12/15/3b7c7d87-76a5-4898-b5f4-0794b6ad744f.webp"),
 ("can-hygiene.jpg", "https://images-cdn.newspic.kr/detail_image/573/2026/12/15/48d280fb-d737-4bdf-83ce-da8518703531.webp"),
 ("shipping-fee-psych.jpg", "https://images-cdn.newspic.kr/thumb1/2026/12/15/78c2d6b9-c74f-4fcb-90c6-18fe1217b4d2.jpg"),
 ("nurse-1eok.jpg", "https://images-cdn.newspic.kr/detail_image/591/2026/12/15/16be1f54-bce2-4b87-8b45-429282247f5d.webp"),
]
TW, TH = 640, 336
for name, url in news:
    try:
        req = urllib.request.Request(url, headers={"User-Agent": headers["User-Agent"], "Referer": "https://partners.newspic.kr/"})
        data = urllib.request.urlopen(req, timeout=30).read()
        im = Image.open(io.BytesIO(data)).convert("RGB")
        w, h = im.size
        scale = max(TW / w, TH / h)
        im2 = im.resize((max(TW, int(w * scale + 0.5)), max(TH, int(h * scale + 0.5))), Image.LANCZOS)
        w2, h2 = im2.size
        left = (w2 - TW) // 2
        top = int((h2 - TH) * 0.35)
        im2 = im2.crop((left, top, left + TW, top + TH))
        im2.save(os.path.join(NEWS, name), "JPEG", quality=88)
        print("OK", name, w, h, len(data))
    except Exception as e:
        print("FAIL", name, type(e).__name__, e, url[:60])
