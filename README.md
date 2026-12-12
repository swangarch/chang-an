# 长安 · 大明宫

[English](README.en.md)　·　[进入大明宫](https://swangarch.github.io/chang-an/)

在线地址　https://swangarch.github.io/chang-an/

沿御道从丹凤门走到含元殿，登上龙尾道，或飞到太液池上空看夜景。宫城用 Three.js 实时渲染。首页先显示约 2.3 MB 的可旋转三维预览，再自动加载约 88 MB 的完整场景。使用[轻量预览](https://swangarch.github.io/chang-an/?lite=1)可以手动决定何时加载完整版。步行、飞行、夜景和巡游需要完整版。建议使用支持 WebGL 2 的桌面浏览器。

[步行登阶](https://swangarch.github.io/chang-an/#walk) · [自由飞行](https://swangarch.github.io/chang-an/#fly) · [太液池夜景](https://swangarch.github.io/chang-an/#lake) · [斗栱拆解](https://swangarch.github.io/chang-an/pages/puzuo.html) · [建筑考据](https://swangarch.github.io/chang-an/pages/study.html)

## 从含元殿背面开始

[殿后全景](https://swangarch.github.io/chang-an/#rear) · [东慢道上殿](https://swangarch.github.io/chang-an/#walk-15) · [屏风后通廊](https://swangarch.github.io/chang-an/#walk-17) · [官署](https://swangarch.github.io/chang-an/#offices) · [北苑](https://swangarch.github.io/chang-an/#north)

从东慢道向南走，穿北门后沿屏风向西，可以从另一扇北门下殿。点击「宫苑图」可选择 13 个地点。步行模式提供 24 个起点，实时巡游共 17 个镜头。

![含元殿北庭与慢道](assets/images/rear-4.jpg)

北门与屏后廊参考[杨鸿勋的复原研究](https://m.sohu.com/a/419447405_501362/)。新增的 63 组院落、721 处建筑单元是模型统计，含推测性布置。

## 漫游操作

|操作|按键或入口|
|---|---|
|自动巡游|点击「巡游」|
|步行 / 飞行|G / F，速度可以分别调节|
|移动与转头|WASD 移动，拖动鼠标转头，Shift 加速|
|飞行升降|E 上升，Q 下降|
|时间轴 / 切换昼夜|T / N|
|开合丹凤门|M|
|回到起点 / 退出漫游模式|R / Esc|

## 复原范围

宫殿位置与尺度参考[何岁利《唐大明宫考古新成果与宫城建筑布局》](https://img.dpm.org.cn/Uploads/file/2025/07/17/1752722606mrRKbMRSX218986.pdf)等资料。遗址证据无法确定的院落边界、木构细部、色彩和灯光采用推演方案。场景不能代替考古测绘图。

## 网站目录

|路径|内容|
|---|---|
|index.html|三维漫游首页|
|pages/|建筑考据、斗栱交互页|
|assets/js/|浏览器运行脚本和语言切换|
|assets/scene/|按顺序加载的压缩模型分片|
|assets/images/|配图、平面图与构件对照|
|404.html|旧链接兼容与返回首页入口|

仓库只包含静态网站。可在仓库根目录运行 `python3 -m http.server 8080`，访问 [本地预览](http://localhost:8080/)。发布时将完整目录推送至 gh-pages 分支根目录，保留 .nojekyll。
