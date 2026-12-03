# PS09-02 搜索建议获得键盘焦点后消失

**需求依据**　REQ-1.1、REQ-1.3，见[课程需求](../../requirements/requirements.yaml)。

**白盒设计**　frontend/src/foundation/Shell.tsx 的 SearchBox 在搜索框失焦 120 毫秒后隐藏建议，即使焦点已移到建议按钮。

**新增覆盖**　REQ-1.1.spec.ts 遍历静态导航控件，REQ-1.3.spec.ts 在搜索框内按 Enter 提交整页搜索。这里激活动态出现的第一条建议。

## 前置条件

匿名访客，在桌面宽度打开首页。 使用提交 `cfacdb1` 的课程种子数据。环境与重置方法见[运行说明](README.md#运行方法)。

## 复现步骤

1. 在 Search 中输入 shirt，等待建议出现。
2. 按 Tab，使 Hummingbird detail t-shirt 建议获得焦点。停顿半秒，按 Enter。
3. 查看是否打开标题为 Hummingbird detail t-shirt 的商品详情页。

## 预期与实测

**预期**　全局导航的控件应支持键盘操作。激活已聚焦的商品建议应打开对应详情。

**实际**　两轮独立运行均复现。建议一度获得焦点，停顿后按 Enter 未打开商品详情。

[查看 PS09-02 自动化断言](team-09.spec.ts#L17)
