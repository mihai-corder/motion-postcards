# Motion Postcards · 动效明信片 / Vol. 02

**Six tiny stories you can touch. No sign-in, no server, no runtime dependencies.**

落下唱针，捧一朵雪花，送一阵风穿过麦田。

第二辑加入三张新作，原来的雨夜、海岸与春日来信都在。故事从第 04 张《午夜唱片店》开始。

![唱片换轨、雪晶散开和麦浪相遇的 13 秒浏览器画面实录](docs/motion.gif)

## 现在就玩

双击 **[MotionPostcards-Vol2.html](MotionPostcards-Vol2.html)**，建议在新版 Chrome 或 Edge 中打开。无需安装、无需联网。如果聊天软件只显示源代码，请先把文件下载到本机，再用浏览器打开。手机端的内置文件预览器可能不执行脚本。

| 作品 | 手势 | 键盘 / 按钮 | 可复用的部分 |
|---|---|---|---|
| [01 · 雨夜拉面店](postcards/rain.html) | 在水雾上涂抹；停笔后看它回来 | 聚焦画面后按空格或回车，画一颗心 | [柔边擦除蒙版](src/rain.js) |
| [02 · 海边末班车](postcards/coast.html) | 横滑画面或拖动时间滑块 | 滑块支持方向键、Home 和 End | [天色、车灯和海面联动](src/coast.js) |
| [03 · 纸上春风](postcards/letter.html) | 轻点拆信，再点一次收起 | 空格或回车切换开合 | [纸张折叠与压花轨迹](src/letter.js) |
| [04 · 午夜唱片店](postcards/vinyl.html) | 点唱机落针，A1、A2、B1 换曲；点「试听音乐」才有声音 | 空格或回车落针、收针 | [唱臂、刻纹与合成器](src/vinyl.js) |
| [05 · 雪落之前](postcards/snow.html) | 按住任意一点攒雪，松手让雪花散落 | 「落一场雪」或空格；积满后可扫雪 | [结晶、阵风与积雪](src/snow.js) |
| [06 · 风经过麦田](postcards/wheat.html) | 连点不同位置，看几阵麦浪相遇 | 「送一阵风」或空格，依次改变风源 | [波前与穗尖运动](src/wheat.js) |

- **默认静音。** 唱片店的三段原创小曲均由浏览器本地合成。收针、切换明信片或页面进入后台会停止试听。无需麦克风、重力感应、陀螺仪或任何其他传感器权限。
- 画廊按 ← / → 切换卡片。悬停之外也有完整的按钮操作，无需精细拖动。
- **存为图片** 导出当前画面的 1590 × 1180 PNG。**存互动卡** 下载仅含当前一张作品的 HTML，打开时从初始状态开始。不会嵌入浏览记录或添加追踪。
- **动效拆解** 解释眼前的效果。**暂停动效** 停止环境动画并保留手动操作；系统开启“减少动态效果”时默认暂停。
- 下载后直接分享单卡文件即可。需要临时预览，不必先把项目发到服务器。

![浏览器截图：唱片店、雪山与麦田](docs/preview.jpg)

## 拆开改

画廊与六张单卡都已经构建完毕。需要定制时，修改 `src` 中的文案、时间或颜色，然后在项目根目录运行：

```sh
node scripts/build.cjs
```

构建只使用 Node.js 内置模块，不会访问网络。脚本将字体、插画和六个场景内联，生成画廊及 `postcards/` 下的六个独立 HTML。不要直接修改生成文件，重新构建会覆盖它们。

| 文件 | 负责什么 |
|---|---|
| [src/page.html](src/page.html) · [src/style.css](src/style.css) | 印刷式版面、画廊、弹窗、响应式设计 |
| [src/shared.js](src/shared.js) | 1500 × 1000 逻辑坐标、种子随机数、渐变和纸纹 |
| [src/app.js](src/app.js) | 指针捕获、键盘、节律、静态与单卡导出 |
| [docs/motion.md](docs/motion.md) | 时间参数、图层切换、改造要点 |
| [tests/browser.cjs](tests/browser.cjs) | 可选的离线浏览器验收脚本 |

**已有自己的作品集？** 把独立 HTML 放进你的静态资源目录，即可嵌入，不必迁入整个项目：

```html
<iframe title="海边末班车" src="./postcards/coast.html"
  loading="lazy" style="width:100%;height:760px;border:0"></iframe>
```

静态托管时，把构建好的 `MotionPostcards-Vol2.html` 复制为站点根目录的 `index.html` 即可。仓库内没有发布凭据、统计脚本或第三方请求。

### 可选验收

有 Node.js、Playwright 和 Chromium 的开发环境可以运行 `node tests/browser.cjs`。使用现有的 Chromium 可通过 `CHROMIUM` 环境变量指定路径。浏览器测试在断网环境中检查鼠标擦雾、触屏、键盘、时间端点、减少动态效果、暂停与恢复、PNG 导出和再次打开单卡，以及三首小曲能否在主动开启后输出音频；还会检测 JavaScript 错误与任何 HTTP 请求。测试依赖**不是**打开成品的前提。

## English quick start

Download and open **MotionPostcards-Vol2.html** in a modern browser, or choose one standalone HTML file from **postcards/**. Drop the needle, press and release a snow crystal, or tap a summer field to send ripples through the wheat. Audio is opt-in: on the record player, press **试听音乐** to hear three original synthesizer loops. A rainy glass pane, a coastal train at dusk and a letter with a pressed flower remain in the first three slots. Focus an artwork and press Space or Enter to activate it. Use the arrow keys to navigate the collection. Native reduced-motion preferences are respected. Save a still PNG or download a single playable card using the controls under each scene. Edit the files in **src/** and run `node scripts/build.cjs` to rebuild without a package manager.

## License & artwork

Code: [MIT](LICENSE). The rainy storefront, green tabletop, wood counter, wintry valley and sunny hillside were generated for this project with an image model. The train, coastal landscape, letter, flower, droplets, record player, snow particles, drifting snowbank, individual wheat heads and motion are drawn in Canvas 2D. The three instrumental sketches are synthesized entirely in the browser from notes in the source code. The five supplied WebP backgrounds may be reused, modified and redistributed with this project or separately to the extent the contributor has rights to grant; no exclusive rights in generated imagery are claimed.

The included **Cormorant Garamond** and **Caveat** font files are unmodified and covered by their own SIL Open Font Licenses: [Cormorant](assets/OFL-Cormorant.txt) · [Caveat](assets/OFL-Caveat.txt). Chinese glyphs come from system fonts. The GIF and cover are captures of the actual browser rendering, not external design mockups.
