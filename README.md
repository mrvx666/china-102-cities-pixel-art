# China 102 Cities Pixel Art（中国 102 城 16-bit 地标像素画素材库）

![China 102 Cities 16-bit Pixel Art](preview_102_cities.webp)

覆盖全国 34 个省级行政区的 **102 座中国城市地标 16-bit 像素画**，风格统一，完全与业务解耦，同时提供两种形态供网页、小工具（含纯离线 H5 容器）、桌面组件与独立游戏直接调用：

1. **高清静态图包（`webp/`）**：102 张 `480×270` WebP 图片，文件按 `编号_城市_景点.webp` 命名（如 `c001_锦州_笔架山天桥.webp`），平均单张仅 ~23 KB，总计约 2.3 MB。
2. **16-bit 动态代码画包（`code16bit/`）**：102 城 `192×108` 48 色索引调色板 + RLE 无损像素流，附带 9 种轻度环境微动效（飘雪、极光、飞瀑、蓝眼泪、流雾、秋叶、夜景、流沙、浮云飞鸟），零外链、纯离线运行。

> 在线动态图鉴预览（GitHub Pages）：[https://mrvx666.github.io/china-102-cities-pixel-art/](https://mrvx666.github.io/china-102-cities-pixel-art/)（也可下载后双击根目录 `index.html` 离线浏览）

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

## 102 城地标完整目录（34 省 · 8 大区）

### 东北（9 城）

| 编号 | 省份 | 城市/地区 | 景点/地标 | 默认动效 | 素材文件 |
| --- | --- | --- | --- | --- | --- |
| `c001` | 辽宁 | 锦州 | 笔架山天桥 | ☁️ 浮云+飞鸟 | [WebP](webp/c001_%E9%94%A6%E5%B7%9E_%E7%AC%94%E6%9E%B6%E5%B1%B1%E5%A4%A9%E6%A1%A5.webp) · [16-bit JSON](code16bit/by-city/c001_%E9%94%A6%E5%B7%9E_%E7%AC%94%E6%9E%B6%E5%B1%B1%E5%A4%A9%E6%A1%A5.json) |
| `c002` | 辽宁 | 本溪 | 关门山红叶 | 🍁 飘落秋叶 | [WebP](webp/c002_%E6%9C%AC%E6%BA%AA_%E5%85%B3%E9%97%A8%E5%B1%B1%E7%BA%A2%E5%8F%B6.webp) · [16-bit JSON](code16bit/by-city/c002_%E6%9C%AC%E6%BA%AA_%E5%85%B3%E9%97%A8%E5%B1%B1%E7%BA%A2%E5%8F%B6.json) |
| `c003` | 吉林 | 长白山 | 天池 | ☁️ 浮云+飞鸟 | [WebP](webp/c003_%E9%95%BF%E7%99%BD%E5%B1%B1_%E5%A4%A9%E6%B1%A0.webp) · [16-bit JSON](code16bit/by-city/c003_%E9%95%BF%E7%99%BD%E5%B1%B1_%E5%A4%A9%E6%B1%A0.json) |
| `c004` | 吉林 | 蛟河 | 红叶谷 | ☁️ 浮云+飞鸟 | [WebP](webp/c004_%E8%9B%9F%E6%B2%B3_%E7%BA%A2%E5%8F%B6%E8%B0%B7.webp) · [16-bit JSON](code16bit/by-city/c004_%E8%9B%9F%E6%B2%B3_%E7%BA%A2%E5%8F%B6%E8%B0%B7.json) |
| `c005` | 黑龙江 | 漠河 | 北极村 | 🌌 极光+飘雪 | [WebP](webp/c005_%E6%BC%A0%E6%B2%B3_%E5%8C%97%E6%9E%81%E6%9D%91.webp) · [16-bit JSON](code16bit/by-city/c005_%E6%BC%A0%E6%B2%B3_%E5%8C%97%E6%9E%81%E6%9D%91.json) |
| `c006` | 黑龙江 | 伊春 | 汤旺河石林 | ☁️ 浮云+飞鸟 | [WebP](webp/c006_%E4%BC%8A%E6%98%A5_%E6%B1%A4%E6%97%BA%E6%B2%B3%E7%9F%B3%E6%9E%97.webp) · [16-bit JSON](code16bit/by-city/c006_%E4%BC%8A%E6%98%A5_%E6%B1%A4%E6%97%BA%E6%B2%B3%E7%9F%B3%E6%9E%97.json) |
| `c007` | 黑龙江 | 齐齐哈尔 | 扎龙湿地 | ☁️ 浮云+飞鸟 | [WebP](webp/c007_%E9%BD%90%E9%BD%90%E5%93%88%E5%B0%94_%E6%89%8E%E9%BE%99%E6%B9%BF%E5%9C%B0.webp) · [16-bit JSON](code16bit/by-city/c007_%E9%BD%90%E9%BD%90%E5%93%88%E5%B0%94_%E6%89%8E%E9%BE%99%E6%B9%BF%E5%9C%B0.json) |
| `c008` | 黑龙江 | 黑河 | 瑷珲古城 | ☁️ 浮云+飞鸟 | [WebP](webp/c008_%E9%BB%91%E6%B2%B3_%E7%91%B7%E7%8F%B2%E5%8F%A4%E5%9F%8E.webp) · [16-bit JSON](code16bit/by-city/c008_%E9%BB%91%E6%B2%B3_%E7%91%B7%E7%8F%B2%E5%8F%A4%E5%9F%8E.json) |
| `c015` | 吉林 | 延边 | 防川一眼望三国 | ☁️ 浮云+飞鸟 | [WebP](webp/c015_%E5%BB%B6%E8%BE%B9_%E9%98%B2%E5%B7%9D%E4%B8%80%E7%9C%BC%E6%9C%9B%E4%B8%89%E5%9B%BD.webp) · [16-bit JSON](code16bit/by-city/c015_%E5%BB%B6%E8%BE%B9_%E9%98%B2%E5%B7%9D%E4%B8%80%E7%9C%BC%E6%9C%9B%E4%B8%89%E5%9B%BD.json) |

### 华北（19 城）

| 编号 | 省份 | 城市/地区 | 景点/地标 | 默认动效 | 素材文件 |
| --- | --- | --- | --- | --- | --- |
| `c009` | 内蒙古 | 阿尔山 | 驼峰岭天池 | ☁️ 浮云+飞鸟 | [WebP](webp/c009_%E9%98%BF%E5%B0%94%E5%B1%B1_%E9%A9%BC%E5%B3%B0%E5%B2%AD%E5%A4%A9%E6%B1%A0.webp) · [16-bit JSON](code16bit/by-city/c009_%E9%98%BF%E5%B0%94%E5%B1%B1_%E9%A9%BC%E5%B3%B0%E5%B2%AD%E5%A4%A9%E6%B1%A0.json) |
| `c010` | 内蒙古 | 额尔古纳 | 白桦林 | 🍁 飘落秋叶 | [WebP](webp/c010_%E9%A2%9D%E5%B0%94%E5%8F%A4%E7%BA%B3_%E7%99%BD%E6%A1%A6%E6%9E%97.webp) · [16-bit JSON](code16bit/by-city/c010_%E9%A2%9D%E5%B0%94%E5%8F%A4%E7%BA%B3_%E7%99%BD%E6%A1%A6%E6%9E%97.json) |
| `c011` | 内蒙古 | 根河 | 敖鲁古雅使鹿部落 | ❄️ 像素飘雪 | [WebP](webp/c011_%E6%A0%B9%E6%B2%B3_%E6%95%96%E9%B2%81%E5%8F%A4%E9%9B%85%E4%BD%BF%E9%B9%BF%E9%83%A8%E8%90%BD.webp) · [16-bit JSON](code16bit/by-city/c011_%E6%A0%B9%E6%B2%B3_%E6%95%96%E9%B2%81%E5%8F%A4%E9%9B%85%E4%BD%BF%E9%B9%BF%E9%83%A8%E8%90%BD.json) |
| `c012` | 内蒙古 | 鄂尔多斯 | 响沙湾 | ☁️ 浮云+飞鸟 | [WebP](webp/c012_%E9%84%82%E5%B0%94%E5%A4%9A%E6%96%AF_%E5%93%8D%E6%B2%99%E6%B9%BE.webp) · [16-bit JSON](code16bit/by-city/c012_%E9%84%82%E5%B0%94%E5%A4%9A%E6%96%AF_%E5%93%8D%E6%B2%99%E6%B9%BE.json) |
| `c013` | 内蒙古 | 额济纳旗 | 胡杨林 | ☁️ 浮云+飞鸟 | [WebP](webp/c013_%E9%A2%9D%E6%B5%8E%E7%BA%B3%E6%97%97_%E8%83%A1%E6%9D%A8%E6%9E%97.webp) · [16-bit JSON](code16bit/by-city/c013_%E9%A2%9D%E6%B5%8E%E7%BA%B3%E6%97%97_%E8%83%A1%E6%9D%A8%E6%9E%97.json) |
| `c014` | 内蒙古 | 阿拉善 | 腾格里沙漠 | ☁️ 浮云+飞鸟 | [WebP](webp/c014_%E9%98%BF%E6%8B%89%E5%96%84_%E8%85%BE%E6%A0%BC%E9%87%8C%E6%B2%99%E6%BC%A0.webp) · [16-bit JSON](code16bit/by-city/c014_%E9%98%BF%E6%8B%89%E5%96%84_%E8%85%BE%E6%A0%BC%E9%87%8C%E6%B2%99%E6%BC%A0.json) |
| `c016` | 北京 | 箭扣长城 | 野长城 | ☁️ 浮云+飞鸟 | [WebP](webp/c016_%E7%AE%AD%E6%89%A3%E9%95%BF%E5%9F%8E_%E9%87%8E%E9%95%BF%E5%9F%8E.webp) · [16-bit JSON](code16bit/by-city/c016_%E7%AE%AD%E6%89%A3%E9%95%BF%E5%9F%8E_%E9%87%8E%E9%95%BF%E5%9F%8E.json) |
| `c017` | 天津 | 庄王府 | 清代王府建筑群 | ☁️ 浮云+飞鸟 | [WebP](webp/c017_%E5%BA%84%E7%8E%8B%E5%BA%9C_%E6%B8%85%E4%BB%A3%E7%8E%8B%E5%BA%9C%E5%BB%BA%E7%AD%91%E7%BE%A4.webp) · [16-bit JSON](code16bit/by-city/c017_%E5%BA%84%E7%8E%8B%E5%BA%9C_%E6%B8%85%E4%BB%A3%E7%8E%8B%E5%BA%9C%E5%BB%BA%E7%AD%91%E7%BE%A4.json) |
| `c018` | 天津 | 蓟州 | 独乐寺 | ☁️ 浮云+飞鸟 | [WebP](webp/c018_%E8%93%9F%E5%B7%9E_%E7%8B%AC%E4%B9%90%E5%AF%BA.webp) · [16-bit JSON](code16bit/by-city/c018_%E8%93%9F%E5%B7%9E_%E7%8B%AC%E4%B9%90%E5%AF%BA.json) |
| `c019` | 河北 | 邯郸涉县 | 娲皇宫 | ☁️ 浮云+飞鸟 | [WebP](webp/c019_%E9%82%AF%E9%83%B8%E6%B6%89%E5%8E%BF_%E5%A8%B2%E7%9A%87%E5%AE%AB.webp) · [16-bit JSON](code16bit/by-city/c019_%E9%82%AF%E9%83%B8%E6%B6%89%E5%8E%BF_%E5%A8%B2%E7%9A%87%E5%AE%AB.json) |
| `c020` | 河北 | 崇礼 | 冬奥滑雪场 | ❄️ 像素飘雪 | [WebP](webp/c020_%E5%B4%87%E7%A4%BC_%E5%86%AC%E5%A5%A5%E6%BB%91%E9%9B%AA%E5%9C%BA.webp) · [16-bit JSON](code16bit/by-city/c020_%E5%B4%87%E7%A4%BC_%E5%86%AC%E5%A5%A5%E6%BB%91%E9%9B%AA%E5%9C%BA.json) |
| `c021` | 河北 | 潘家口 | 水下长城 | ☁️ 浮云+飞鸟 | [WebP](webp/c021_%E6%BD%98%E5%AE%B6%E5%8F%A3_%E6%B0%B4%E4%B8%8B%E9%95%BF%E5%9F%8E.webp) · [16-bit JSON](code16bit/by-city/c021_%E6%BD%98%E5%AE%B6%E5%8F%A3_%E6%B0%B4%E4%B8%8B%E9%95%BF%E5%9F%8E.json) |
| `c022` | 河北 | 承德坝上 | 木兰围场 | ☁️ 浮云+飞鸟 | [WebP](webp/c022_%E6%89%BF%E5%BE%B7%E5%9D%9D%E4%B8%8A_%E6%9C%A8%E5%85%B0%E5%9B%B4%E5%9C%BA.webp) · [16-bit JSON](code16bit/by-city/c022_%E6%89%BF%E5%BE%B7%E5%9D%9D%E4%B8%8A_%E6%9C%A8%E5%85%B0%E5%9B%B4%E5%9C%BA.json) |
| `c023` | 北京 | 门头沟爨底下 | 明清古村落 | ☁️ 浮云+飞鸟 | [WebP](webp/c023_%E9%97%A8%E5%A4%B4%E6%B2%9F%E7%88%A8%E5%BA%95%E4%B8%8B_%E6%98%8E%E6%B8%85%E5%8F%A4%E6%9D%91%E8%90%BD.webp) · [16-bit JSON](code16bit/by-city/c023_%E9%97%A8%E5%A4%B4%E6%B2%9F%E7%88%A8%E5%BA%95%E4%B8%8B_%E6%98%8E%E6%B8%85%E5%8F%A4%E6%9D%91%E8%90%BD.json) |
| `c024` | 山西 | 运城 | 永乐宫壁画 | ☁️ 浮云+飞鸟 | [WebP](webp/c024_%E8%BF%90%E5%9F%8E_%E6%B0%B8%E4%B9%90%E5%AE%AB%E5%A3%81%E7%94%BB.webp) · [16-bit JSON](code16bit/by-city/c024_%E8%BF%90%E5%9F%8E_%E6%B0%B8%E4%B9%90%E5%AE%AB%E5%A3%81%E7%94%BB.json) |
| `c025` | 山西 | 浑源 | 悬空寺 | ☁️ 浮云+飞鸟 | [WebP](webp/c025_%E6%B5%91%E6%BA%90_%E6%82%AC%E7%A9%BA%E5%AF%BA.webp) · [16-bit JSON](code16bit/by-city/c025_%E6%B5%91%E6%BA%90_%E6%82%AC%E7%A9%BA%E5%AF%BA.json) |
| `c026` | 山西 | 代县 | 雁门关 | ☁️ 浮云+飞鸟 | [WebP](webp/c026_%E4%BB%A3%E5%8E%BF_%E9%9B%81%E9%97%A8%E5%85%B3.webp) · [16-bit JSON](code16bit/by-city/c026_%E4%BB%A3%E5%8E%BF_%E9%9B%81%E9%97%A8%E5%85%B3.json) |
| `c027` | 山西 | 应县 | 应县木塔 | ☁️ 浮云+飞鸟 | [WebP](webp/c027_%E5%BA%94%E5%8E%BF_%E5%BA%94%E5%8E%BF%E6%9C%A8%E5%A1%94.webp) · [16-bit JSON](code16bit/by-city/c027_%E5%BA%94%E5%8E%BF_%E5%BA%94%E5%8E%BF%E6%9C%A8%E5%A1%94.json) |
| `c028` | 山西 | 长治/高平/晋城 | 铁佛寺+玉皇庙 | ☁️ 浮云+飞鸟 | [WebP](webp/c028_%E9%95%BF%E6%B2%BB-%E9%AB%98%E5%B9%B3-%E6%99%8B%E5%9F%8E_%E9%93%81%E4%BD%9B%E5%AF%BA%2B%E7%8E%89%E7%9A%87%E5%BA%99.webp) · [16-bit JSON](code16bit/by-city/c028_%E9%95%BF%E6%B2%BB-%E9%AB%98%E5%B9%B3-%E6%99%8B%E5%9F%8E_%E9%93%81%E4%BD%9B%E5%AF%BA%2B%E7%8E%89%E7%9A%87%E5%BA%99.json) |

### 西北（17 城）

| 编号 | 省份 | 城市/地区 | 景点/地标 | 默认动效 | 素材文件 |
| --- | --- | --- | --- | --- | --- |
| `c029` | 陕西 | 汉中 | 龙头山 | ☁️ 浮云+飞鸟 | [WebP](webp/c029_%E6%B1%89%E4%B8%AD_%E9%BE%99%E5%A4%B4%E5%B1%B1.webp) · [16-bit JSON](code16bit/by-city/c029_%E6%B1%89%E4%B8%AD_%E9%BE%99%E5%A4%B4%E5%B1%B1.json) |
| `c030` | 陕西 | 宝鸡 | 法门寺 | ☁️ 浮云+飞鸟 | [WebP](webp/c030_%E5%AE%9D%E9%B8%A1_%E6%B3%95%E9%97%A8%E5%AF%BA.webp) · [16-bit JSON](code16bit/by-city/c030_%E5%AE%9D%E9%B8%A1_%E6%B3%95%E9%97%A8%E5%AF%BA.json) |
| `c031` | 陕西 | 延安 | 南泥湾 | ☁️ 浮云+飞鸟 | [WebP](webp/c031_%E5%BB%B6%E5%AE%89_%E5%8D%97%E6%B3%A5%E6%B9%BE.webp) · [16-bit JSON](code16bit/by-city/c031_%E5%BB%B6%E5%AE%89_%E5%8D%97%E6%B3%A5%E6%B9%BE.json) |
| `c032` | 甘肃 | 张掖 | 七彩丹霞 | ☁️ 浮云+飞鸟 | [WebP](webp/c032_%E5%BC%A0%E6%8E%96_%E4%B8%83%E5%BD%A9%E4%B8%B9%E9%9C%9E.webp) · [16-bit JSON](code16bit/by-city/c032_%E5%BC%A0%E6%8E%96_%E4%B8%83%E5%BD%A9%E4%B8%B9%E9%9C%9E.json) |
| `c033` | 甘肃 | 甘南 | 扎尕那 | 🌫️ 山间流雾 | [WebP](webp/c033_%E7%94%98%E5%8D%97_%E6%89%8E%E5%B0%95%E9%82%A3.webp) · [16-bit JSON](code16bit/by-city/c033_%E7%94%98%E5%8D%97_%E6%89%8E%E5%B0%95%E9%82%A3.json) |
| `c034` | 甘肃 | 天水 | 麦积山石窟 | ☁️ 浮云+飞鸟 | [WebP](webp/c034_%E5%A4%A9%E6%B0%B4_%E9%BA%A6%E7%A7%AF%E5%B1%B1%E7%9F%B3%E7%AA%9F.webp) · [16-bit JSON](code16bit/by-city/c034_%E5%A4%A9%E6%B0%B4_%E9%BA%A6%E7%A7%AF%E5%B1%B1%E7%9F%B3%E7%AA%9F.json) |
| `c035` | 甘肃 | 武威 | 天梯山石窟 | ☁️ 浮云+飞鸟 | [WebP](webp/c035_%E6%AD%A6%E5%A8%81_%E5%A4%A9%E6%A2%AF%E5%B1%B1%E7%9F%B3%E7%AA%9F.webp) · [16-bit JSON](code16bit/by-city/c035_%E6%AD%A6%E5%A8%81_%E5%A4%A9%E6%A2%AF%E5%B1%B1%E7%9F%B3%E7%AA%9F.json) |
| `c036` | 青海 | 茫崖 | 翡翠湖 | ☁️ 浮云+飞鸟 | [WebP](webp/c036_%E8%8C%AB%E5%B4%96_%E7%BF%A1%E7%BF%A0%E6%B9%96.webp) · [16-bit JSON](code16bit/by-city/c036_%E8%8C%AB%E5%B4%96_%E7%BF%A1%E7%BF%A0%E6%B9%96.json) |
| `c037` | 青海 | 祁连县 | 卓尔山 | ☁️ 浮云+飞鸟 | [WebP](webp/c037_%E7%A5%81%E8%BF%9E%E5%8E%BF_%E5%8D%93%E5%B0%94%E5%B1%B1.webp) · [16-bit JSON](code16bit/by-city/c037_%E7%A5%81%E8%BF%9E%E5%8E%BF_%E5%8D%93%E5%B0%94%E5%B1%B1.json) |
| `c038` | 青海 | 果洛 | 年宝玉则 | ☁️ 浮云+飞鸟 | [WebP](webp/c038_%E6%9E%9C%E6%B4%9B_%E5%B9%B4%E5%AE%9D%E7%8E%89%E5%88%99.webp) · [16-bit JSON](code16bit/by-city/c038_%E6%9E%9C%E6%B4%9B_%E5%B9%B4%E5%AE%9D%E7%8E%89%E5%88%99.json) |
| `c039` | 青海 | 德令哈 | 托素湖 | ☁️ 浮云+飞鸟 | [WebP](webp/c039_%E5%BE%B7%E4%BB%A4%E5%93%88_%E6%89%98%E7%B4%A0%E6%B9%96.webp) · [16-bit JSON](code16bit/by-city/c039_%E5%BE%B7%E4%BB%A4%E5%93%88_%E6%89%98%E7%B4%A0%E6%B9%96.json) |
| `c040` | 宁夏 | 中卫 | 沙坡头 | ☁️ 浮云+飞鸟 | [WebP](webp/c040_%E4%B8%AD%E5%8D%AB_%E6%B2%99%E5%9D%A1%E5%A4%B4.webp) · [16-bit JSON](code16bit/by-city/c040_%E4%B8%AD%E5%8D%AB_%E6%B2%99%E5%9D%A1%E5%A4%B4.json) |
| `c041` | 宁夏 | 贺兰山 | 贺兰山岩画 | 🏜️ 大漠流沙 | [WebP](webp/c041_%E8%B4%BA%E5%85%B0%E5%B1%B1_%E8%B4%BA%E5%85%B0%E5%B1%B1%E5%B2%A9%E7%94%BB.webp) · [16-bit JSON](code16bit/by-city/c041_%E8%B4%BA%E5%85%B0%E5%B1%B1_%E8%B4%BA%E5%85%B0%E5%B1%B1%E5%B2%A9%E7%94%BB.json) |
| `c042` | 新疆 | 伊犁 | 那拉提草原 | ☁️ 浮云+飞鸟 | [WebP](webp/c042_%E4%BC%8A%E7%8A%81_%E9%82%A3%E6%8B%89%E6%8F%90%E8%8D%89%E5%8E%9F.webp) · [16-bit JSON](code16bit/by-city/c042_%E4%BC%8A%E7%8A%81_%E9%82%A3%E6%8B%89%E6%8F%90%E8%8D%89%E5%8E%9F.json) |
| `c043` | 新疆 | 喀什 | 老城 | 🏜️ 大漠流沙 | [WebP](webp/c043_%E5%96%80%E4%BB%80_%E8%80%81%E5%9F%8E.webp) · [16-bit JSON](code16bit/by-city/c043_%E5%96%80%E4%BB%80_%E8%80%81%E5%9F%8E.json) |
| `c044` | 新疆 | 塔县 | 白沙湖 | ☁️ 浮云+飞鸟 | [WebP](webp/c044_%E5%A1%94%E5%8E%BF_%E7%99%BD%E6%B2%99%E6%B9%96.webp) · [16-bit JSON](code16bit/by-city/c044_%E5%A1%94%E5%8E%BF_%E7%99%BD%E6%B2%99%E6%B9%96.json) |
| `c045` | 新疆 | 巴里坤 | 巴里坤湖 | ☁️ 浮云+飞鸟 | [WebP](webp/c045_%E5%B7%B4%E9%87%8C%E5%9D%A4_%E5%B7%B4%E9%87%8C%E5%9D%A4%E6%B9%96.webp) · [16-bit JSON](code16bit/by-city/c045_%E5%B7%B4%E9%87%8C%E5%9D%A4_%E5%B7%B4%E9%87%8C%E5%9D%A4%E6%B9%96.json) |

### 华东（19 城）

| 编号 | 省份 | 城市/地区 | 景点/地标 | 默认动效 | 素材文件 |
| --- | --- | --- | --- | --- | --- |
| `c046` | 上海 | 崇明岛 | 东滩湿地 | ☁️ 浮云+飞鸟 | [WebP](webp/c046_%E5%B4%87%E6%98%8E%E5%B2%9B_%E4%B8%9C%E6%BB%A9%E6%B9%BF%E5%9C%B0.webp) · [16-bit JSON](code16bit/by-city/c046_%E5%B4%87%E6%98%8E%E5%B2%9B_%E4%B8%9C%E6%BB%A9%E6%B9%BF%E5%9C%B0.json) |
| `c047` | 江苏 | 溧阳 | 南山竹海 | 🌫️ 山间流雾 | [WebP](webp/c047_%E6%BA%A7%E9%98%B3_%E5%8D%97%E5%B1%B1%E7%AB%B9%E6%B5%B7.webp) · [16-bit JSON](code16bit/by-city/c047_%E6%BA%A7%E9%98%B3_%E5%8D%97%E5%B1%B1%E7%AB%B9%E6%B5%B7.json) |
| `c048` | 江苏 | 苏州 | 小园林（艺圃/耦园） | ☁️ 浮云+飞鸟 | [WebP](webp/c048_%E8%8B%8F%E5%B7%9E_%E5%B0%8F%E5%9B%AD%E6%9E%97%EF%BC%88%E8%89%BA%E5%9C%83-%E8%80%A6%E5%9B%AD%EF%BC%89.webp) · [16-bit JSON](code16bit/by-city/c048_%E8%8B%8F%E5%B7%9E_%E5%B0%8F%E5%9B%AD%E6%9E%97%EF%BC%88%E8%89%BA%E5%9C%83-%E8%80%A6%E5%9B%AD%EF%BC%89.json) |
| `c049` | 江苏 | 扬州 | 瘦西湖 | ☁️ 浮云+飞鸟 | [WebP](webp/c049_%E6%89%AC%E5%B7%9E_%E7%98%A6%E8%A5%BF%E6%B9%96.webp) · [16-bit JSON](code16bit/by-city/c049_%E6%89%AC%E5%B7%9E_%E7%98%A6%E8%A5%BF%E6%B9%96.json) |
| `c050` | 浙江 | 丽水 | 云和梯田 | 🌫️ 山间流雾 | [WebP](webp/c050_%E4%B8%BD%E6%B0%B4_%E4%BA%91%E5%92%8C%E6%A2%AF%E7%94%B0.webp) · [16-bit JSON](code16bit/by-city/c050_%E4%B8%BD%E6%B0%B4_%E4%BA%91%E5%92%8C%E6%A2%AF%E7%94%B0.json) |
| `c051` | 浙江 | 舟山 | 东极岛 | ☁️ 浮云+飞鸟 | [WebP](webp/c051_%E8%88%9F%E5%B1%B1_%E4%B8%9C%E6%9E%81%E5%B2%9B.webp) · [16-bit JSON](code16bit/by-city/c051_%E8%88%9F%E5%B1%B1_%E4%B8%9C%E6%9E%81%E5%B2%9B.json) |
| `c052` | 浙江 | 南浔 | 南浔古镇 | ☁️ 浮云+飞鸟 | [WebP](webp/c052_%E5%8D%97%E6%B5%94_%E5%8D%97%E6%B5%94%E5%8F%A4%E9%95%87.webp) · [16-bit JSON](code16bit/by-city/c052_%E5%8D%97%E6%B5%94_%E5%8D%97%E6%B5%94%E5%8F%A4%E9%95%87.json) |
| `c053` | 浙江 | 衢州廿八都 | 廿八都古镇 | 🌫️ 山间流雾 | [WebP](webp/c053_%E8%A1%A2%E5%B7%9E%E5%BB%BF%E5%85%AB%E9%83%BD_%E5%BB%BF%E5%85%AB%E9%83%BD%E5%8F%A4%E9%95%87.webp) · [16-bit JSON](code16bit/by-city/c053_%E8%A1%A2%E5%B7%9E%E5%BB%BF%E5%85%AB%E9%83%BD_%E5%BB%BF%E5%85%AB%E9%83%BD%E5%8F%A4%E9%95%87.json) |
| `c054` | 安徽 | 歙县/黟县/绩溪 | 宏村+龙川 | ☁️ 浮云+飞鸟 | [WebP](webp/c054_%E6%AD%99%E5%8E%BF-%E9%BB%9F%E5%8E%BF-%E7%BB%A9%E6%BA%AA_%E5%AE%8F%E6%9D%91%2B%E9%BE%99%E5%B7%9D.webp) · [16-bit JSON](code16bit/by-city/c054_%E6%AD%99%E5%8E%BF-%E9%BB%9F%E5%8E%BF-%E7%BB%A9%E6%BA%AA_%E5%AE%8F%E6%9D%91%2B%E9%BE%99%E5%B7%9D.json) |
| `c055` | 安徽 | 宁国 | 储家滩 | ☁️ 浮云+飞鸟 | [WebP](webp/c055_%E5%AE%81%E5%9B%BD_%E5%82%A8%E5%AE%B6%E6%BB%A9.webp) · [16-bit JSON](code16bit/by-city/c055_%E5%AE%81%E5%9B%BD_%E5%82%A8%E5%AE%B6%E6%BB%A9.json) |
| `c056` | 福建 | 霞浦 | 杨家溪 | 🌫️ 山间流雾 | [WebP](webp/c056_%E9%9C%9E%E6%B5%A6_%E6%9D%A8%E5%AE%B6%E6%BA%AA.webp) · [16-bit JSON](code16bit/by-city/c056_%E9%9C%9E%E6%B5%A6_%E6%9D%A8%E5%AE%B6%E6%BA%AA.json) |
| `c057` | 福建 | 平潭 | 坛南湾 | ✨ 星空+蓝眼泪 | [WebP](webp/c057_%E5%B9%B3%E6%BD%AD_%E5%9D%9B%E5%8D%97%E6%B9%BE.webp) · [16-bit JSON](code16bit/by-city/c057_%E5%B9%B3%E6%BD%AD_%E5%9D%9B%E5%8D%97%E6%B9%BE.json) |
| `c058` | 福建 | 福州 | 三坊七巷 | 🏮 星空+暖灯 | [WebP](webp/c058_%E7%A6%8F%E5%B7%9E_%E4%B8%89%E5%9D%8A%E4%B8%83%E5%B7%B7.webp) · [16-bit JSON](code16bit/by-city/c058_%E7%A6%8F%E5%B7%9E_%E4%B8%89%E5%9D%8A%E4%B8%83%E5%B7%B7.json) |
| `c059` | 福建 | 漳州 | 东山岛 | ☁️ 浮云+飞鸟 | [WebP](webp/c059_%E6%BC%B3%E5%B7%9E_%E4%B8%9C%E5%B1%B1%E5%B2%9B.webp) · [16-bit JSON](code16bit/by-city/c059_%E6%BC%B3%E5%B7%9E_%E4%B8%9C%E5%B1%B1%E5%B2%9B.json) |
| `c060` | 山东 | 威海 | 环海路 | ☁️ 浮云+飞鸟 | [WebP](webp/c060_%E5%A8%81%E6%B5%B7_%E7%8E%AF%E6%B5%B7%E8%B7%AF.webp) · [16-bit JSON](code16bit/by-city/c060_%E5%A8%81%E6%B5%B7_%E7%8E%AF%E6%B5%B7%E8%B7%AF.json) |
| `c061` | 山东 | 青岛 | 崂山 | ☁️ 浮云+飞鸟 | [WebP](webp/c061_%E9%9D%92%E5%B2%9B_%E5%B4%82%E5%B1%B1.webp) · [16-bit JSON](code16bit/by-city/c061_%E9%9D%92%E5%B2%9B_%E5%B4%82%E5%B1%B1.json) |
| `c062` | 山东 | 烟台 | 长岛 | ☁️ 浮云+飞鸟 | [WebP](webp/c062_%E7%83%9F%E5%8F%B0_%E9%95%BF%E5%B2%9B.webp) · [16-bit JSON](code16bit/by-city/c062_%E7%83%9F%E5%8F%B0_%E9%95%BF%E5%B2%9B.json) |
| `c063` | 江西 | 武功山 | 高山草甸 | ☁️ 浮云+飞鸟 | [WebP](webp/c063_%E6%AD%A6%E5%8A%9F%E5%B1%B1_%E9%AB%98%E5%B1%B1%E8%8D%89%E7%94%B8.webp) · [16-bit JSON](code16bit/by-city/c063_%E6%AD%A6%E5%8A%9F%E5%B1%B1_%E9%AB%98%E5%B1%B1%E8%8D%89%E7%94%B8.json) |
| `c064` | 江西 | 景德镇 | 古窑民俗博览区 | 🏮 星空+暖灯 | [WebP](webp/c064_%E6%99%AF%E5%BE%B7%E9%95%87_%E5%8F%A4%E7%AA%91%E6%B0%91%E4%BF%97%E5%8D%9A%E8%A7%88%E5%8C%BA.webp) · [16-bit JSON](code16bit/by-city/c064_%E6%99%AF%E5%BE%B7%E9%95%87_%E5%8F%A4%E7%AA%91%E6%B0%91%E4%BF%97%E5%8D%9A%E8%A7%88%E5%8C%BA.json) |

### 华中（6 城）

| 编号 | 省份 | 城市/地区 | 景点/地标 | 默认动效 | 素材文件 |
| --- | --- | --- | --- | --- | --- |
| `c065` | 河南 | 洛阳 | 龙门石窟 | ☁️ 浮云+飞鸟 | [WebP](webp/c065_%E6%B4%9B%E9%98%B3_%E9%BE%99%E9%97%A8%E7%9F%B3%E7%AA%9F.webp) · [16-bit JSON](code16bit/by-city/c065_%E6%B4%9B%E9%98%B3_%E9%BE%99%E9%97%A8%E7%9F%B3%E7%AA%9F.json) |
| `c066` | 河南 | 安阳 | 殷墟 | ☁️ 浮云+飞鸟 | [WebP](webp/c066_%E5%AE%89%E9%98%B3_%E6%AE%B7%E5%A2%9F.webp) · [16-bit JSON](code16bit/by-city/c066_%E5%AE%89%E9%98%B3_%E6%AE%B7%E5%A2%9F.json) |
| `c067` | 湖北 | 恩施 | 屏山峡谷 | ☁️ 浮云+飞鸟 | [WebP](webp/c067_%E6%81%A9%E6%96%BD_%E5%B1%8F%E5%B1%B1%E5%B3%A1%E8%B0%B7.webp) · [16-bit JSON](code16bit/by-city/c067_%E6%81%A9%E6%96%BD_%E5%B1%8F%E5%B1%B1%E5%B3%A1%E8%B0%B7.json) |
| `c068` | 湖北 | 秭归 | 三峡大坝 | 💦 飞瀑水雾 | [WebP](webp/c068_%E7%A7%AD%E5%BD%92_%E4%B8%89%E5%B3%A1%E5%A4%A7%E5%9D%9D.webp) · [16-bit JSON](code16bit/by-city/c068_%E7%A7%AD%E5%BD%92_%E4%B8%89%E5%B3%A1%E5%A4%A7%E5%9D%9D.json) |
| `c069` | 湖南 | 郴州 | 小东江 | ☁️ 浮云+飞鸟 | [WebP](webp/c069_%E9%83%B4%E5%B7%9E_%E5%B0%8F%E4%B8%9C%E6%B1%9F.webp) · [16-bit JSON](code16bit/by-city/c069_%E9%83%B4%E5%B7%9E_%E5%B0%8F%E4%B8%9C%E6%B1%9F.json) |
| `c070` | 湖南 | 凤凰 | 沱江夜景 | 🏮 星空+暖灯 | [WebP](webp/c070_%E5%87%A4%E5%87%B0_%E6%B2%B1%E6%B1%9F%E5%A4%9C%E6%99%AF.webp) · [16-bit JSON](code16bit/by-city/c070_%E5%87%A4%E5%87%B0_%E6%B2%B1%E6%B1%9F%E5%A4%9C%E6%99%AF.json) |

### 华南（9 城）

| 编号 | 省份 | 城市/地区 | 景点/地标 | 默认动效 | 素材文件 |
| --- | --- | --- | --- | --- | --- |
| `c071` | 广东 | 南澳岛 | 环岛公路 | ☁️ 浮云+飞鸟 | [WebP](webp/c071_%E5%8D%97%E6%BE%B3%E5%B2%9B_%E7%8E%AF%E5%B2%9B%E5%85%AC%E8%B7%AF.webp) · [16-bit JSON](code16bit/by-city/c071_%E5%8D%97%E6%BE%B3%E5%B2%9B_%E7%8E%AF%E5%B2%9B%E5%85%AC%E8%B7%AF.json) |
| `c072` | 广东 | 湛江 | 硇洲岛 | ☁️ 浮云+飞鸟 | [WebP](webp/c072_%E6%B9%9B%E6%B1%9F_%E7%A1%87%E6%B4%B2%E5%B2%9B.webp) · [16-bit JSON](code16bit/by-city/c072_%E6%B9%9B%E6%B1%9F_%E7%A1%87%E6%B4%B2%E5%B2%9B.json) |
| `c073` | 广东 | 潮州/汕头 | 牌坊街 | 🏮 星空+暖灯 | [WebP](webp/c073_%E6%BD%AE%E5%B7%9E-%E6%B1%95%E5%A4%B4_%E7%89%8C%E5%9D%8A%E8%A1%97.webp) · [16-bit JSON](code16bit/by-city/c073_%E6%BD%AE%E5%B7%9E-%E6%B1%95%E5%A4%B4_%E7%89%8C%E5%9D%8A%E8%A1%97.json) |
| `c074` | 广东 | 梅州松口 | 松口古镇 | ☁️ 浮云+飞鸟 | [WebP](webp/c074_%E6%A2%85%E5%B7%9E%E6%9D%BE%E5%8F%A3_%E6%9D%BE%E5%8F%A3%E5%8F%A4%E9%95%87.webp) · [16-bit JSON](code16bit/by-city/c074_%E6%A2%85%E5%B7%9E%E6%9D%BE%E5%8F%A3_%E6%9D%BE%E5%8F%A3%E5%8F%A4%E9%95%87.json) |
| `c075` | 广东 | 茂名 | 放鸡岛 | ☁️ 浮云+飞鸟 | [WebP](webp/c075_%E8%8C%82%E5%90%8D_%E6%94%BE%E9%B8%A1%E5%B2%9B.webp) · [16-bit JSON](code16bit/by-city/c075_%E8%8C%82%E5%90%8D_%E6%94%BE%E9%B8%A1%E5%B2%9B.json) |
| `c076` | 广西 | 崇左 | 德天瀑布 | 💦 飞瀑水雾 | [WebP](webp/c076_%E5%B4%87%E5%B7%A6_%E5%BE%B7%E5%A4%A9%E7%80%91%E5%B8%83.webp) · [16-bit JSON](code16bit/by-city/c076_%E5%B4%87%E5%B7%A6_%E5%BE%B7%E5%A4%A9%E7%80%91%E5%B8%83.json) |
| `c077` | 广西 | 北海 | 涠洲岛 | ☁️ 浮云+飞鸟 | [WebP](webp/c077_%E5%8C%97%E6%B5%B7_%E6%B6%A0%E6%B4%B2%E5%B2%9B.webp) · [16-bit JSON](code16bit/by-city/c077_%E5%8C%97%E6%B5%B7_%E6%B6%A0%E6%B4%B2%E5%B2%9B.json) |
| `c078` | 海南 | 文昌 | 铜鼓岭 | ☁️ 浮云+飞鸟 | [WebP](webp/c078_%E6%96%87%E6%98%8C_%E9%93%9C%E9%BC%93%E5%B2%AD.webp) · [16-bit JSON](code16bit/by-city/c078_%E6%96%87%E6%98%8C_%E9%93%9C%E9%BC%93%E5%B2%AD.json) |
| `c079` | 海南 | 万宁 | 日月湾 | ☁️ 浮云+飞鸟 | [WebP](webp/c079_%E4%B8%87%E5%AE%81_%E6%97%A5%E6%9C%88%E6%B9%BE.webp) · [16-bit JSON](code16bit/by-city/c079_%E4%B8%87%E5%AE%81_%E6%97%A5%E6%9C%88%E6%B9%BE.json) |

### 西南（15 城）

| 编号 | 省份 | 城市/地区 | 景点/地标 | 默认动效 | 素材文件 |
| --- | --- | --- | --- | --- | --- |
| `c080` | 云南 | 沙溪 | 寺登街 | ☁️ 浮云+飞鸟 | [WebP](webp/c080_%E6%B2%99%E6%BA%AA_%E5%AF%BA%E7%99%BB%E8%A1%97.webp) · [16-bit JSON](code16bit/by-city/c080_%E6%B2%99%E6%BA%AA_%E5%AF%BA%E7%99%BB%E8%A1%97.json) |
| `c081` | 云南 | 建水 | 朱家花园 | ☁️ 浮云+飞鸟 | [WebP](webp/c081_%E5%BB%BA%E6%B0%B4_%E6%9C%B1%E5%AE%B6%E8%8A%B1%E5%9B%AD.webp) · [16-bit JSON](code16bit/by-city/c081_%E5%BB%BA%E6%B0%B4_%E6%9C%B1%E5%AE%B6%E8%8A%B1%E5%9B%AD.json) |
| `c082` | 云南 | 普者黑 | 荷花田 | ☁️ 浮云+飞鸟 | [WebP](webp/c082_%E6%99%AE%E8%80%85%E9%BB%91_%E8%8D%B7%E8%8A%B1%E7%94%B0.webp) · [16-bit JSON](code16bit/by-city/c082_%E6%99%AE%E8%80%85%E9%BB%91_%E8%8D%B7%E8%8A%B1%E7%94%B0.json) |
| `c083` | 云南 | 元阳 | 哈尼梯田 | ☁️ 浮云+飞鸟 | [WebP](webp/c083_%E5%85%83%E9%98%B3_%E5%93%88%E5%B0%BC%E6%A2%AF%E7%94%B0.webp) · [16-bit JSON](code16bit/by-city/c083_%E5%85%83%E9%98%B3_%E5%93%88%E5%B0%BC%E6%A2%AF%E7%94%B0.json) |
| `c084` | 云南 | 丙中洛 | 怒江大峡谷 | ☁️ 浮云+飞鸟 | [WebP](webp/c084_%E4%B8%99%E4%B8%AD%E6%B4%9B_%E6%80%92%E6%B1%9F%E5%A4%A7%E5%B3%A1%E8%B0%B7.webp) · [16-bit JSON](code16bit/by-city/c084_%E4%B8%99%E4%B8%AD%E6%B4%9B_%E6%80%92%E6%B1%9F%E5%A4%A7%E5%B3%A1%E8%B0%B7.json) |
| `c085` | 云南 | 雨崩 | 神瀑 | 💦 飞瀑水雾 | [WebP](webp/c085_%E9%9B%A8%E5%B4%A9_%E7%A5%9E%E7%80%91.webp) · [16-bit JSON](code16bit/by-city/c085_%E9%9B%A8%E5%B4%A9_%E7%A5%9E%E7%80%91.json) |
| `c086` | 贵州 | 荔波 | 小七孔 | 💦 飞瀑水雾 | [WebP](webp/c086_%E8%8D%94%E6%B3%A2_%E5%B0%8F%E4%B8%83%E5%AD%94.webp) · [16-bit JSON](code16bit/by-city/c086_%E8%8D%94%E6%B3%A2_%E5%B0%8F%E4%B8%83%E5%AD%94.json) |
| `c087` | 贵州 | 兴义 | 万峰林 | ☁️ 浮云+飞鸟 | [WebP](webp/c087_%E5%85%B4%E4%B9%89_%E4%B8%87%E5%B3%B0%E6%9E%97.webp) · [16-bit JSON](code16bit/by-city/c087_%E5%85%B4%E4%B9%89_%E4%B8%87%E5%B3%B0%E6%9E%97.json) |
| `c088` | 贵州 | 肇兴 | 侗寨鼓楼群 | 🏮 星空+暖灯 | [WebP](webp/c088_%E8%82%87%E5%85%B4_%E4%BE%97%E5%AF%A8%E9%BC%93%E6%A5%BC%E7%BE%A4.webp) · [16-bit JSON](code16bit/by-city/c088_%E8%82%87%E5%85%B4_%E4%BE%97%E5%AF%A8%E9%BC%93%E6%A5%BC%E7%BE%A4.json) |
| `c089` | 贵州 | 镇远 | 舞阳河古城 | ☁️ 浮云+飞鸟 | [WebP](webp/c089_%E9%95%87%E8%BF%9C_%E8%88%9E%E9%98%B3%E6%B2%B3%E5%8F%A4%E5%9F%8E.webp) · [16-bit JSON](code16bit/by-city/c089_%E9%95%87%E8%BF%9C_%E8%88%9E%E9%98%B3%E6%B2%B3%E5%8F%A4%E5%9F%8E.json) |
| `c090` | 四川 | 稻城亚丁 | 牛奶海 | ☁️ 浮云+飞鸟 | [WebP](webp/c090_%E7%A8%BB%E5%9F%8E%E4%BA%9A%E4%B8%81_%E7%89%9B%E5%A5%B6%E6%B5%B7.webp) · [16-bit JSON](code16bit/by-city/c090_%E7%A8%BB%E5%9F%8E%E4%BA%9A%E4%B8%81_%E7%89%9B%E5%A5%B6%E6%B5%B7.json) |
| `c091` | 四川 | 色达 | 喇荣五明佛学院 | ☁️ 浮云+飞鸟 | [WebP](webp/c091_%E8%89%B2%E8%BE%BE_%E5%96%87%E8%8D%A3%E4%BA%94%E6%98%8E%E4%BD%9B%E5%AD%A6%E9%99%A2.webp) · [16-bit JSON](code16bit/by-city/c091_%E8%89%B2%E8%BE%BE_%E5%96%87%E8%8D%A3%E4%BA%94%E6%98%8E%E4%BD%9B%E5%AD%A6%E9%99%A2.json) |
| `c092` | 四川 | 川西小环线 | 四姑娘山 | ☁️ 浮云+飞鸟 | [WebP](webp/c092_%E5%B7%9D%E8%A5%BF%E5%B0%8F%E7%8E%AF%E7%BA%BF_%E5%9B%9B%E5%A7%91%E5%A8%98%E5%B1%B1.webp) · [16-bit JSON](code16bit/by-city/c092_%E5%B7%9D%E8%A5%BF%E5%B0%8F%E7%8E%AF%E7%BA%BF_%E5%9B%9B%E5%A7%91%E5%A8%98%E5%B1%B1.json) |
| `c101` | 重庆 | 重庆 | 洪崖洞与魔幻8D山城 | 🏮 星空+暖灯 | [WebP](webp/c101_%E9%87%8D%E5%BA%86_%E6%B4%AA%E5%B4%96%E6%B4%9E%E4%B8%8E%E9%AD%94%E5%B9%BB8D%E5%B1%B1%E5%9F%8E.webp) · [16-bit JSON](code16bit/by-city/c101_%E9%87%8D%E5%BA%86_%E6%B4%AA%E5%B4%96%E6%B4%9E%E4%B8%8E%E9%AD%94%E5%B9%BB8D%E5%B1%B1%E5%9F%8E.json) |
| `c102` | 西藏 | 拉萨 | 布达拉宫日光之城 | ☁️ 浮云+飞鸟 | [WebP](webp/c102_%E6%8B%89%E8%90%A8_%E5%B8%83%E8%BE%BE%E6%8B%89%E5%AE%AB%E6%97%A5%E5%85%89%E4%B9%8B%E5%9F%8E.webp) · [16-bit JSON](code16bit/by-city/c102_%E6%8B%89%E8%90%A8_%E5%B8%83%E8%BE%BE%E6%8B%89%E5%AE%AB%E6%97%A5%E5%85%89%E4%B9%8B%E5%9F%8E.json) |

### 港澳台（8 城）

| 编号 | 省份 | 城市/地区 | 景点/地标 | 默认动效 | 素材文件 |
| --- | --- | --- | --- | --- | --- |
| `c093` | 中国香港 | 麦理浩径 | 西贡段 | ☁️ 浮云+飞鸟 | [WebP](webp/c093_%E9%BA%A6%E7%90%86%E6%B5%A9%E5%BE%84_%E8%A5%BF%E8%B4%A1%E6%AE%B5.webp) · [16-bit JSON](code16bit/by-city/c093_%E9%BA%A6%E7%90%86%E6%B5%A9%E5%BE%84_%E8%A5%BF%E8%B4%A1%E6%AE%B5.json) |
| `c094` | 中国香港 | 大澳 | 水上棚屋 | ☁️ 浮云+飞鸟 | [WebP](webp/c094_%E5%A4%A7%E6%BE%B3_%E6%B0%B4%E4%B8%8A%E6%A3%9A%E5%B1%8B.webp) · [16-bit JSON](code16bit/by-city/c094_%E5%A4%A7%E6%BE%B3_%E6%B0%B4%E4%B8%8A%E6%A3%9A%E5%B1%8B.json) |
| `c095` | 中国香港 | 西贡 | 西贡海 | ☁️ 浮云+飞鸟 | [WebP](webp/c095_%E8%A5%BF%E8%B4%A1_%E8%A5%BF%E8%B4%A1%E6%B5%B7.webp) · [16-bit JSON](code16bit/by-city/c095_%E8%A5%BF%E8%B4%A1_%E8%A5%BF%E8%B4%A1%E6%B5%B7.json) |
| `c096` | 中国澳门 | 路环 | 黑沙海滩+九澳村 | ☁️ 浮云+飞鸟 | [WebP](webp/c096_%E8%B7%AF%E7%8E%AF_%E9%BB%91%E6%B2%99%E6%B5%B7%E6%BB%A9%2B%E4%B9%9D%E6%BE%B3%E6%9D%91.webp) · [16-bit JSON](code16bit/by-city/c096_%E8%B7%AF%E7%8E%AF_%E9%BB%91%E6%B2%99%E6%B5%B7%E6%BB%A9%2B%E4%B9%9D%E6%BE%B3%E6%9D%91.json) |
| `c097` | 中国澳门 | 大三巴 | 圣保罗遗址 | ☁️ 浮云+飞鸟 | [WebP](webp/c097_%E5%A4%A7%E4%B8%89%E5%B7%B4_%E5%9C%A3%E4%BF%9D%E7%BD%97%E9%81%97%E5%9D%80.webp) · [16-bit JSON](code16bit/by-city/c097_%E5%A4%A7%E4%B8%89%E5%B7%B4_%E5%9C%A3%E4%BF%9D%E7%BD%97%E9%81%97%E5%9D%80.json) |
| `c098` | 中国台湾 | 花莲 | 太鲁阁 | 💦 飞瀑水雾 | [WebP](webp/c098_%E8%8A%B1%E8%8E%B2_%E5%A4%AA%E9%B2%81%E9%98%81.webp) · [16-bit JSON](code16bit/by-city/c098_%E8%8A%B1%E8%8E%B2_%E5%A4%AA%E9%B2%81%E9%98%81.json) |
| `c099` | 中国台湾 | 台东 | 伯朗大道 | ☁️ 浮云+飞鸟 | [WebP](webp/c099_%E5%8F%B0%E4%B8%9C_%E4%BC%AF%E6%9C%97%E5%A4%A7%E9%81%93.webp) · [16-bit JSON](code16bit/by-city/c099_%E5%8F%B0%E4%B8%9C_%E4%BC%AF%E6%9C%97%E5%A4%A7%E9%81%93.json) |
| `c100` | 中国台湾 | 金门 | 翟山坑道 | ☁️ 浮云+飞鸟 | [WebP](webp/c100_%E9%87%91%E9%97%A8_%E7%BF%9F%E5%B1%B1%E5%9D%91%E9%81%93.webp) · [16-bit JSON](code16bit/by-city/c100_%E9%87%91%E9%97%A8_%E7%BF%9F%E5%B1%B1%E5%9D%91%E9%81%93.json) |

## 开源协议

- **视觉资产**（`webp/`、`code16bit/data.all.js`、`code16bit/by-city/`、`data/`）：[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)（允许商用与二改，保留署名即可）
- **代码文件**（`code16bit/player.js` 与图鉴预览页）：[MIT License](LICENSE)
