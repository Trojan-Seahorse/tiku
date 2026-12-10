# 通用题库系统

一个可以装载多个题库的刷题系统：做题练习、答案速刷、冲刺试卷、考点速记、错题本、收藏、统计，
题库之间进度互不干扰，可离线使用，可选云同步。

当前已装载题库：**执法证题库**（1662 题）与 **2026年传防科试卷**（380 题，传染病防治）。

## 在线使用

https://tikucloud.dukewellab.space:666/   ← 主入口（含云同步）

GitHub 备用：https://trojan-seahorse.github.io/tiku/（能连通时可用；该域名下不启用同步）

- 打开后自动加载默认题库；侧栏「题库管理」可切换、导入、导出题库
- 进度保存在浏览器本地；登录后可在多设备之间同步（按题库分别同步）

## 离线使用

下载 `单文件/执法证题库.html`，双击即可打开，不需要网络。

## 题库管理

| 操作 | 说明 |
|---|---|
| 切换题库 | 「题库管理」→ 打开，页面会重新载入 |
| 导入题库包 | 选择 `.bank.json` 文件，存入浏览器本地（IndexedDB），离线可用 |
| 导出当前题库 | 把当前题库打包成 `.bank.json`，可用于分发或备份 |
| 删除本地题库 | 只删除导入的题库，站点自带题库不受影响 |

## 题库包格式（tiku-bank/1）

```jsonc
{
  "format": "tiku-bank/1",
  "meta":  { "id": "zhifazheng", "name": "执法证题库", "subtitle": "行政执法考试", "total": 1662 },
  "chaps": ["行政法基础", "行政处罚"],
  "items": [ { "id": "N0001", "no": 1, "type": "单选", "stem": "…", "opts": ["…"],
               "ans": "D", "ex": "…", "ch": "行政法基础", "kp": "综合", "key": false } ],
  "papers":[ { "name": "冲刺卷1", "single": ["N0001"], "judge": [], "multi": [] } ],
  "fast":  { "name": "1小时速刷", "single": [], "judge": [], "multi": [] },
  "cards": [ { "ch": "行政处罚", "title": "期限与数额", "items": [{ "k": "听证申请", "v": "…" }] } ]
}
```

- `items` 是唯一题库主表；`papers` / `fast` 只存题目 id 引用（解析永远只有一份）
- 题型：`单选` / `判断` / `多选` / `填空`
- 判断题答案为 `正确` / `错误`；选择题答案为字母串（多选如 `ABC`）

## 自己做一个题库

完整流程见 `docs/全流程说明.md`（采集 → 清洗去重 → 参考资料库 → 归类 → 校对 → 解析 → 打包 → 发布）。

```bash
python3 tools/pipeline.py collect --src 原始数据 --out work/raw.json
python3 tools/pipeline.py clean   --in work/raw.json --out work/clean.json --report work/clean_report.md
python3 tools/pipeline.py refs    --laws 法规原文 --out refs/法条库.jsonl --index refs/索引.json
python3 tools/pipeline.py explain --in work/clean.json --refs refs/法条库.jsonl --out work/explained.json
python3 tools/pack_bank.py --src work/explained.json --out banks/<id>/bank.json --id <id> --name <名称>
python3 tools/validate_bank.py banks/<id>/bank.json --refs refs/法条库.jsonl --report banks/<id>/audit.md
python3 tools/build_site.py
```

## 目录

| 路径 | 内容 |
|---|---|
| `index.html` + `assets/` | 在线通用版（loader 拉取题库包） |
| `banks/` | 题库清单与题库包 |
| `单文件/` | 离线单文件版（数据内联） |
| `使用说明.txt` | 功能与操作说明 |

## 网络与部署说明

GitHub 的 `github.com` / `raw.githubusercontent.com` 在本机线路上不稳定（TLS 握手偶发失败、大文件传输被截断）。
本项目的应对方式：

- **部署**：`git push` 失败时改用 `tools/gh_deploy.py`，走 `api.github.com` 的 Git Data API 整体同步（实测最稳）
- **读取**：优先 `api.github.com`；`raw.githubusercontent.com` 基本不可用，不要用于大文件
- **git**：已设置 `http.version=HTTP/1.1`，并保留重试；必要时用本地 MSS 代理 `tools/mss_proxy_thread.py`
- **curl**：`~/.curlrc` 已开启 `retry-all-errors` 与重试，下载失败会自动续试

## 执法证题库功能要点

- 1662 题全部有按题干、选项、标准答案和 44 部法规语料重写的解析，不再用「正确项 / 考点」占位
- 做题与速刷分别记录，但使用同一条完成进度条：蓝=做题完成，黄=仅速刷；两者都有取蓝色
- 题头显示**绝对题号**（题库全局编号），并附本章位置
- 速刷验证（可选，默认关闭）：每 10 道速刷题抽 1 道，间隔 5 题后以做题模式出现 1 次，计入做题进度；
  验证复用做题页面，提交后停留显示对错与解析，按上一题/下一条或方向键才返回速刷
- 5 套冲刺卷、考点速记、错题本、收藏、统计、云同步
