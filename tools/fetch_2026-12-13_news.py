import os, io, urllib.request
from PIL import Image
HDR = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36",
       "Referer": "https://partners.newspic.kr/"}
news = [
 ("pets-talk.jpg", "https://images-cdn.newspic.kr/thumb3/2026/12/11/f5a0cc54-08e6-4bb1-992d-60b7b4a9162c.jpg"),
 ("yeosu-mystery.jpg", "https://images-cdn.newspic.kr/thumb3/2026/12/12/5c1bb5c3-f55d-44f4-b54e-a9f3011c93ac.jpg"),
 ("lotto-73eok.jpg", "https://images-cdn.newspic.kr/thumb3/2026/12/12/8580a3f4-7349-4788-aca9-af3deab43e09.jpg"),
 ("daegwallyeong-singer.jpg", "https://images-cdn.newspic.kr/detail_image/573/2026/12/12/d14171aa-27d8-471e-91b6-b3036ec72292.webp"),
 ("santa-blown.jpg", "https://images-cdn.newspic.kr/thumb3/2026/12/11/55f027c5-a9ad-425d-af2a-37adc71fc429.jpg"),
]
for name, url in news:
    try:
        data = urllib.request.urlopen(urllib.request.Request(url, headers=HDR), timeout=30).read()
        im = Image.open(io.BytesIO(data)).convert("RGB")
        w, h = im.size
        target = 16/9
        if w/h > target:
            nw = int(h*target); left = (w-nw)//2; box = (left, 0, left+nw, h)
        else:
            nh = int(w/target); top = min(int(h*0.08), h-nh); box = (0, top, w, top+nh)
        im.crop(box).resize((480, 270), Image.LANCZOS).save(os.path.join("assets/news", name), "JPEG", quality=88)
        print("OK news", name, w, h, box, len(data))
    except Exception as e:
        print("FAIL news", name, type(e).__name__, e)
