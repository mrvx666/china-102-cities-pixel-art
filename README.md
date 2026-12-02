# China 102 Cities Pixel Art（中国 102 城 16-bit 地标像素画素材库）

![China 102 Cities 16-bit Pixel Art](preview_102_cities.webp)


覆盖全国 34 个省级行政区的 **102 座中国城市地标 16-bit 像素画**，风格统一，完全与业务解耦，同时提供两种形态供网页、小工具（含纯离线 H5 容器）、桌面组件与独立游戏直接调用：

1. **高清静态图包（`webp/`）**：102 张 `480×270` WebP 图片，平均单张仅 ~23 KB，总计约 2.3 MB。
2. **16-bit 动态代码画包（`code16bit/`）**：102 城 `192×108` 48 色索引调色板 + RLE 无损像素流，附带 9 种轻度环境微动效（飘雪、极光、飞瀑、蓝眼泪、流雾、秋叶、夜景、流沙、浮云飞鸟），零外链、纯离线运行。

> 在线动态图鉴预览（GitHub Pages）：[https://mrvx666.github.io/china-102-cities-pixel-art/](https://mrvx666.github.io/china-102-cities-pixel-art/)（也可下载后双击根目录 `index.html` 离线浏览）

## 目录结构

```text
china-102-cities-pixel-art/
├── data/
│   ├── cities.json          # 102 城纯地理与美术元数据（JSON）
│   └── cities.js            # 同份数据的全局/UMD 版本（window.CHINA_102_CITIES）
├── webp/                    # 【独立图片包】c001.webp ~ c102.webp (480×270)
├── code16bit/               # 【独立 16-bit 动态代码画包】
│   ├── data.all.js          # 102 城合并像素流数据包（window.CHINA_102_PIXEL_PACK）
│   ├── player.js            # 极简播放器（零依赖、无内联脚本、支持多实例）
│   └── by-city/             # 按单城拆分的 c001.json ~ c102.json（按需取用）
├── index.html               # 102 城在线/离线像素图鉴墙（支持直接部署 GitHub Pages）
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

如果小工具只需要其中几座城市，直接拷贝 `code16bit/by-city/c001.json` 对应文件：

```js
const player = China102Pixel.createPlayer();
player.registerCity(c001Json);
player.play(canvasEl, 'c001');
```

### 方式 C：调用 480×270 高清 WebP 图片包

将 `webp/` 与 `data/cities.js`（或 `data/cities.json`）放入项目：

```js
const city = window.CHINA_102_CITIES.find(c => c.id === 'c001');
imgEl.src = './webp/' + city.webp; // './webp/c001.webp'
```

## Player API 速查

| 方法 | 说明 |
| --- | --- |
| `China102Pixel.createPlayer(opts?)` | 创建播放器实例（支持 `{ cacheLimit: 12, fps: 13, respectReducedMotion: true }`） |
| `player.loadPack(pack)` | 载入 `CHINA_102_PIXEL_PACK` 整包数据 |
| `player.registerCity(cityJson)` | 注册单城 `by-city/cXXX.json` 数据 |
| `player.registerEffect(name, fn)` | 注册自定义像素微动效 `(ctx, W, H, tSec, seed) => void` |
| `player.play(canvas, id, opts?)` | 在目标 `<canvas>` 上播放动态像素画 |
| `player.drawStatic(canvas, id)` | 在目标 `<canvas>` 上绘制静态像素画 |
| `player.decode(id)` | 返回该城市的离屏 `<canvas>`（带 LRU 缓存） |
| `player.stop(canvas)` / `player.stopAll()` | 停止指定或全部画布动画 |
| `player.setPaused(bool)` | 全局暂停/恢复（建议绑定 `document.visibilitychange` 省电） |

## 开源协议

- **视觉资产**（`webp/`、`code16bit/data.all.js`、`code16bit/by-city/`、`data/`）：[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)（允许商用与二改，保留署名即可）
- **代码文件**（`code16bit/player.js` 与图鉴预览页）：[MIT License](LICENSE)
