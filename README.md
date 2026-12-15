# Motion Postcards · 动效明信片 / Vol. 02

**[▶ 在线试玩 · Play now](https://mihai-corder.github.io/motion-postcards/)**　·　**[↓ 离线包 · Download ZIP](https://github.com/mihai-corder/motion-postcards/releases/latest/download/motion-postcards-offline.zip)**　·　[版本说明](https://github.com/mihai-corder/motion-postcards/releases/latest)　·　[授权范围](#licensing)

Six tiny stories you can touch. No sign-in, no install, no runtime dependencies.

落下唱针，捧一朵雪花，送一阵风穿过麦田。

打开就是《午夜唱片店》。点一下唱片落针，再点「试听音乐」听一段原创旋律。左右切换，去擦一扇雨夜的窗，或在海边等末班车。

![唱片换轨、雪晶散开和麦浪相遇的 13 秒浏览器画面实录](docs/motion.gif)

## 六张明信片，点标题就能玩

想离线玩？解压上方 ZIP，在 Chrome 或 Edge 中打开 **MotionPostcards-Vol2.html**。只要一个 HTML 文件？在[画廊文件页](MotionPostcards-Vol2.html)点 **Download raw file**，保存后再打开。手机上的文件预览器可能不执行脚本，建议直接进入[在线画廊](https://mihai-corder.github.io/motion-postcards/)。

| 作品 | 手势 | 键盘 / 按钮 | 可复用的部分 |
|---|---|---|---|
| [01 · 雨夜拉面店](https://mihai-corder.github.io/motion-postcards/postcards/rain.html) | 在水雾上涂抹；停笔后看它回来 | 聚焦画面后按空格或回车，画一颗心 | [柔边擦除蒙版](src/rain.js) |
| [02 · 海边末班车](https://mihai-corder.github.io/motion-postcards/postcards/coast.html) | 横滑画面或拖动时间滑块 | 滑块支持方向键、Home 和 End | [天色、车灯和海面联动](src/coast.js) |
| [03 · 纸上春风](https://mihai-corder.github.io/motion-postcards/postcards/letter.html) | 轻点拆信，再点一次收起 | 空格或回车切换开合 | [纸张折叠与压花轨迹](src/letter.js) |
| [04 · 午夜唱片店](https://mihai-corder.github.io/motion-postcards/postcards/vinyl.html) | 点唱机落针，A1、A2、B1 换曲；点「试听音乐」才有声音 | 空格或回车落针、收针 | [唱臂、刻纹与合成器](src/vinyl.js) |
| [05 · 雪落之前](https://mihai-corder.github.io/motion-postcards/postcards/snow.html) | 按住任意一点攒雪，松手让雪花散落 | 「落一场雪」或空格；积满后可扫雪 | [结晶、阵风与积雪](src/snow.js) |
| [06 · 风经过麦田](https://mihai-corder.github.io/motion-postcards/postcards/wheat.html) | 连点不同位置，看几阵麦浪相遇 | 「送一阵风」或空格，依次改变风源 | [波前与穗尖运动](src/wheat.js) |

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

### 如何新增一张卡

1. 从 [src/letter.js](src/letter.js) 看一个小例子。新建 `src/<id>.js`，注册 `scenes.<id>`，返回 `init`、`paint`、`press`、`reset`、`button`、`icon` 和示例里的标题、操作提示、无障碍标签、动效拆解等文案。画布使用 1500 × 1000 逻辑坐标。让键盘和触控都能触发效果；减少动态效果时直接画出操作结果。
2. 在 [构建脚本](scripts/build.cjs) 的 `files` 数组加入同名 ID。若用新插画，在 `assets/` 放入有权分发的文件，像 `@@GARDEN@@` 一样在构建时内联，并记录授权。不要在浏览器里请求外部资源。
3. 在 [控制器](src/app.js) 的 `select` 中补齐单卡编号，在 `pointerEnd` 中处理点按或使用场景自己的 `tap`。同步更新 `src/page.html` 中的数量、缩略图布局和上方表格。
4. 更新两份测试中的场景列表、数量与交互断言。重新构建并验收，随 PR 一起提交源文件、生成的画廊、单卡 HTML 和一张实际截图。改动已有卡片时只需更新受影响的文件。

### 本地验收与发布

**只玩卡片不需要装任何工具。** 下面的测试使用 Node.js 24、Playwright 和 Chromium。构建只需 Node.js；打包另需 Python 3.9+ 标准库。

```sh
node scripts/build.cjs
npm install --no-save --no-package-lock --ignore-scripts playwright@1.62.1
npx playwright install --only-shell chromium
node tests/browser.cjs
python3 scripts/package.py --site ../motion-site
node tests/pages.cjs ../motion-site
```

- **已有 Chromium？** 跳过浏览器安装，在两份测试运行前设置 `CHROMIUM` 为浏览器可执行文件的绝对路径（如 `export CHROMIUM=/usr/bin/chromium`）。Linux CI 使用 `npx playwright install --with-deps --only-shell chromium` 安装所需系统库。
- **断网测试**覆盖六张卡的指针、键盘、模拟触屏、减少动态效果、音频信号和导出重开；[Pages 测试](tests/pages.cjs) 在本机项目子路径检查首屏、试听控制和六个直达链接。范围见 [QA 记录](docs/QA.md)，触屏模拟不代表真机实测。
- **只打离线包**：构建后运行 `python3 scripts/package.py`，得到 `motion-postcards-offline.zip` 和 SHA-256。加 `--site` 会把画廊和六张单卡复制到一个**尚不存在**的目录，入口为 `index.html`。Windows 可用 `py -3` 替代 `python3`。
- **发布**：[GitHub Actions](.github/workflows/pages.yml) 在 PR 和主分支运行校验，只有主分支通过才部署 Pages。发布 Release 时把对应版本的 ZIP 以上述固定文件名上传，便于下载链接跟随最新版。

## English quick start

[Play online](https://mihai-corder.github.io/motion-postcards/) or [download and extract the ZIP](https://github.com/mihai-corder/motion-postcards/releases/latest/download/motion-postcards-offline.zip). Open **MotionPostcards-Vol2.html** in a modern browser, or choose one standalone file from **postcards/**. Drop the needle, press and release a snow crystal, or tap a summer field to send ripples through the wheat. Audio is opt-in: on the record player, press **试听音乐** to hear three original synthesizer loops. A rainy glass pane, a coastal train at dusk and a letter with a pressed flower remain in the first three slots. Focus an artwork and press Space or Enter to activate it. Use the arrow keys to navigate the collection. Native reduced-motion preferences are respected. Save a still PNG or download a single playable card using the controls under each scene. Edit the files in **src/** and run `node scripts/build.cjs` to rebuild without a package manager.

<a id="licensing"></a>

## 授权范围 · License & artwork

- **代码**：[MIT](LICENSE)，再分发时请保留版权声明和许可文本。
- **字体**：Cormorant Garamond 与 Caveat 分别受 [Cormorant OFL](assets/OFL-Cormorant.txt) 和 [Caveat OFL](assets/OFL-Caveat.txt) 约束，不属于 MIT 授权。
- **背景图**：五张 WebP 由图像模型生成，仅在贡献者有权授权的范围内允许复用、修改与再分发；不主张生成图像的独占权。

Code: [MIT](LICENSE). The rainy storefront, green tabletop, wood counter, wintry valley and sunny hillside were generated for this project with an image model. The train, coastal landscape, letter, flower, droplets, record player, snow particles, drifting snowbank, individual wheat heads and motion are drawn in Canvas 2D. The three instrumental sketches are synthesized entirely in the browser from notes in the source code. The five supplied WebP backgrounds may be reused, modified and redistributed with this project or separately to the extent the contributor has rights to grant; no exclusive rights in generated imagery are claimed.

The included **Cormorant Garamond** and **Caveat** font files are unmodified and covered by their own SIL Open Font Licenses: [Cormorant](assets/OFL-Cormorant.txt) · [Caveat](assets/OFL-Caveat.txt). Chinese glyphs come from system fonts. The GIF and cover are captures of the actual browser rendering, not external design mockups.
