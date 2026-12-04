[English](README.md) | **简体中文**

# China 102 Cities Pixel Art（中国 102 城 16-bit 地标像素画素材库）

![China 102 Cities 16-bit Pixel Art](preview_102_cities.webp)

覆盖全国 34 个省级行政区的 **102 座中国城市地标 16-bit 像素画**，风格统一，完全与业务解耦，同时提供两种形态供网页、小工具（含纯离线 H5 容器）、桌面组件与独立游戏直接调用：

1. **高清静态图包（`webp/`）**：102 张 `480×270` WebP 图片，文件按 `编号_城市_景点.webp` 命名（如 `c001_锦州_笔架山天桥.webp`），平均单张仅 ~23 KB，总计约 2.3 MB。
2. **16-bit 动态代码画包（`code16bit/`）**：102 城 `192×108` 48 色索引调色板 + RLE 无损像素流，附带 9 种轻度环境微动效（飘雪、极光、飞瀑、蓝眼泪、流雾、秋叶、夜景、流沙、浮云飞鸟），零外链、纯离线运行。

> **在线动态图鉴预览（GitHub Pages）**：[https://mrvx666.github.io/china-102-cities-pixel-art/](https://mrvx666.github.io/china-102-cities-pixel-art/)（支持 `?city=c001&mode=code` 或 `?city=c001&mode=webp` 直达任意城市画面，也可下载后双击根目录 `index.html` 离线浏览）

## 目录结构

```text
china-102-cities-pixel-art/
├── data/
│   ├── cities.json          # 102 城纯地理与美术元数据（JSON）
│   └── cities.js            # 同份数据的全局/UMD 版本（window.CHINA_102_CITIES）
├── webp/                    # 【独立图片包】c001_锦州_笔架山天桥.webp ~ c102_拉萨_布达拉宫日光之城.webp
├── code16bit/               # 【独立 16-bit 动态代码画包】
│   ├── data.all.js          # 102 城合并像素流数据包（window.CHINA_102_PIXEL_PACK）
│   ├── player.js            # 极简播放器（零依赖、无内联脚本、支持多实例）
│   └── by-city/             # 按单城拆分的 c001_锦州_笔架山天桥.json ~ c102_拉萨_布达拉宫日光之城.json
├── preview_102_cities.webp  # 102 城拼图总览图
├── index.html               # 102 城在线/离线像素图鉴墙
├── gallery.css / gallery.js
├── README.md                # 英文文档
├── README.zh-CN.md          # 中文文档
├── package.json
└── LICENSE
```

## 快速调用（小工具 / 纯静态 H5 零构建直接用）

### 方式 A：调用 16-bit 动态代码画（整包）

将 `code16bit/data.all.js` 和 `code16bit/player.js` 放入项目目录：

```html
<canvas id="city-art" width="192" height="108" style="image-rendering: pixelated;"></canvas>
<script src="./code16bit/data.all.js"></script>
<script src="./code16bit/player.js"></script>
<script>
  const player = China102Pixel.createPlayer();
  player.loadPack(window.CHINA_102_PIXEL_PACK);

  // 播放指定城市（自动匹配默认氛围动效）
  player.play(document.getElementById('city-art'), 'c001');

  // 也可覆盖动效：'clouds' | 'night' | 'snow' | 'autumn' | 'mist' | 'waterfall' | 'aurora' | 'bluetears' | 'desert' | 'none'
  player.play(document.getElementById('city-art'), 'c001', { effect: 'snow' });

  // 静态绘制或获取离屏 Canvas（适合导出分享卡片）
  const offscreen = player.decode('c001');
</script>
```

### 方式 B：只挑几座城（按需单城加载）

直接拷贝 `code16bit/by-city/` 中对应的城市 JSON（如 `c001_锦州_笔架山天桥.json`）：

```js
const player = China102Pixel.createPlayer();
player.registerCity(cityJson);
player.play(canvasEl, cityJson.id);
```

### 方式 C：调用 480×270 高清 WebP 图片包

将 `webp/` 与 `data/cities.js`（或 `data/cities.json`）放入项目：

```js
const city = window.CHINA_102_CITIES.find(c => c.id === 'c001');
imgEl.src = './webp/' + encodeURIComponent(city.webp);
```

## Player API 速查

| 方法 | 说明 |
| --- | --- |
| `China102Pixel.createPlayer(opts?)` | 创建播放器实例（支持 `{ cacheLimit: 12, fps: 13, respectReducedMotion: true }`） |
| `player.loadPack(pack)` | 载入 `CHINA_102_PIXEL_PACK` 整包数据 |
| `player.registerCity(cityJson)` | 注册单城 `by-city/*.json` 数据 |
| `player.registerEffect(name, fn)` | 注册自定义像素微动效 `(ctx, W, H, tSec, seed) => void` |
| `player.play(canvas, id, opts?)` | 在目标 `<canvas>` 上播放动态像素画 |
| `player.drawStatic(canvas, id)` | 在目标 `<canvas>` 上绘制静态像素画 |
| `player.decode(id)` | 返回该城市的离屏 `<canvas>`（带 LRU 缓存） |
| `player.stop(canvas)` / `player.stopAll()` | 停止指定或全部画布动画 |
| `player.setPaused(bool)` | 全局暂停/恢复（建议绑定 `document.visibilitychange` 省电） |

## 102 城地标完整目录（点击直达在线图像预览）

### 东北（9 城）

| 编号 | 省份 | 城市/地区 | 景点/地标 | 默认动效 | 在线直接预览 |
| --- | --- | --- | --- | --- | --- |
| `c001` | 辽宁 | 锦州 | 笔架山天桥 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c001&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c001&mode=code) |
| `c002` | 辽宁 | 本溪 | 关门山红叶 | 🍁 飘落秋叶 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c002&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c002&mode=code) |
| `c003` | 吉林 | 长白山 | 天池 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c003&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c003&mode=code) |
| `c004` | 吉林 | 蛟河 | 红叶谷 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c004&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c004&mode=code) |
| `c005` | 黑龙江 | 漠河 | 北极村 | 🌌 极光+飘雪 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c005&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c005&mode=code) |
| `c006` | 黑龙江 | 伊春 | 汤旺河石林 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c006&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c006&mode=code) |
| `c007` | 黑龙江 | 齐齐哈尔 | 扎龙湿地 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c007&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c007&mode=code) |
| `c008` | 黑龙江 | 黑河 | 瑷珲古城 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c008&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c008&mode=code) |
| `c015` | 吉林 | 延边 | 防川一眼望三国 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c015&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c015&mode=code) |

### 华北（19 城）

| 编号 | 省份 | 城市/地区 | 景点/地标 | 默认动效 | 在线直接预览 |
| --- | --- | --- | --- | --- | --- |
| `c009` | 内蒙古 | 阿尔山 | 驼峰岭天池 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c009&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c009&mode=code) |
| `c010` | 内蒙古 | 额尔古纳 | 白桦林 | 🍁 飘落秋叶 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c010&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c010&mode=code) |
| `c011` | 内蒙古 | 根河 | 敖鲁古雅使鹿部落 | ❄️ 像素飘雪 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c011&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c011&mode=code) |
| `c012` | 内蒙古 | 鄂尔多斯 | 响沙湾 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c012&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c012&mode=code) |
| `c013` | 内蒙古 | 额济纳旗 | 胡杨林 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c013&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c013&mode=code) |
| `c014` | 内蒙古 | 阿拉善 | 腾格里沙漠 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c014&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c014&mode=code) |
| `c016` | 北京 | 箭扣长城 | 野长城 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c016&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c016&mode=code) |
| `c017` | 天津 | 庄王府 | 清代王府建筑群 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c017&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c017&mode=code) |
| `c018` | 天津 | 蓟州 | 独乐寺 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c018&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c018&mode=code) |
| `c019` | 河北 | 邯郸涉县 | 娲皇宫 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c019&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c019&mode=code) |
| `c020` | 河北 | 崇礼 | 冬奥滑雪场 | ❄️ 像素飘雪 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c020&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c020&mode=code) |
| `c021` | 河北 | 潘家口 | 水下长城 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c021&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c021&mode=code) |
| `c022` | 河北 | 承德坝上 | 木兰围场 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c022&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c022&mode=code) |
| `c023` | 北京 | 门头沟爨底下 | 明清古村落 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c023&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c023&mode=code) |
| `c024` | 山西 | 运城 | 永乐宫壁画 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c024&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c024&mode=code) |
| `c025` | 山西 | 浑源 | 悬空寺 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c025&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c025&mode=code) |
| `c026` | 山西 | 代县 | 雁门关 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c026&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c026&mode=code) |
| `c027` | 山西 | 应县 | 应县木塔 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c027&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c027&mode=code) |
| `c028` | 山西 | 长治/高平/晋城 | 铁佛寺+玉皇庙 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c028&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c028&mode=code) |

### 西北（17 城）

| 编号 | 省份 | 城市/地区 | 景点/地标 | 默认动效 | 在线直接预览 |
| --- | --- | --- | --- | --- | --- |
| `c029` | 陕西 | 汉中 | 龙头山 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c029&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c029&mode=code) |
| `c030` | 陕西 | 宝鸡 | 法门寺 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c030&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c030&mode=code) |
| `c031` | 陕西 | 延安 | 南泥湾 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c031&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c031&mode=code) |
| `c032` | 甘肃 | 张掖 | 七彩丹霞 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c032&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c032&mode=code) |
| `c033` | 甘肃 | 甘南 | 扎尕那 | 🌫️ 山间流雾 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c033&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c033&mode=code) |
| `c034` | 甘肃 | 天水 | 麦积山石窟 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c034&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c034&mode=code) |
| `c035` | 甘肃 | 武威 | 天梯山石窟 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c035&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c035&mode=code) |
| `c036` | 青海 | 茫崖 | 翡翠湖 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c036&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c036&mode=code) |
| `c037` | 青海 | 祁连县 | 卓尔山 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c037&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c037&mode=code) |
| `c038` | 青海 | 果洛 | 年宝玉则 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c038&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c038&mode=code) |
| `c039` | 青海 | 德令哈 | 托素湖 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c039&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c039&mode=code) |
| `c040` | 宁夏 | 中卫 | 沙坡头 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c040&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c040&mode=code) |
| `c041` | 宁夏 | 贺兰山 | 贺兰山岩画 | 🏜️ 大漠流沙 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c041&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c041&mode=code) |
| `c042` | 新疆 | 伊犁 | 那拉提草原 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c042&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c042&mode=code) |
| `c043` | 新疆 | 喀什 | 老城 | 🏜️ 大漠流沙 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c043&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c043&mode=code) |
| `c044` | 新疆 | 塔县 | 白沙湖 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c044&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c044&mode=code) |
| `c045` | 新疆 | 巴里坤 | 巴里坤湖 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c045&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c045&mode=code) |

### 华东（19 城）

| 编号 | 省份 | 城市/地区 | 景点/地标 | 默认动效 | 在线直接预览 |
| --- | --- | --- | --- | --- | --- |
| `c046` | 上海 | 崇明岛 | 东滩湿地 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c046&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c046&mode=code) |
| `c047` | 江苏 | 溧阳 | 南山竹海 | 🌫️ 山间流雾 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c047&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c047&mode=code) |
| `c048` | 江苏 | 苏州 | 小园林（艺圃/耦园） | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c048&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c048&mode=code) |
| `c049` | 江苏 | 扬州 | 瘦西湖 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c049&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c049&mode=code) |
| `c050` | 浙江 | 丽水 | 云和梯田 | 🌫️ 山间流雾 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c050&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c050&mode=code) |
| `c051` | 浙江 | 舟山 | 东极岛 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c051&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c051&mode=code) |
| `c052` | 浙江 | 南浔 | 南浔古镇 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c052&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c052&mode=code) |
| `c053` | 浙江 | 衢州廿八都 | 廿八都古镇 | 🌫️ 山间流雾 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c053&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c053&mode=code) |
| `c054` | 安徽 | 歙县/黟县/绩溪 | 宏村+龙川 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c054&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c054&mode=code) |
| `c055` | 安徽 | 宁国 | 储家滩 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c055&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c055&mode=code) |
| `c056` | 福建 | 霞浦 | 杨家溪 | 🌫️ 山间流雾 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c056&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c056&mode=code) |
| `c057` | 福建 | 平潭 | 坛南湾 | ✨ 星空+蓝眼泪 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c057&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c057&mode=code) |
| `c058` | 福建 | 福州 | 三坊七巷 | 🏮 星空+暖灯 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c058&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c058&mode=code) |
| `c059` | 福建 | 漳州 | 东山岛 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c059&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c059&mode=code) |
| `c060` | 山东 | 威海 | 环海路 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c060&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c060&mode=code) |
| `c061` | 山东 | 青岛 | 崂山 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c061&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c061&mode=code) |
| `c062` | 山东 | 烟台 | 长岛 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c062&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c062&mode=code) |
| `c063` | 江西 | 武功山 | 高山草甸 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c063&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c063&mode=code) |
| `c064` | 江西 | 景德镇 | 古窑民俗博览区 | 🏮 星空+暖灯 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c064&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c064&mode=code) |

### 华中（6 城）

| 编号 | 省份 | 城市/地区 | 景点/地标 | 默认动效 | 在线直接预览 |
| --- | --- | --- | --- | --- | --- |
| `c065` | 河南 | 洛阳 | 龙门石窟 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c065&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c065&mode=code) |
| `c066` | 河南 | 安阳 | 殷墟 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c066&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c066&mode=code) |
| `c067` | 湖北 | 恩施 | 屏山峡谷 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c067&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c067&mode=code) |
| `c068` | 湖北 | 秭归 | 三峡大坝 | 💦 飞瀑水雾 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c068&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c068&mode=code) |
| `c069` | 湖南 | 郴州 | 小东江 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c069&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c069&mode=code) |
| `c070` | 湖南 | 凤凰 | 沱江夜景 | 🏮 星空+暖灯 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c070&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c070&mode=code) |

### 华南（9 城）

| 编号 | 省份 | 城市/地区 | 景点/地标 | 默认动效 | 在线直接预览 |
| --- | --- | --- | --- | --- | --- |
| `c071` | 广东 | 南澳岛 | 环岛公路 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c071&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c071&mode=code) |
| `c072` | 广东 | 湛江 | 硇洲岛 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c072&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c072&mode=code) |
| `c073` | 广东 | 潮州/汕头 | 牌坊街 | 🏮 星空+暖灯 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c073&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c073&mode=code) |
| `c074` | 广东 | 梅州松口 | 松口古镇 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c074&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c074&mode=code) |
| `c075` | 广东 | 茂名 | 放鸡岛 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c075&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c075&mode=code) |
| `c076` | 广西 | 崇左 | 德天瀑布 | 💦 飞瀑水雾 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c076&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c076&mode=code) |
| `c077` | 广西 | 北海 | 涠洲岛 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c077&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c077&mode=code) |
| `c078` | 海南 | 文昌 | 铜鼓岭 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c078&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c078&mode=code) |
| `c079` | 海南 | 万宁 | 日月湾 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c079&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c079&mode=code) |

### 西南（15 城）

| 编号 | 省份 | 城市/地区 | 景点/地标 | 默认动效 | 在线直接预览 |
| --- | --- | --- | --- | --- | --- |
| `c080` | 云南 | 沙溪 | 寺登街 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c080&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c080&mode=code) |
| `c081` | 云南 | 建水 | 朱家花园 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c081&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c081&mode=code) |
| `c082` | 云南 | 普者黑 | 荷花田 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c082&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c082&mode=code) |
| `c083` | 云南 | 元阳 | 哈尼梯田 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c083&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c083&mode=code) |
| `c084` | 云南 | 丙中洛 | 怒江大峡谷 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c084&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c084&mode=code) |
| `c085` | 云南 | 雨崩 | 神瀑 | 💦 飞瀑水雾 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c085&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c085&mode=code) |
| `c086` | 贵州 | 荔波 | 小七孔 | 💦 飞瀑水雾 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c086&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c086&mode=code) |
| `c087` | 贵州 | 兴义 | 万峰林 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c087&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c087&mode=code) |
| `c088` | 贵州 | 肇兴 | 侗寨鼓楼群 | 🏮 星空+暖灯 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c088&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c088&mode=code) |
| `c089` | 贵州 | 镇远 | 舞阳河古城 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c089&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c089&mode=code) |
| `c090` | 四川 | 稻城亚丁 | 牛奶海 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c090&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c090&mode=code) |
| `c091` | 四川 | 色达 | 喇荣五明佛学院 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c091&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c091&mode=code) |
| `c092` | 四川 | 川西小环线 | 四姑娘山 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c092&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c092&mode=code) |
| `c101` | 重庆 | 重庆 | 洪崖洞与魔幻8D山城 | 🏮 星空+暖灯 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c101&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c101&mode=code) |
| `c102` | 西藏 | 拉萨 | 布达拉宫日光之城 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c102&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c102&mode=code) |

### 港澳台（8 城）

| 编号 | 省份 | 城市/地区 | 景点/地标 | 默认动效 | 在线直接预览 |
| --- | --- | --- | --- | --- | --- |
| `c093` | 中国香港 | 麦理浩径 | 西贡段 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c093&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c093&mode=code) |
| `c094` | 中国香港 | 大澳 | 水上棚屋 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c094&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c094&mode=code) |
| `c095` | 中国香港 | 西贡 | 西贡海 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c095&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c095&mode=code) |
| `c096` | 中国澳门 | 路环 | 黑沙海滩+九澳村 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c096&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c096&mode=code) |
| `c097` | 中国澳门 | 大三巴 | 圣保罗遗址 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c097&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c097&mode=code) |
| `c098` | 中国台湾 | 花莲 | 太鲁阁 | 💦 飞瀑水雾 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c098&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c098&mode=code) |
| `c099` | 中国台湾 | 台东 | 伯朗大道 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c099&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c099&mode=code) |
| `c100` | 中国台湾 | 金门 | 翟山坑道 | ☁️ 浮云+飞鸟 | [WebP 高清预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c100&mode=webp) · [16-bit 动态预览](https://mrvx666.github.io/china-102-cities-pixel-art/?city=c100&mode=code) |

## 开源协议

- **视觉资产**（`webp/`、`code16bit/data.all.js`、`code16bit/by-city/`、`data/`）：[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)（允许商用与二改，保留署名即可）
- **代码文件**（`code16bit/player.js` 与图鉴预览页）：[MIT License](LICENSE)
