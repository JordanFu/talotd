# 运行记忆

## 2026-10-10｜专题日报同步冲突记录

- **受影响日期：**2026-10-10。
- **触发原因：**首次 `./sync.sh` 创建本地提交 `e13ebbf8` 后，远端 `main` 新增交付看门狗提交 `c86a3ec7`；自动 rebase 在派生文件 `data/automation-status.json` 的 `generatedAt` 字段发生单文件冲突。
- **内容影响：**五份正式 Markdown、六个 HTML、候选、研究审计和首页均无内容冲突；信息库正文未被专题任务修改。
- **恢复动作：**在远端最新提交上重新生成专题 manifest、链接状态与自动化状态，暂存冲突解决后继续 rebase，再推送并复验 GitHub Pages。
- **恢复状态：**已恢复。rebase 后提交为 `ad2995a3`，已推送至远端 `main`；GitHub Pages 首页、2026-10-10日目录、五份报告均返回200，线上manifest为 `latestFormalDate=2026-10-10`、`todayStatus=formal`。

## 2026-10-11｜专题日报同步冲突记录

- **受影响日期：**2026-10-11。
- **触发原因：**首次 `./sync.sh` 创建本地提交 `c338adbf` 后，远端 `main` 新增交付看门狗提交 `34a93282`；自动 rebase 在派生文件 `data/automation-status.json` 发生单文件冲突。
- **当前状态：**rebase 基线为 `34a93282`，待应用提交为 `c338adbf`。五份正式 Markdown、六个 HTML、候选、研究审计和首页均无内容冲突；信息库正文未被专题任务修改。
- **恢复计划：**在远端最新提交上重新生成专题、链接与自动化状态，暂存冲突解决后继续 rebase，再推送并复验 GitHub Pages。恢复完成后在本节更新最终提交与线上状态。
- **恢复状态：**已恢复。rebase 后提交为 `758ec3a5`，已推送至远端 `main`；GitHub Pages部署作业 `38131477316` 成功，首页、2026-10-11日目录、五份报告均返回200，线上manifest为 `latestFormalDate=2026-10-11`、`todayStatus=formal`。

## 2026-11-07｜GitHub Pages 发布同步超时记录

- **受影响日期：**2026-11-07。
- **当前提交：**`ba4a5fdea546e94e0b6c82d10663ef105924c18f`（已推送至远端 `main`）。
- **触发原因：**GitHub Actions 作业 `42363235995` 已完成 checkout、Pages 设置与制品上传，但 `actions/deploy-pages` 在平台侧同步文件时达到 600 秒上限，报错 `Timeout reached, aborting!`；此前同日兜底稿发布也出现相同平台侧超时。
- **内容影响：**2026-11-07 五份正式 Markdown、六个 HTML、候选、研究审计、专题索引及首页已经在远端提交中；首次失败后线上页面仍显示此前的非决策稿，因此尚不能声称正式稿已在线生效。
- **恢复动作：**第一次 failed-job rerun 因同一 workflow run 内出现两个同名 `github-pages` 制品而失败（`Artifact count is 2`）；随后把本记录作为新提交推送，以触发全新的 Pages workflow run，避开旧 run 的重复制品状态。等待新 run 发布回执后复验首页、日目录、五份报告及全部 HTML 链接；若新 run 仍超时，下一次专题任务开始时应先恢复 Pages 同步并核验线上正式稿，再开展新增研究。
- **恢复状态：**已恢复。新 workflow run `42364105979` 在58秒内成功完成；线上首页、2026-11-07日目录、总览及四专题均返回HTTP 200，日目录显示“正式决策稿”，首页和四专题按钮均指向当天HTML页面。

## 2026-11-29｜开工同步瞬时网络超时（已恢复）

- **受影响日期：**2026-11-29；首次同步时本地提交为 `a9f87e2c`。
- **原因：**首次 `git pull --rebase origin main` 连接 GitHub HTTPS 443 超时，无合并或 rebase 冲突。先以官方 API 只读确认远端提交，再通过同一远端重试。
- **恢复状态：**重试成功，正式主工作目录快进至 `24d98b2c`，与远端读数相符；确认后才写入报告。不遗留待恢复的 rebase 或未同步工作区。

## 2026-12-04｜仓库缺失与网络阻塞（通过只读 GitHub 连接写回）

- **受影响日期：**2026-12-04。
- **原因：**开工时 /private/tmp/ODIC-current 不是完整 Git 仓库；重新 clone 与 shell GitHub 访问均因 DNS Could not resolve host: github.com 失败。
- **恢复动作：**使用 GitHub 只读连接核对远端 12/4 信息卡，并通过受控 GitHub 内容更新将四专题、总览、HTML、首页入口、manifest、项目状态、候选和审计写回 main；本地完整 rebase 与 Pages 在线回执仍待网络恢复。
- **限制：**指定公众号和上游 12/4 日志仍未取得；本次不修改 digest、daily、daily-report、knowledge 正文。

## 2026-12-05｜开工 rebase 网络阻塞

- **受影响日期：**2026-12-05。
- **原因：**`git pull --rebase origin main` 因 DNS `Could not resolve host: github.com` 失败；本地仍是上一轮初始化的最小工作区。
- **恢复动作：**使用 GitHub 只读接口核对 `daily/2026-12-05.md` 和公开原文，四专题、总览、HTML、候选与审计已通过受控 GitHub 内容更新写回 main，并触发 Pages workflow。
- **限制：**12/4为上游缺失自然日，指定公众号原文仍未取得；未修改 digest、daily、daily-report、knowledge 正文。

## 2026-12-06｜开工 rebase 网络阻塞

- **受影响日期：**2026-12-06。
- **原因：**`git pull --rebase origin main` 因 DNS `Could not resolve host: github.com` 失败；本地仍为最小工作区。
- **恢复动作：**通过 GitHub 只读接口核对 `daily/2026-12-06.md` 与公开原文，完成四专题、总览、HTML、候选和审计后经受控 GitHub 更新写回，并触发 Pages workflow。
- **限制：**上游 12/6 独立日志和指定公众号原文未取得；未修改 digest、daily、daily-report、knowledge 正文。

## 2026-12-06｜Pages 部署重试失败

- **受影响日期：**2026-12-06。
- **当前状态：**四专题、总览、HTML、首页入口、候选与审计已写回 main；Pages workflow `47648422182`（早期 12/6 提交）成功，但最新内容提交后的 workflow `47648956628` 两次部署阶段均失败。
- **阻塞原因：**checkout、Pages 设置和制品上传均成功，`Deploy to GitHub Pages` 步骤失败；需下一轮先恢复 Pages 线上同步，再继续新增研究。

## 2026-12-07｜昨日部署恢复；今日开工同步冲突隔离

- **受影响日期：**2026-12-06（部署），2026-12-07（原工作区）。
- **恢复：**12/6 的 Pages workflow `47650872401` 成功，公开专题页已读取并核实正式入口。
- **当前基线：**指定工作区已拉取 `9842b2f643e6f36e73fbfab7d09b3039273e14ea`；恢复开工前的自动暂存时 `knowledge/log.md` 冲突，暂存副本为 `7ddddebb`。不覆盖、不暂存或发布该知识库冲突。
- **发布处理：**从同一主线基线隔离发布 12/7 专题。下次先核远端与原工作区；协调恢复原有知识库日志改动，再把原工作区作为发布工作区使用。

## 2026-12-09｜指定工作区恢复与开工同步

- 受影响日期为 2026-12-09。开工时指定路径缺失，重新克隆后第一次 `git pull --rebase origin main` 因 GitHub 443 端口连接超时退出。
- 重试成功，确认主分支干净并与 `origin/main` 同为 `bb8d5badc1f939c9915f3e03cf38672be17ee88e`。12 月 8 日公开页仍为研究状态记录。

## 2026-12-13｜开工同步超时后恢复

- 受影响日期为 2026-12-13。初次 `git pull --rebase origin main` 从 `821fc9cd` 出发时连接 GitHub 443 超时；重试快进至 `739fcb38cd465d2e34289e1e9abcfbd04520700d`，与 `origin/main` 一致，无待解冲突。
- 16:04 北京时间触发早于常规 18:00，本次稿件按实际取证时间标记。12 月 12 日专题仅有研究状态记录，未改写。

## 2026-12-13｜发布重试及同期更新合并

- 受影响日期：2026-12-13。专题初次本地提交为 `ca374e82c9b6ad6c770f71e659f84b4ef6d2cff8`；`./sync.sh` 推送失败，回退拉取在 GitHub HTTPS 443 连接处超时。
- 改用有界重试拉到 `5167dfb34e6b6853cb00c3a4d8cb720eeff4e3f0`。远端同期新增当日信息库和 W50 周报。rebase 只在专题状态 JSON 和 manifest 冲突，按合并后的专题文件重新生成两者，保留远端信息库正文和周报入口。
- 合并后的本地提交 `d79cc89179591f7421e5df9adead7d6899096337` 再次推送时，GitHub Git HTTPS 443 连接在 75 秒后超时。GitHub API 只读连通，改以验证父提交、完整文件树和非强制快进的等价发布路径恢复。
