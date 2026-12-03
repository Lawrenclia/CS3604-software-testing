# PS09-02 搜索建议获得键盘焦点后消失

## 测试方法与需求

**需求依据：** [REQ-1.1](../../requirements/requirements.yaml#L23)、[REQ-1.3](../../requirements/requirements.yaml#L103)。

**白盒选例：** [Shell.tsx](../../frontend/src/foundation/Shell.tsx) 的 `SearchBox` 在搜索框失焦 120 毫秒后隐藏建议，即使焦点已移到建议按钮。

## 与基线的区别

[REQ-1.1 基线](../baseline/REQ-1.1.spec.ts) 遍历静态导航控件，[REQ-1.3 基线](../baseline/REQ-1.3.spec.ts) 在搜索框内按 Enter 提交整页搜索。这里激活动态出现的第一条建议。

## 前置条件与复现步骤

匿名访客，在桌面宽度打开首页。使用提交 `cfacdb1` 的课程种子数据。环境与重置方法见[运行说明](README.md#运行方法)。

1. 在 Search 中输入 shirt，等待建议出现。
2. 按 Tab，使 Hummingbird detail t-shirt 建议获得焦点。停顿半秒，按 Enter。
3. 查看是否打开标题为 Hummingbird detail t-shirt 的商品详情页。

## 预期与实测

**预期：** 全局导航的控件应支持键盘操作。激活已聚焦的商品建议应打开对应详情。

**Windows 团队记录。** 对 `cfacdb1` 使用 Windows、Node.js 24.14.0、Playwright 1.58.2 和 Chromium。原团队批测的两轮独立运行中，均观察到建议一度获得焦点，停顿约 500 ms 后按 Enter 未打开商品详情。

**macOS 本地独立复现。** 2026-12-03 对 `cfacdb1` 的原始课堂种子使用 Node.js 24.14.0、Playwright 1.57.0 和 Chromium。两轮分别启动本地实例，进入新的浏览器会话。键盘停顿约 450 ms；停顿用来模拟阅读和按键间隔。

| 操作 | macOS 第 1 轮 | macOS 第 2 轮 |
| --- | --- | --- |
| 在 Search 输入 `shirt` 后按 Tab | Hummingbird detail t-shirt 建议按钮获得焦点 | 同左 |
| 停顿后按 Enter | 建议已消失、焦点丢失，仍停在 `/` | 同左 |
| 从首页重做搜索，鼠标点击同一建议 | 到达 `/product/1`，一级标题为 Hummingbird detail t-shirt | 同左 |
| 从首页重做搜索，在搜索框内直接按 Enter | 到达 `/search`，结果列表包含该商品 | 同左 |

鼠标点击与直接提交搜索是独立对照，两项结果均正常。原团队自动化覆盖 Tab 和 Enter 的失败路径；本段两项对照是 macOS 本地复现记录，可按表中操作手工核对。独立参考实现尚未核验。

## 实测证据

- [原团队键盘路径的自动化断言](team-09.spec.ts#L17)
- [两轮原始复验及截图补跑日志](evidence/ps09-02.jsonl)
- [查看实测截图](evidence/ps09-02-keyboard.jpg)
