import os, io, urllib.request
from PIL import Image

HDR = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36",
       "Referer": "https://partners.coupang.com/"}

products = [
 ("daebang-eo-hoe.jpg", "https://t4c.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/7f63/b50f45e541acc55220861968f626003e49e63e298269fa6db5e8dffd79e5.png"),
 ("xmas-ornament.jpg", "https://t5a.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/image_audit/advertiser/1796964034338/39cf1cbb-0909-4ca2-8c15-2f3df42f9361.png"),
 ("tongyeong-oyster.jpg", "https://thumbnail4.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/0f98/d7c55c4f7a8efc075b15a1868cad31e7fc961d834e13c3493bd7901fb24a.png"),
 ("cheongsong-apple.jpg", "https://t4c.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/5ee2/25bd6db196ec64bc9f44ebf21d3439c78d922c326b3aade22383c6847db5.png"),
 ("cabbage-keyring.jpg", "https://thumbnail10.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/67a2/f94488b15a0a1bf1faf550da76bc9790e06df82bc32a07781476ff1f7857.png"),
 ("kinderjoy-bouquet.jpg", "https://thumbnail12.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/0ab7/b021f30531f021a5cb327b8ba74b1a296de3708219673f84ccd0a2a41ba7.jpg"),
]
news = [
 ("chiikawa-fanart.jpg", "https://images-cdn.newspic.kr/thumb3/2026/10/19/15e800bb-a0b7-49e4-8629-271fa32f8123.jpg"),
 ("teacher-story.jpg", "https://images-cdn.newspic.kr/thumb3/2026/11/20/98ed1a09-7a80-46bc-b814-089d30ba9d63.jpg"),
 ("gdragon-65b.jpg", "https://images-cdn.newspic.kr/detail_image/573/2026/12/11/4cc06472-1eb9-4b89-b36e-7cf0ed8556f0.webp"),
 ("coldwave-karina.jpg", "https://images-cdn.newspic.kr/thumb3/2026/12/11/646beffa-c22c-4613-a56e-37bb11705863.jpg"),
 ("galbi-meme.jpg", "https://images-cdn.newspic.kr/thumb3/2026/12/11/0833e3c2-7fe9-44c9-8f1f-37a44fed3c12.jpg"),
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
        target = 16/9
        if w/h > target:
            nw = int(h*target); left = (w-nw)//2; im = im.crop((left, 0, left+nw, h))
        else:
            nh = int(w/target); top = (h-nh)//2; im = im.crop((0, top, w, top+nh))
        im.resize((480, 270), Image.LANCZOS).save(os.path.join("assets/news", name), "JPEG", quality=88)
        print("OK news", name, w, h, len(data))
    except Exception as e:
        print("FAIL news", name, type(e).__name__, e)
