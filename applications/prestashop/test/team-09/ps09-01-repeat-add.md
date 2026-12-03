# PS09-01 同一规格再次加购，数量仍为 1

**需求依据**　REQ-3.3，见[课程需求](../../requirements/requirements.yaml)。

**白盒设计**　backend/src/slices/store.ts 的 addToCart 命中 existing 时，把数量更新为 requested。

**新增覆盖**　REQ-3.3.spec.ts 分别测试首次加购、继续购物和打开购物车。这里把三个动作串起来，在同一购物车已有该规格时再次加购。

## 前置条件

匿名访客，购物车为空。 使用提交 `cfacdb1` 的课程种子数据。环境与重置方法见[运行说明](README.md#运行方法)。

## 复现步骤

1. 从首页进入 Men，打开 Hummingbird cart t-shirt，保持 M / White 和数量 1。
2. 点击 Add to cart，确认弹窗出现且页头 Cart 显示 1。点击 Continue shopping。
3. 保持相同规格和数量，再次点击 Add to cart。在第二个成功弹窗点击 Proceed to checkout，读取该商品行的 Quantity。

## 预期与实测

**预期**　每次成功加入一件都增加购物车件数，同一规格合计应为 2。

**实际**　两轮独立运行均复现。第二次也弹出成功提示，商品行数量仍为 1。

[查看 PS09-01 自动化断言](team-09.spec.ts#L7)

## 实测证据

- [两轮原始复验及截图补跑日志](evidence/ps09-01.jsonl)
- [查看实测截图](evidence/ps09-01.jpg)
