import os, io, urllib.request
from PIL import Image

BASE = "work/unse-web/assets/products"
items = [
 ("tongyeong-oyster.jpg", "https://thumbnail6.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/085d/0a97d8b3906d304ed6f649ca12e65911f2f595d5de9fb3e50a3eb0a8156b.jpg"),
 ("shinil-carbon-heater.jpg", "https://t4c.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/93c1/b9a1a526ef911fd4a998cec21ae5d7ffb627cf87ed4165c9564887b981d8.png"),
 ("jeju-tangerine.jpg", "https://t3c.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/7683/e798b47c69ea2eac071b8a92d6756a05c2e70b462b9761218a9a26be.png"),
 ("angle-shelf-4tier.jpg", "https://t5a.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/095b/e9af416e6189dd730e27d7bde1e4541ab3cbda07b4d68f5f308d449639d4.png"),
 ("cheon-suman-rice-10kg.jpg", "https://t2a.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/5f34/4927cc2f124d215597b9ddf61d6bfbbbc9b44fa213fef008434e7bb7d8c8.jpg"),
 ("edgehome-low-pillow.jpg", "https://thumbnail2.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/12a0/396723ca32ea486a37a125897c00297f938718b3dc3a957c247ecbb93ae8.jpg"),
 ("sunmate-curtain.jpg", "https://thumbnail2.coupangcdn.com/thumbnails/remote/400x400ex/image/retail/images/458264591013660-445aea72-4fb4-415e-bbbf-f14da494e043.jpg"),
 ("nonsan-strawberry.jpg", "https://thumbnail15.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/f466/b382eb1aec3ccb9e4b88d4e3c212b21d3ac32536866c892a527305994187.png"),
 ("beniharuka-goguma.jpg", "https://thumbnail2.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/aba3/7fcc4ae640bb9830f8ed91e47dcd4bf85c1d3d6dfd1c632342d453deea72.jpg"),
 ("romin-mini-vacuum.jpg", "https://t3a.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/image_audit/advertiser/1790899334240/c9226cb8-51df-4776-9040-aa8da9af9921.png"),
 ("guryongpo-gwamegi-set.jpg", "https://t5a.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/5497/96b42f5d11bca7fe540a33fe564080552847a03c17e2f3bc3558340a9177.jpg"),
 ("shinil-humidifier-25l.jpg", "https://t3a.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/97e1/38bd018824aa509ce54310198417d7308d47d0e5317eedb8d2e978eecdcc.jpg"),
 ("hanil-carbonmat.jpg", "https://thumbnail11.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/0065/b7d1cd3cfd75c08e7349d1cb786884492f0fdcef95bc802a1cc52e99492c.png"),
 ("friends-hotpack.jpg", "https://thumbnail13.coupangcdn.com/thumbnails/remote/400x400ex/image/retail/images/2026/08/05/14/0/4fbf08a9-649c-4700-af11-1a81cf1be935.png"),
 ("jipandkok-neck-pillow.jpg", "https://thumbnail7.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/0032/773b96be1f63af3b6608a2cfc61e79bff346bcddbde77ba729b1b81d6494.png"),
 ("cheongsong-apple.jpg", "https://t5a.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/2b22/f207835547c65207e9f90e744620138551b13da01d38fbb3e8458223e498.PNG"),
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
