[![make.fun](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/lih186452-droid/makefun-kart-crabport/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/lih186452-droid/makefun-kart-crabport/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard)

# CRABPORT GRAND PRIX 蟹港大暴走

退潮了，六只螃蟹抢着把废铁卡丁车开过鱼市。跟着黄色三角找到朱红色的 CHILLI，跑完三圈，争夺当天的头号渔获。整条赛道同屏可见，港口、车手和纸纹由 Canvas 绘制，Web Audio 合成音效，无需外部素材。

## 驾驶

- 回车或点击开始，结算后同样操作再跑一局。
- W / ↑ 加速，A D / ← → 转向，S / ↓ 刹车并倒车。
- 按住空格或 Shift 漂移。半秒出黄火星，1.2 秒出红火星，松开获得加速。盯住发夹弯入口的胎印，带着加速从右向左滑过冰桥。
- 撞黄色鱼骨箱，轮盘停下后按 E。渔网留在车后，河豚向前弹射，汽水加速，章鱼抓住前车借力。落后时更容易拿到章鱼。
- M 切换声音。

## 本地运行

使用 Node 22.18+，在仓库根目录运行 `node serve.ts`，打开 http://localhost:8080 。用 `node test.mjs` 验证比赛逻辑，用 `MAKEFUN_OUTPUT_DIR=out node main.ts` 打包。

在网址末尾添加 `?shot=hero`、`?shot=grid`、`?shot=shortcut` 或 `?shot=finish` 预览固定场景。安装 Playwright 和 Chromium 后运行 `node capture.cjs` 更新四张 JPEG。

## 许可

[MIT](LICENSE) © 2026 lih186452-droid
