[![make.fun](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/lih186452-droid/makefun-kart-crabport/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/lih186452-droid/makefun-kart-crabport/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard)

# CRABPORT GRAND PRIX 蟹港大暴走

退潮了，六只螃蟹把废铁卡丁车推上鱼市码头。驾驶朱红色的 CHILLI 抢跑三圈。
整条双叶赛道同屏可见。盯住发夹弯的轮胎印，留一段加速穿过冰桥。

## 操作

- 点击或回车开始，结算后再按一次重赛。
- WASD 或方向键驾驶，S 或下方向刹车、倒车。
- 空格或 Shift 漂移，蓄力半秒出黄火，1.2 秒出红火。松开加速。
- 撞黄色鱼骨箱抽道具，按 E 放网、发射河豚、喝汽水或用章鱼拉住前车。
- M 切换静音。

## 运行

使用支持 TypeScript 类型擦除的 Node 22.18+。在仓库根目录运行
`node serve.ts`，访问 http://127.0.0.1:8080/ 。游戏资源全部本地绘制，声音由 Web Audio 合成。

- `node test.mjs` 运行逻辑测试。
- `node capture.cjs` 使用 ../tools 的 Playwright 和 Chromium 生成四张截图。
- `MAKEFUN_OUTPUT_DIR=out node main.ts` 打包游戏、截图和 dossier.json。

## 许可

MIT © 2026 lih186452-droid
