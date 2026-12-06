# 🔮 운세 — 오늘의 띠별 운세 · 2027 정미년 신년운세

카카오톡 '운세' 채널과 연결하는 **무료 운세 웹페이지**입니다. 회원가입·결제 없이 띠만 고르면 결과가 나오고,
수익은 **광고(애드센스/제휴 배너)** 와 **쿠팡 파트너스 개운 아이템**으로 만들어집니다.

- 주소: https://ayofrenz-dev.github.io/unse-daily/
- 구성: `index.html` · `style.css` · `app.js` · `config.js`

## 고칠 때는 config.js 만

| 무엇 | 어디 |
|---|---|
| 카카오톡 채널 주소 | `kakaoChannelUrl` |
| 애드센스 사용 | `adsense.enabled`, `adsense.client`, `adsense.slots` |
| 배너 HTML 직접 넣기 | `adsense.customMidHtml`, `adsense.customBottomHtml` |
| 쿠팡 파트너스 상품 | `coupang.items` (오행별 3개), 각 상품의 `link` |

`config.js` 를 고친 뒤 아래처럼 올리면 1~2분 안에 반영됩니다.

```bash
git add -A && git commit -m "config 수정" && git push
```

## 운세가 만들어지는 방식

- 오늘의 운세: `날짜(KST) + 띠` 해시 → 같은 날 같은 띠는 항상 같은 결과, 날짜가 바뀌면 새로 바뀝니다.
- 2027 신년운세: `띠` 해시 → 12개월 점수와 조언이 고정되어 매번 같은 결과가 나옵니다.
- 모든 결과는 오락·참고용입니다.
