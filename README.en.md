# Chang’an · Daming Palace

[简体中文](README.md)　·　[Enter the palace](https://swangarch.github.io/chang-an/?lang=en)

Live site　https://swangarch.github.io/chang-an/

Walk the imperial avenue from Danfeng Gate to Hanyuan Hall, climb the Dragon Tail Ramps, or fly over Taiye Pool at night. Three.js renders the palace in real time. The first visit downloads about 100 MB of scene data. A desktop browser with WebGL 2 is recommended.

[Walk](https://swangarch.github.io/chang-an/?lang=en#walk) · [Fly](https://swangarch.github.io/chang-an/?lang=en#fly) · [Taiye Pool at night](https://swangarch.github.io/chang-an/?lang=en#lake) · [Bracket assembly](https://swangarch.github.io/chang-an/pages/puzuo.html?lang=en) · [Architectural notes in Chinese](https://swangarch.github.io/chang-an/pages/study.html)

![Southeast corner of Hanyuan Hall](assets/images/corner.jpg)

## Controls

|Action|Control|
|---|---|
|Guided tour|Select Tour|
|Walk / fly|G / F with separate speed controls|
|Move and look around|WASD, drag to look, Shift to move faster|
|Ascend / descend in flight|E / Q|
|Timeline / toggle day and night|T / N|
|Open or close Danfeng Gate|M|
|Reset position / leave navigation mode|R / Esc|

## Reconstruction

The layout draws on [He Suili’s study of Daming Palace archaeology](https://img.dpm.org.cn/Uploads/file/2025/07/17/1752722606mrRKbMRSX218986.pdf). Courtyard boundaries, timber details, colours and illumination are interpretive where evidence is incomplete. The scene is unsuitable for archaeological measurements.

## Site layout

|Path|Contents|
|---|---|
|index.html|Interactive palace|
|pages/|Architectural notes and bracket viewer|
|assets/js/|Browser scripts and language controls|
|assets/scene/|Ordered compressed model chunks|
|assets/images/|Views, plans and detail studies|
|404.html|Legacy link redirects and home link|

This repository contains the static site only. Run `python3 -m http.server 8080` from its root and open the [local preview](http://localhost:8080/). Publish the entire site at the root of the gh-pages branch, including .nojekyll.
