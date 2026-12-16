import os, io, urllib.request
from PIL import Image

NEWS = "work/unse-web/assets/news"
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36"
news = [
 ("nongshim-factory.jpg", "https://images-cdn.newspic.kr/detail_image/591/2026/12/16/fc01c5e3-1cb9-46a2-8210-0f8d6aa637bc.webp"),
 ("dentist-talk.jpg", "https://images-cdn.newspic.kr/detail_image/591/2026/12/16/bd55a6b2-cd24-41c8-8217-495c3c57767e.webp"),
 ("foreign-broadcaster.jpg", "https://images-cdn.newspic.kr/detail_image/591/2026/12/16/2eca7910-d829-43f4-9502-e26d47dbc291.webp"),
 ("jinsang-review.jpg", "https://images-cdn.newspic.kr/thumb1/2026/12/16/c68ccbbe-378c-4db8-abcf-16f9c118baed.jpg"),
 ("japan-restaurant.jpg", "https://images-cdn.newspic.kr/thumb1/2026/12/16/35441b1d-cef1-4a01-9279-0d5a25df2bcf.jpg"),
]
TW, TH = 640, 336
for name, url in news:
    try:
        req = urllib.request.Request(url, headers={"User-Agent": UA, "Referer": "https://partners.newspic.kr/"})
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
        print("FAIL", name, type(e).__name__, e, url[:70])
