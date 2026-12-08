import os, io, urllib.request, re
from PIL import Image

P = "work/unse-web/assets/products"
N = "work/unse-web/assets/news"

products = [
 ("pgunicorn-gundam.jpg", "https://thumbnail11.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/2ae9/b3ca32ad2b9f38604f73664176254aed3245a427b9bc99761d8eb80a1ab2.jpeg"),
 ("nike-winflo-shield.jpg", "https://t3c.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/92be/d33c45e3fc01013daabac986094931bb9ba21f7f1e93fa2d99a6eca24567.png"),
 ("rayban-meta-gen3.jpg", "https://t1a.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/fc24/458e6194a215eb028e7b18271275d220f772551c3cd2074ac12ed729bafe.jpg"),
 ("cuckoo-kimchi-fridge.jpg", "https://t5a.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/2d91/533aca61a2194c4b56bdeb693122c5df175e7dddf788a7d9041c2cd11c4a.webp"),
 ("activated-carbon.jpg", "https://thumbnail7.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/56ce/39a476956d60d6093ab01568a84a2d6cc8a9826eef49c25a32d690f97c3d.jpg"),
 ("mayhop-dryer.jpg", "https://t2a.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/5074/30d1a383502bdef56532a8e70bf4c77cd0b187f77ff56aab02c004f61e12.jpg"),
 ("momong-rug.jpg", "https://thumbnail10.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/749b/79dd55c7c639ca46ca2bba09c6660fd65b461058de7c110e0e952fdad8b5.jpg"),
 ("muan-sweet-potato.jpg", "https://thumbnail10.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/b1d6/b641de64d68f2fe32c2070dbd5e2aa1062a6c86910578b93a2b844105143.jpg"),
 ("pyeongchang-water.jpg", "https://thumbnail6.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/562a/cde204db7a4812fea96059043a4063b8424d5cbf6ead4ae665a83501dcd4.png"),
 ("anoy-pill-case.jpg", "https://t2a.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/6fd9/47e6b5b88e391f0563825b6375d807edc987051c617fd8d819bccb30632e.png"),
]

news = [
 ("gpu-card.jpg", "https://images-cdn.newspic.kr/thumb1/2026/11/30/57955123-9d3f-433d-943b-52ff0494ac58.jpg"),
 ("job-posting.jpg", "https://images-cdn.newspic.kr/thumb1/2026/12/08/d9846318-4cc5-4f8c-8a82-121e204da034.jpg"),
 ("isaac-toast.jpg", "https://images-cdn.newspic.kr/thumb1/2026/12/08/271521b6-b9c7-4c2a-8a8b-8bd7637aec76.jpg"),
 ("gold-price.jpg", "https://images-cdn.newspic.kr/thumb1/2026/12/08/83c683a7-dd78-4675-ae22-1d72d687f67d.jpg"),
 ("jang-hyunsung.jpg", "https://images-cdn.newspic.kr/thumb1/2026/12/08/5c6b72e4-5e55-462e-b7a7-e06b50207e72.jpg"),
]

hdr = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36",
       "Referer": "https://partners.coupang.com/"}

def get(url):
    req = urllib.request.Request(url, headers=hdr)
    return urllib.request.urlopen(req, timeout=30).read()

for name, url in products:
    try:
        data = get(url)
        im = Image.open(io.BytesIO(data)).convert("RGBA")
        w, h = im.size
        side = max(w, h)
        canvas = Image.new("RGBA", (side, side), (255, 255, 255, 255))
        canvas.paste(im, ((side - w) // 2, (side - h) // 2), im)
        canvas.convert("RGB").resize((400, 400), Image.LANCZOS).save(os.path.join(P, name), "JPEG", quality=88)
        print("OK product", name, w, h, len(data))
    except Exception as e:
        print("FAIL product", name, type(e).__name__, e, url[:70])

for name, url in news:
    try:
        data = get(url)
        im = Image.open(io.BytesIO(data)).convert("RGB")
        w, h = im.size
        tw, th = 480, 270
        ratio = max(tw / w, th / h)
        im2 = im.resize((max(tw, int(w * ratio + 0.5)), max(th, int(h * ratio + 0.5))), Image.LANCZOS)
        left = (im2.width - tw) // 2
        top = (im2.height - th) // 2
        im2.crop((left, top, left + tw, top + th)).save(os.path.join(N, name), "JPEG", quality=88)
        print("OK news", name, w, h, len(data))
    except Exception as e:
        print("FAIL news", name, type(e).__name__, e, url[:70])
