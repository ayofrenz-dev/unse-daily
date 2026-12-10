import os, io, urllib.request
from PIL import Image

HDR = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36",
       "Referer": "https://partners.coupang.com/"}

products = [
 ("eomgong-heater.jpg", "https://thumbnail13.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/d26b/839b8d93775bfa9151a173051bbdaf3196dd016d7dbe8a192260990cecd9.jpg"),
 ("k2-clop-shoes.jpg", "https://thumbnail10.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/6d89/e2fded1123cd44f162cdd923a2e49c9bd599f01d88102b4f04054c9b6e3c.jpg"),
 ("firewood-oak.jpg", "https://thumbnail10.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/301e/83355c2ca9cf5505ea4f2345bbcc33626a2a61a4ad499db6bda5d047dd14.jpg"),
 ("samsung-360-griptok.jpg", "https://thumbnail11.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/16ad/0b0413f880820fcbbeca2098f46da776b0bfaa4390924ff5f4dcbd16ae4f.jpg"),
]
news = [
 ("my-words.jpg", "https://images-cdn.newspic.kr/thumb3/2026/10/10/766a0fa9-086e-4193-bddb-afb3ea92950a.jpg"),
 ("sushi-fine.jpg", "https://images-cdn.newspic.kr/thumb3/2026/11/21/72e6a19a-4587-4ab1-aa59-53dfa5d49d8a.jpg"),
 ("half-day-work.jpg", "https://images-cdn.newspic.kr/detail_image/591/2026/12/10/a11b16c2-5216-4313-a164-126a38974b0c.webp"),
 ("breakup-orphan.jpg", "https://images-cdn.newspic.kr/detail_image/591/2026/12/10/3cdba611-30da-4f94-9748-977be9d745de.webp"),
 ("tangerine-babies.jpg", "https://images-cdn.newspic.kr/detail_image/591/2026/12/10/26e67f5c-dd23-49a0-8de2-81c0de35c6c7.webp"),
]

def fetch(url):
    req = urllib.request.Request(url, headers=HDR)
    return urllib.request.urlopen(req, timeout=30).read()

for name, url in products:
    try:
        data = fetch(url)
        im = Image.open(io.BytesIO(data)).convert("RGBA")
        w, h = im.size
        side = max(w, h)
        canvas = Image.new("RGBA", (side, side), (255, 255, 255, 255))
        canvas.paste(im, ((side - w)//2, (side - h)//2), im)
        canvas.convert("RGB").resize((400, 400), Image.LANCZOS).save(os.path.join("assets/products", name), "JPEG", quality=88)
        print("OK product", name, w, h, len(data))
    except Exception as e:
        print("FAIL product", name, type(e).__name__, e)

for name, url in news:
    try:
        data = fetch(url)
        im = Image.open(io.BytesIO(data)).convert("RGB")
        w, h = im.size
        # cover-crop to 16:9 then resize 480x270
        target = 16/9
        if w/h > target:
            nw = int(h*target); left = (w-nw)//2; im = im.crop((left, 0, left+nw, h))
        else:
            nh = int(w/target); top = (h-nh)//2; im = im.crop((0, top, w, top+nh))
        im.resize((480, 270), Image.LANCZOS).save(os.path.join("assets/news", name), "JPEG", quality=88)
        print("OK news", name, w, h, len(data))
    except Exception as e:
        print("FAIL news", name, type(e).__name__, e)
