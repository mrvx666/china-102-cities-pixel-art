**English** | [简体中文](README.zh-CN.md)

# China 102 Cities · 16-bit Pixel Art Asset Library

![China 102 Cities 16-bit Pixel Art](preview_102_cities.webp)

A curated, style-consistent **16-bit landmark pixel art asset collection covering 102 Chinese cities across all 34 provincial-level regions**. Completely decoupled from any specific app, shipped in **two ready-to-use formats** for web apps, mini-programs/offline H5 tools, weather widgets, travel maps, and indie games:

1. **HD Static Image Pack (`webp/`)**: 102 crisp `480×270` WebP images named by `ID_City_Landmark.webp` (~23 KB each, ~2.3 MB total).
2. **16-bit Animated Code-Art Pack (`code16bit/`)**: 102 `192×108` 48-color indexed-palette + lossless RLE pixel streams with 9 subtle procedural ambient effects (snow, aurora, waterfall, blue tears, mountain mist, autumn leaves, night lights, desert sand, clouds & birds) — zero external requests, 100% offline-ready.

> **Interactive Live Gallery (GitHub Pages)**: [https://mrvx666.github.io/china-102-cities-pixel-art/](https://mrvx666.github.io/china-102-cities-pixel-art/)
> Supports direct deep links such as `?city=c001&mode=code` (16-bit animated) or `?city=c001&mode=webp` (480×270 HD WebP). You can also open `index.html` locally without running a server.

## Repository Structure

```text
china-102-cities-pixel-art/
├── data/
│   ├── cities.json          # Pure geographic & art metadata for all 102 cities
│   └── cities.js            # UMD / browser global version (window.CHINA_102_CITIES)
├── webp/                    # Standalone HD WebP pack (480×270, 102 files)
├── code16bit/               # Standalone 16-bit animated code-art pack
│   ├── data.all.js          # All 102 cities bundled RLE data (window.CHINA_102_PIXEL_PACK)
│   ├── player.js            # Zero-dependency Canvas player (~6 KB, multi-instance)
│   └── by-city/             # 102 individual city JSON files for cherry-picking
├── preview_102_cities.webp  # 102-city overview banner
├── index.html               # Interactive gallery (GitHub Pages & local offline)
├── gallery.css / gallery.js
├── README.md                # English documentation
├── README.zh-CN.md          # Simplified Chinese documentation
├── package.json
└── LICENSE
```

## Quick Start (Zero-Build / Drop-in Usage)

### Option A: 16-bit Animated Code-Art (Full Pack)

Drop `code16bit/data.all.js` and `code16bit/player.js` into your project:

```html
<canvas id="city-art" width="192" height="108" style="image-rendering: pixelated;"></canvas>
<script src="./code16bit/data.all.js"></script>
<script src="./code16bit/player.js"></script>
<script>
  const player = China102Pixel.createPlayer();
  player.loadPack(window.CHINA_102_PIXEL_PACK);

  // Play a city with its default ambient effect
  player.play(document.getElementById('city-art'), 'c001');

  // Override ambient effect: 'clouds' | 'night' | 'snow' | 'autumn' | 'mist' | 'waterfall' | 'aurora' | 'bluetears' | 'desert' | 'none'
  player.play(document.getElementById('city-art'), 'c001', { effect: 'snow' });

  // Get cached offscreen canvas (handy for exporting share cards)
  const offscreen = player.decode('c001');
</script>
```

### Option B: Cherry-Pick Individual Cities

Copy only the city JSON files you need from `code16bit/by-city/`:

```js
const player = China102Pixel.createPlayer();
player.registerCity(cityJson);
player.play(canvasEl, cityJson.id);
```

### Option C: 480×270 HD WebP Image Pack

Drop `webp/` and `data/cities.js` (or `data/cities.json`) into your project:

```js
const city = window.CHINA_102_CITIES.find(c => c.id === 'c001');
imgEl.src = './webp/' + encodeURIComponent(city.webp);
```

## Player API

| Method | Description |
| --- | --- |
| `China102Pixel.createPlayer(opts?)` | Create a player instance (`{ cacheLimit: 12, fps: 13, respectReducedMotion: true }`) |
| `player.loadPack(pack)` | Load the full `CHINA_102_PIXEL_PACK` bundle |
| `player.registerCity(cityJson)` | Register a single city asset from `by-city/*.json` |
| `player.registerEffect(name, fn)` | Register a custom ambient effect `(ctx, W, H, tSec, seed) => void` |
| `player.play(canvas, id, opts?)` | Start animated rendering on a `<canvas>` |
| `player.drawStatic(canvas, id)` | Draw a single static pixel frame |
| `player.decode(id)` | Decode and return the cached offscreen `<canvas>` |
| `player.stop(canvas)` / `player.stopAll()` | Stop animation on one or all canvases |
| `player.setPaused(bool)` | Globally pause/resume (great with `document.visibilitychange`) |

## Complete 102-City Catalog (Click Any Link to Preview Live)

### Northeast China (9)

| ID | Province / Region | City / Area | Landmark | Default FX | Live Preview |
| --- | --- | --- | --- | --- | --- |
| `c001` | Liaoning (辽宁) | Jinzhou (锦州) | 笔架山天桥 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c001&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c001&mode=code) |
| `c002` | Liaoning (辽宁) | Benxi (本溪) | 关门山红叶 | 🍁 Falling Leaves | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c002&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c002&mode=code) |
| `c003` | Jilin (吉林) | Changbaishan (长白山) | 天池 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c003&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c003&mode=code) |
| `c004` | Jilin (吉林) | Jiaohe (蛟河) | 红叶谷 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c004&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c004&mode=code) |
| `c005` | Heilongjiang (黑龙江) | Mohe (漠河) | 北极村 | 🌌 Aurora & Snow | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c005&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c005&mode=code) |
| `c006` | Heilongjiang (黑龙江) | Yichun (伊春) | 汤旺河石林 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c006&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c006&mode=code) |
| `c007` | Heilongjiang (黑龙江) | Qiqihaer (齐齐哈尔) | 扎龙湿地 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c007&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c007&mode=code) |
| `c008` | Heilongjiang (黑龙江) | Heihe (黑河) | 瑷珲古城 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c008&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c008&mode=code) |
| `c015` | Jilin (吉林) | Yanbian (延边) | 防川一眼望三国 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c015&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c015&mode=code) |

### North China (19)

| ID | Province / Region | City / Area | Landmark | Default FX | Live Preview |
| --- | --- | --- | --- | --- | --- |
| `c009` | Inner Mongolia (内蒙古) | Aershan (阿尔山) | 驼峰岭天池 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c009&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c009&mode=code) |
| `c010` | Inner Mongolia (内蒙古) | Eerguna (额尔古纳) | 白桦林 | 🍁 Falling Leaves | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c010&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c010&mode=code) |
| `c011` | Inner Mongolia (内蒙古) | Genhe (根河) | 敖鲁古雅使鹿部落 | ❄️ Pixel Snow | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c011&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c011&mode=code) |
| `c012` | Inner Mongolia (内蒙古) | Eerduosi (鄂尔多斯) | 响沙湾 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c012&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c012&mode=code) |
| `c013` | Inner Mongolia (内蒙古) | Ejinaqi (额济纳旗) | 胡杨林 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c013&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c013&mode=code) |
| `c014` | Inner Mongolia (内蒙古) | Alashan (阿拉善) | 腾格里沙漠 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c014&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c014&mode=code) |
| `c016` | Beijing (北京) | Jiankouchangcheng (箭扣长城) | 野长城 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c016&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c016&mode=code) |
| `c017` | Tianjin (天津) | Zhuangwangfu (庄王府) | 清代王府建筑群 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c017&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c017&mode=code) |
| `c018` | Tianjin (天津) | Jizhou (蓟州) | 独乐寺 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c018&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c018&mode=code) |
| `c019` | Hebei (河北) | Handanshexian (邯郸涉县) | 娲皇宫 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c019&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c019&mode=code) |
| `c020` | Hebei (河北) | Chongli (崇礼) | 冬奥滑雪场 | ❄️ Pixel Snow | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c020&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c020&mode=code) |
| `c021` | Hebei (河北) | Panjiakou (潘家口) | 水下长城 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c021&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c021&mode=code) |
| `c022` | Hebei (河北) | Chengdebashang (承德坝上) | 木兰围场 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c022&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c022&mode=code) |
| `c023` | Beijing (北京) | Mentougoucuandixia (门头沟爨底下) | 明清古村落 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c023&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c023&mode=code) |
| `c024` | Shanxi (山西) | Yuncheng (运城) | 永乐宫壁画 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c024&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c024&mode=code) |
| `c025` | Shanxi (山西) | Hunyuan (浑源) | 悬空寺 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c025&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c025&mode=code) |
| `c026` | Shanxi (山西) | Daixian (代县) | 雁门关 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c026&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c026&mode=code) |
| `c027` | Shanxi (山西) | Yingxian (应县) | 应县木塔 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c027&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c027&mode=code) |
| `c028` | Shanxi (山西) | Changzhigaopingjincheng (长治/高平/晋城) | 铁佛寺+玉皇庙 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c028&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c028&mode=code) |

### Northwest China (17)

| ID | Province / Region | City / Area | Landmark | Default FX | Live Preview |
| --- | --- | --- | --- | --- | --- |
| `c029` | Shaanxi (陕西) | Hanzhong (汉中) | 龙头山 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c029&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c029&mode=code) |
| `c030` | Shaanxi (陕西) | Baoji (宝鸡) | 法门寺 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c030&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c030&mode=code) |
| `c031` | Shaanxi (陕西) | Yanan (延安) | 南泥湾 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c031&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c031&mode=code) |
| `c032` | Gansu (甘肃) | Zhangye (张掖) | 七彩丹霞 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c032&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c032&mode=code) |
| `c033` | Gansu (甘肃) | Gannan (甘南) | 扎尕那 | 🌫️ Mountain Mist | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c033&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c033&mode=code) |
| `c034` | Gansu (甘肃) | Tianshui (天水) | 麦积山石窟 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c034&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c034&mode=code) |
| `c035` | Gansu (甘肃) | Wuwei (武威) | 天梯山石窟 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c035&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c035&mode=code) |
| `c036` | Qinghai (青海) | Mangyai (茫崖) | 翡翠湖 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c036&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c036&mode=code) |
| `c037` | Qinghai (青海) | Qilianxian (祁连县) | 卓尔山 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c037&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c037&mode=code) |
| `c038` | Qinghai (青海) | Guoluo (果洛) | 年宝玉则 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c038&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c038&mode=code) |
| `c039` | Qinghai (青海) | Delingha (德令哈) | 托素湖 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c039&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c039&mode=code) |
| `c040` | Ningxia (宁夏) | Zhongwei (中卫) | 沙坡头 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c040&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c040&mode=code) |
| `c041` | Ningxia (宁夏) | Helanshan (贺兰山) | 贺兰山岩画 | 🏜️ Desert Sand | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c041&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c041&mode=code) |
| `c042` | Xinjiang (新疆) | Yili (伊犁) | 那拉提草原 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c042&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c042&mode=code) |
| `c043` | Xinjiang (新疆) | Kashi (喀什) | 老城 | 🏜️ Desert Sand | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c043&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c043&mode=code) |
| `c044` | Xinjiang (新疆) | Taxian (塔县) | 白沙湖 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c044&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c044&mode=code) |
| `c045` | Xinjiang (新疆) | Balikun (巴里坤) | 巴里坤湖 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c045&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c045&mode=code) |

### East China (19)

| ID | Province / Region | City / Area | Landmark | Default FX | Live Preview |
| --- | --- | --- | --- | --- | --- |
| `c046` | Shanghai (上海) | Chongmingdao (崇明岛) | 东滩湿地 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c046&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c046&mode=code) |
| `c047` | Jiangsu (江苏) | Liyang (溧阳) | 南山竹海 | 🌫️ Mountain Mist | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c047&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c047&mode=code) |
| `c048` | Jiangsu (江苏) | Suzhou (苏州) | 小园林（艺圃/耦园） | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c048&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c048&mode=code) |
| `c049` | Jiangsu (江苏) | Yangzhou (扬州) | 瘦西湖 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c049&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c049&mode=code) |
| `c050` | Zhejiang (浙江) | Lishui (丽水) | 云和梯田 | 🌫️ Mountain Mist | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c050&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c050&mode=code) |
| `c051` | Zhejiang (浙江) | Zhoushan (舟山) | 东极岛 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c051&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c051&mode=code) |
| `c052` | Zhejiang (浙江) | Nanxun (南浔) | 南浔古镇 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c052&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c052&mode=code) |
| `c053` | Zhejiang (浙江) | Quzhounianbadu (衢州廿八都) | 廿八都古镇 | 🌫️ Mountain Mist | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c053&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c053&mode=code) |
| `c054` | Anhui (安徽) | Shexianyixianjixi (歙县/黟县/绩溪) | 宏村+龙川 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c054&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c054&mode=code) |
| `c055` | Anhui (安徽) | Ningguo (宁国) | 储家滩 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c055&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c055&mode=code) |
| `c056` | Fujian (福建) | Xiapu (霞浦) | 杨家溪 | 🌫️ Mountain Mist | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c056&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c056&mode=code) |
| `c057` | Fujian (福建) | Pingtan (平潭) | 坛南湾 | ✨ Stars & Blue Tears | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c057&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c057&mode=code) |
| `c058` | Fujian (福建) | Fuzhou (福州) | 三坊七巷 | 🏮 Stars & Warm Lights | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c058&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c058&mode=code) |
| `c059` | Fujian (福建) | Zhangzhou (漳州) | 东山岛 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c059&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c059&mode=code) |
| `c060` | Shandong (山东) | Weihai (威海) | 环海路 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c060&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c060&mode=code) |
| `c061` | Shandong (山东) | Qingdao (青岛) | 崂山 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c061&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c061&mode=code) |
| `c062` | Shandong (山东) | Yantai (烟台) | 长岛 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c062&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c062&mode=code) |
| `c063` | Jiangxi (江西) | Wugongshan (武功山) | 高山草甸 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c063&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c063&mode=code) |
| `c064` | Jiangxi (江西) | Jingdezhen (景德镇) | 古窑民俗博览区 | 🏮 Stars & Warm Lights | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c064&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c064&mode=code) |

### Central China (6)

| ID | Province / Region | City / Area | Landmark | Default FX | Live Preview |
| --- | --- | --- | --- | --- | --- |
| `c065` | Henan (河南) | Luoyang (洛阳) | 龙门石窟 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c065&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c065&mode=code) |
| `c066` | Henan (河南) | Anyang (安阳) | 殷墟 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c066&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c066&mode=code) |
| `c067` | Hubei (湖北) | Enshi (恩施) | 屏山峡谷 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c067&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c067&mode=code) |
| `c068` | Hubei (湖北) | Zigui (秭归) | 三峡大坝 | 💦 Waterfall Spray | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c068&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c068&mode=code) |
| `c069` | Hunan (湖南) | Chenzhou (郴州) | 小东江 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c069&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c069&mode=code) |
| `c070` | Hunan (湖南) | Fenghuang (凤凰) | 沱江夜景 | 🏮 Stars & Warm Lights | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c070&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c070&mode=code) |

### South China (9)

| ID | Province / Region | City / Area | Landmark | Default FX | Live Preview |
| --- | --- | --- | --- | --- | --- |
| `c071` | Guangdong (广东) | Nanaodao (南澳岛) | 环岛公路 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c071&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c071&mode=code) |
| `c072` | Guangdong (广东) | Zhanjiang (湛江) | 硇洲岛 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c072&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c072&mode=code) |
| `c073` | Guangdong (广东) | Chaozhoushantou (潮州/汕头) | 牌坊街 | 🏮 Stars & Warm Lights | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c073&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c073&mode=code) |
| `c074` | Guangdong (广东) | Meizhousongkou (梅州松口) | 松口古镇 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c074&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c074&mode=code) |
| `c075` | Guangdong (广东) | Maoming (茂名) | 放鸡岛 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c075&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c075&mode=code) |
| `c076` | Guangxi (广西) | Chongzuo (崇左) | 德天瀑布 | 💦 Waterfall Spray | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c076&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c076&mode=code) |
| `c077` | Guangxi (广西) | Beihai (北海) | 涠洲岛 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c077&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c077&mode=code) |
| `c078` | Hainan (海南) | Wenchang (文昌) | 铜鼓岭 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c078&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c078&mode=code) |
| `c079` | Hainan (海南) | Wanning (万宁) | 日月湾 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c079&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c079&mode=code) |

### Southwest China (15)

| ID | Province / Region | City / Area | Landmark | Default FX | Live Preview |
| --- | --- | --- | --- | --- | --- |
| `c080` | Yunnan (云南) | Shaxi (沙溪) | 寺登街 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c080&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c080&mode=code) |
| `c081` | Yunnan (云南) | Jianshui (建水) | 朱家花园 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c081&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c081&mode=code) |
| `c082` | Yunnan (云南) | Puzhehei (普者黑) | 荷花田 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c082&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c082&mode=code) |
| `c083` | Yunnan (云南) | Yuanyang (元阳) | 哈尼梯田 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c083&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c083&mode=code) |
| `c084` | Yunnan (云南) | Bingzhongluo (丙中洛) | 怒江大峡谷 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c084&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c084&mode=code) |
| `c085` | Yunnan (云南) | Yubeng (雨崩) | 神瀑 | 💦 Waterfall Spray | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c085&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c085&mode=code) |
| `c086` | Guizhou (贵州) | Libo (荔波) | 小七孔 | 💦 Waterfall Spray | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c086&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c086&mode=code) |
| `c087` | Guizhou (贵州) | Xingyi (兴义) | 万峰林 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c087&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c087&mode=code) |
| `c088` | Guizhou (贵州) | Zhaoxing (肇兴) | 侗寨鼓楼群 | 🏮 Stars & Warm Lights | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c088&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c088&mode=code) |
| `c089` | Guizhou (贵州) | Zhenyuan (镇远) | 舞阳河古城 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c089&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c089&mode=code) |
| `c090` | Sichuan (四川) | Daochengyading (稻城亚丁) | 牛奶海 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c090&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c090&mode=code) |
| `c091` | Sichuan (四川) | Seda (色达) | 喇荣五明佛学院 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c091&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c091&mode=code) |
| `c092` | Sichuan (四川) | Chuanxixiaohuanxian (川西小环线) | 四姑娘山 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c092&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c092&mode=code) |
| `c101` | Chongqing (重庆) | Chongqing (重庆) | 洪崖洞与魔幻8D山城 | 🏮 Stars & Warm Lights | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c101&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c101&mode=code) |
| `c102` | Tibet (西藏) | Lasa (拉萨) | 布达拉宫日光之城 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c102&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c102&mode=code) |

### Hong Kong, Macao & Taiwan (8)

| ID | Province / Region | City / Area | Landmark | Default FX | Live Preview |
| --- | --- | --- | --- | --- | --- |
| `c093` | Hong Kong, China (中国香港) | Mailihaojing (麦理浩径) | 西贡段 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c093&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c093&mode=code) |
| `c094` | Hong Kong, China (中国香港) | Daao (大澳) | 水上棚屋 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c094&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c094&mode=code) |
| `c095` | Hong Kong, China (中国香港) | Xigong (西贡) | 西贡海 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c095&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c095&mode=code) |
| `c096` | Macao, China (中国澳门) | Luhuan (路环) | 黑沙海滩+九澳村 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c096&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c096&mode=code) |
| `c097` | Macao, China (中国澳门) | Dasanba (大三巴) | 圣保罗遗址 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c097&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c097&mode=code) |
| `c098` | Taiwan, China (中国台湾) | Hualian (花莲) | 太鲁阁 | 💦 Waterfall Spray | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c098&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c098&mode=code) |
| `c099` | Taiwan, China (中国台湾) | Taidong (台东) | 伯朗大道 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c099&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c099&mode=code) |
| `c100` | Taiwan, China (中国台湾) | Jinmen (金门) | 翟山坑道 | ☁️ Clouds & Birds | [WebP Preview](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c100&mode=webp) · [16-bit Animated](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c100&mode=code) |

## License

- **Visual Assets** (`webp/`, `code16bit/data.all.js`, `code16bit/by-city/`, `data/`): [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (free for personal & commercial use with attribution)
- **Source Code** (`code16bit/player.js` & gallery files): [MIT License](LICENSE)
