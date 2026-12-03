# PS09-08 从购物车商品行返回详情后重置所选规格

## 需求与测试设计

[REQ-3.9](../../requirements/requirements.yaml#L981) 要求同一流程导航保持所选商品及规格一致，并让现价和库存跟随规格。[REQ-3.9 基线](../baseline/REQ-3.9.spec.ts) 在同一详情页切换组合，[REQ-4.5 基线](../baseline/REQ-4.5.spec.ts) 只检查加入购物车后的规格与金额。此用例通过刚加入的购物车商品行返回详情，检查同一条加购流程是否保留规格。白盒选例依据 [Cart.tsx](../../frontend/src/pages/Cart.tsx#L48) 的商品链接仅传商品身份，以及 [Product.tsx](../../frontend/src/pages/Product.tsx#L24) 在页面挂载时选回默认。参考实现未核验。

## 原始课堂种子复现

1. 从门店 Men 列表打开 Hummingbird detail t-shirt，在 Size 选择 L，确认 Black。详情显示现价 `$36`、库存 2。
2. 数量输入 2，点 Add to cart，再点成功弹窗里的 Proceed to checkout。在 Shopping cart 确认目标行是 L/Black 2 件、单价 `$36`、行小计 `$72`。
3. 直接点刚加入的该行中的 Hummingbird detail t-shirt 商品链接，等详情显示后读取 Size、Color、Sale price 和 Stock。随后从页头返回同一购物车作为对照。

| 检查项 | 预期 | 第 1 轮 | 第 2 轮 |
| --- | --- | --- | --- |
| 从该购物车行打开同一商品详情 | L/Black，现价 `$36`，库存 2 | M/White，现价 `$24`，库存 50 | 同左 |
| 再返回购物车 | L/Black，2 件，行小计 `$72` | L/Black，2 件，行小计 `$72` | 同左 |

实测商品身份与购物车行始终一致，差异出现在这条链接打开后的详情规格上下文。已选的 L/Black 本身有正确原价，触发路径独立于原先未促销规格显示虚假折扣的问题。

**近期复验。** 2026-12-03 在 macOS、Playwright 1.57.0 和 Chromium 上，以 `81f6929` 的原始课堂种子通过课程 `sh start.sh` 启动独立实例，两轮结果与表格一致。REQ-3.9 中的同流程规格保持是否涵盖购物车商品链接，仍需验收确认。按[团队运行说明](README.md#手工复现独立课堂实例)启动后手工验证。此用例尚未加入原团队批测。

## 实测证据

- [两轮原始复验及截图补跑日志](evidence/ps09-08.jsonl)
- [购物车 L / Black](evidence/ps09-08-cart.jpg)；[详情页 M / White](evidence/ps09-08-reopened.jpg)
