# Chang’an · Daming Palace

[简体中文](README.md)　·　[Enter the palace](https://swangarch.github.io/chang-an/?lang=en)

Live site　https://swangarch.github.io/chang-an/

Walk the imperial avenue from Danfeng Gate to Hanyuan Hall, climb the Dragon Tail Ramps, or fly over Taiye Pool at night. Three.js renders the palace in real time. An interactive 2.3 MB preview appears first, followed by the full 88 MB scene. Use [preview only](https://swangarch.github.io/chang-an/?lang=en&lite=1) to defer the full download until you want to walk, fly, switch to night or take the tour. A desktop browser with WebGL 2 is recommended.

[Walk](https://swangarch.github.io/chang-an/?lang=en#walk) · [Fly](https://swangarch.github.io/chang-an/?lang=en#fly) · [Taiye Pool at night](https://swangarch.github.io/chang-an/?lang=en#lake) · [Bracket assembly](https://swangarch.github.io/chang-an/pages/puzuo.html?lang=en) · [Architectural notes in Chinese](https://swangarch.github.io/chang-an/pages/study.html)

## Behind Hanyuan Hall

[North court](https://swangarch.github.io/chang-an/?lang=en#rear) · [East ramp](https://swangarch.github.io/chang-an/?lang=en#walk-15) · [Screen passage](https://swangarch.github.io/chang-an/?lang=en#walk-17) · [Ministries](https://swangarch.github.io/chang-an/?lang=en#offices) · [North gardens](https://swangarch.github.io/chang-an/?lang=en#north)

Climb the east ramp, enter through the north portal and follow the passage west behind the screens. The other portal leads back down to the court. Open Map to visit 13 locations. Walking mode has 24 starting points and the guided tour has 17 shots.

![Hanyuan Hall from the north](assets/images/rear-4.jpg)

The twin portals and passage follow [Yang Hongxun’s interpretation](https://m.sohu.com/a/419447405_501362/). The 63 new compounds and 721 building units are model counts. Many placements are conjectural.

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
