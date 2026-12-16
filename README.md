# 通用题库系统

一个可以装载多个题库的刷题系统：做题练习、答案速刷、冲刺试卷、考点速记、错题本、收藏、统计。
同一道题（全局编号 gid 相同）在多个题库之间共享做题 / 速刷进度；可离线使用，支持跨设备云同步。

- 主站：**https://trojan-seahorse.github.io/tiku/**
- 云同步：Cloudflare Pages Functions `https://tiku-sync.pages.dev`（主；备用 `https://tiku-sync.trojan-tiku.workers.dev`），D1 存储；站点在 GitHub Pages
- 离线版：`单文件/<题库名>.html`，双击即可用

当前已装载：**公卫医师定期考核题库**（981 题）、**2026年传防科试卷**（380 题）、**执法证题库**（1662 题）。

## 题库管理

侧栏「题库管理」可切换题库、导入 `.bank.json`、导出当前题库、删除本地导入题库。
每个题库的进度单独保存；同一道题（gid 相同）会自动共用做题 / 速刷进度（本机 + 云端合并）。

## 目录

| 路径 | 内容 |
|---|---|
| `index.html` + `assets/` | 在线版（loader 拉取题库包） |
| `banks/` | 题库清单、题库包、`gid_map.json` |
| `单文件/` | 离线单文件版 |
| `docs/全流程说明.md` | 题库生产全流程（采集→去重→资料库→校对→解析→打包→发布） |
| `使用说明.txt` | 功能与操作说明 |

## 云同步说明

- 站点静态托管在 GitHub Pages，同步后端是 Cloudflare Pages Functions + D1（`tiku-sync.pages.dev`，备用 workers.dev），纯 HTTPS，IPv4 可达；前端会自动切换可用地址
- 注册/登录后自动「拉取云端 → 合并本机 → 上传」，按题库分仓，互不覆盖
- 同一道题在 A 题库做过 / 速刷过，切到含该题的 B 题库也会显示为已做（按 gid 合并）

## 题库包格式（tiku-bank/1）

`meta` / `chaps` / `items` / `papers` / `fast` / `cards`；每道题有全局编号 `gid`，试卷与速刷只存题目 id 引用，重合题的解析只保留一份。
