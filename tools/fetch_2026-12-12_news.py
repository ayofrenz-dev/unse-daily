import os, io, urllib.request
from PIL import Image
HDR = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36",
       "Referer": "https://partners.newspic.kr/"}
news = [
 ("chiikawa-fanart.jpg", "https://images-cdn.newspic.kr/thumb1/2026/10/19/b33a067e-179c-40a8-a4e3-a837b79fd2ec.jpg"),
 ("teacher-story.jpg", "https://images-cdn.newspic.kr/thumb1/2026/11/20/dd27f8b3-e384-4a9a-8c2b-4734f805f662.jpg"),
 ("gdragon-65b.jpg", "https://images-cdn.newspic.kr/detail_image/573/2026/12/11/4cc06472-1eb9-4b89-b36e-7cf0ed8556f0.webp"),
 ("trump-japan.jpg", "https://images-cdn.newspic.kr/detail_image/573/2026/12/11/0fd7419f-d3cf-4f81-9a5c-edb417ce031c.webp"),
 ("choyongpil.jpg", "https://images-cdn.newspic.kr/thumb1/2026/12/11/4619ed98-f9b7-42e4-8353-3bb666902ebe.jpg"),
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
