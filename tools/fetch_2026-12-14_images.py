import os, io, urllib.request
from PIL import Image

PROD = "work/unse-web/assets/products"
NEWS = "work/unse-web/assets/news"

products = [
 ("heungyang-rice-10kg.jpg", "https://thumbnail9.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/image_audit/stage/manual/71168fd8bc1071fc43ac2d2a8f10843136f52340f0900dc6eef80d4c4c96_1794989845235.png"),
 ("tongyeong-oyster.jpg", "https://t5c.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/07f7/be86912a18cda1dd8c0abdf035ecd180b3c084c7bfc0e5d0c564e6d91051.jpg"),
 ("nonsan-strawberry.jpg", "https://t2c.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/f466/b382eb1aec3ccb9e4b88d4e3c212b21d3ac32536866c892a527305994187.png"),
 ("jeju-tangerine.jpg", "https://t5a.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/a8f3/93c005851186a07222023e64c16d0946590f3ac17feb4dc7e7498231074d.png"),
 ("xmas-tree-fullset.jpg", "https://thumbnail9.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/1a1d/7e8cf09726d938c08ac6dd76a6fe1adfd10ac84b786e94be38a6fb9b84e8.png"),
 ("namdaemun-scarf.jpg", "https://thumbnail10.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/a77c/f0478b932f1c255fa81cb5d3a2d087a1316156872a3798c2b49ad93b0fd7.png"),
 ("shinil-humidifier-25l.jpg", "https://thumbnail4.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/2529/95fcb5cabfbf9c2bff2c1c06004f8c65bd5c29f248be2d377a9738cead81.png"),
 ("guryongpo-gwamegi-set.jpg", "https://t2c.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/ef0a/e2237a84d56c7b3a84fdda5607d95b931a55f922e5e46d7cf3459547f32f.png"),
 ("shinil-carbon-heater.jpg", "https://t4c.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/93c1/b9a1a526ef911fd4a998cec21ae5d7ffb627cf87ed4165c9564887b981d8.png"),
 ("friends-hotpack.jpg", "https://t2c.coupangcdn.com/thumbnails/remote/400x400ex/image/retail/images/2026/08/05/14/0/4fbf08a9-649c-4700-af11-1a81cf1be935.png"),
 ("beniharuka-goguma.jpg", "https://t5c.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/aba3/7fcc4ae640bb9830f8ed91e47dcd4bf85c1d3d6dfd1c632342d453deea72.jpg"),
 ("sunmate-curtain.jpg", "https://t2c.coupangcdn.com/thumbnails/remote/400x400ex/image/retail/images/458264591013660-445aea72-4fb4-415e-bbbf-f14da494e043.jpg"),
 ("romin-mini-vacuum.jpg", "https://thumbnail15.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/image_audit/advertiser/1790899334240/c9226cb8-51df-4776-9040-aa8da9af9921.png"),
 ("joliette-necklace.jpg", "https://thumbnail1.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/aebf/c0653035ae2faeac23aa763e84090cac1b6de0590281573dc55da861b241.jpg"),
 ("boasnet-business-card.jpg", "https://thumbnail15.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/0f33/d4a86dd3818f0f95cc3a62ebd14b4d7118425ae3a0f3b374028d91936923.jpg"),
 ("chondroitin-1200.jpg", "https://thumbnail7.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/bc75/666dbd19c946c699c7e69cc7e40b60e411fe9a972026e866061d6c28acbb.jpg"),
 ("jipandkok-neck-pillow.jpg", "https://thumbnail5.coupangcdn.com/thumbnails/remote/400x400ex/image/vendor_inventory/0032/773b96be1f63af3b6608a2cfc61e79bff346bcddbde77ba729b1b81d6494.png"),
]

news = [
 ("ttangbyeol-unse.jpg", "https://images-cdn.newspic.kr/detail_image/661/2026/12/13/f1203dca-185b-401c-92dd-40adc56a73d0.jpg"),
 ("cola-hack.jpg", "https://images-cdn.newspic.kr/detail_image/697/2026/12/13/b49e56d9-ce35-400a-9a69-27148285fb05.jpg"),
 ("goguma-nurungji.jpg", "https://images-cdn.newspic.kr/detail_image/515/2026/12/13/56a84c5d-bcc7-4953-b321-98a2a22a72a9.jpg"),
 ("tomorrow-weather.jpg", "https://images-cdn.newspic.kr/detail_image/495/2026/12/13/a20b4ff5-c02f-41bf-8b72-25888dde8da6.jpg"),
 ("oyster-wash.jpg", "https://images-cdn.newspic.kr/detail_image/661/2026/12/13/6254e643-81ce-48da-bee2-3649818eb0a8.jpg"),
]

headers = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36"}

def square(url, out, referer):
    h = dict(headers); h["Referer"] = referer
    req = urllib.request.Request(url, headers=h)
    data = urllib.request.urlopen(req, timeout=30).read()
    im = Image.open(io.BytesIO(data)).convert("RGBA")
    w, h2 = im.size
    side = max(w, h2)
    canvas = Image.new("RGBA", (side, side), (255, 255, 255, 255))
    canvas.paste(im, ((side - w)//2, (side - h2)//2), im)
    canvas = canvas.convert("RGB").resize((400, 400), Image.LANCZOS)
    canvas.save(out, "JPEG", quality=88)
    return (w, h2, len(data))

def plain(url, out):
    req = urllib.request.Request(url, headers=headers)
    data = urllib.request.urlopen(req, timeout=30).read()
    im = Image.open(io.BytesIO(data)).convert("RGB")
    im.save(out, "JPEG", quality=88)
    return (im.size, len(data))

for name, url in products:
    try:
        print("OK", name, square(url, os.path.join(PROD, name), "https://partners.coupang.com/"))
    except Exception as e:
        print("FAIL", name, type(e).__name__, e)

for name, url in news:
    try:
        print("OK news", name, plain(url, os.path.join(NEWS, name)))
    except Exception as e:
        print("FAIL news", name, type(e).__name__, e)
