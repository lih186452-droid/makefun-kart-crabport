[![make.fun](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/lih186452-droid/makefun-kart-crabport/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/lih186452-droid/makefun-kart-crabport/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard)

# CRABPORT GRAND PRIX 《蟹港大暴走》
六只螃蟹开废铁卡丁车在退潮鱼市场漂移抢线，抄帆布捷径、甩渔网，争最后一船鲜货。

![第二圈，带着章鱼挤进发夹弯](screenshots/1-hero.jpg)

## 开赛
桌面 Chrome 打开 `game/index.html`，或用支持 TypeScript 的 Node 22 运行 `node serve.ts`，打开本机 8080 端口。按 Enter 或点击开始。首车完成三圈时全场按进度结算。

- WASD / 方向键驾驶，S / ↓ 刹车、倒车。按住 Shift 或空格转向，黄火星（0.5 秒）或红火星（1.2 秒）时松手冲刺。
- 从左上弯提前转向，车头对准蓝冰木桥再松漂移。没有加速时，走下方发夹弯更容易控制。
- E 使用道具。渔网封后路，河豚向前反弹，汽水冲刺，章鱼拖慢前车并给自己加速。M 静音，R 重开。

## 实现和复测
闭合 Catmull–Rom 曲线每约 3 像素取样，主路按最近点累计有符号进度，木桥按横向位置映射到同一段进度。每次物理更新对每车作一次线性扫描。固定视角方便观察对手和捷径，港口预绘到离屏画布。

`node test.mjs` 运行逻辑测试。安装 Playwright 与 Chromium 后运行 `node capture.cjs` 重新采集四张离线画面并检查驾驶。仓库内首批 JPG 使用本机 Cairo 重放同一套 Canvas 指令，字体与 Chrome 可能有差异。用 `MAKEFUN_OUTPUT_DIR=out node main.ts` 打包，默认输出目录为 /output。
