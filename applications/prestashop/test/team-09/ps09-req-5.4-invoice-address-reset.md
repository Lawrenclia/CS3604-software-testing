# PS09-07 编辑配送地址后独立发票选项被重置

## 测试方法与需求

[REQ-5.4](../../requirements/requirements.yaml#L1352) 提供独立的发票地址选择。[REQ-5.7](../../requirements/requirements.yaml#L1507) 要求能编辑 Home 配送地址，[REQ-5.9](../../requirements/requirements.yaml#L1573) 与结账通用约束要求重新打开步骤时保持已有选择和数据。使用白盒选例并通过真实 UI 观察：[Checkout.tsx](../../frontend/src/pages/Checkout.tsx#L100) 保存地址后同时写入配送地址和发票地址的选择 ID。

## 与基线的区别

[REQ-5.4 基线](../baseline/REQ-5.4.spec.ts) 检查独立发票区域可见和 Delivery，[REQ-5.7 基线](../baseline/REQ-5.7.spec.ts) 用单地址编辑，[REQ-5.9 基线](../baseline/REQ-5.9.spec.ts) 检查地址步骤可重开。此处覆盖已有不同配送、发票选择时修改其中一个地址。参考实现未核验。

## 前置条件与复现步骤

使用原始课程种子和新建的内存数据库，测试账号的地址簿与购物车为空。

1. 在独立课堂实例用课程账号 `prestashop_checkout_invoice_user@example.com` 正常登录（课程测试密码见[基线 login 函数](../baseline/helpers.ts)），将 Hummingbird checkout-step t-shirt 1 件加入购物车并进入 Checkout。点 Personal Information 的 Continue。
2. 从 Addresses 新建 Home（`1 Commerce Road`、邮编 `200000`、电话 `13800000020`）和 Office（`2 Commerce Road`、邮编 `200002`、电话 `13800000024`）；两条均用 Store User、Shanghai、China。取消 Use same address，选 Home shipping address，并在 Invoice address 中选择 Office。
3. 点 Continue 进入 Shipping Method，再点 Edit Addresses。确认发票仍选 Office。点 Edit address Home，把 Home 街道改成 `88 Market Street` 后保存。
4. 读取独立的配送和发票选项。再进入 Shipping Method 并重开 Addresses，复查选择和 Order summary。整个流程停在设置步骤。

## 预期与实测

| 观察项 | 预期 | 第 1 轮 | 第 2 轮 |
| --- | --- | --- | --- |
| 修改 Home 配送街道后 | 配送 Home 显示 `88 Market Street`，发票仍选 Office | 配送街道更新，发票改选 Home | 同左 |
| 重开已完成的 Addresses | 发票仍选 Office | Office 存在且未选中，Home 仍选中，Use same address 仍未勾选 | 同左 |
| Order summary | 1 件，商品 `$26`、运费 `$5`、合计 `$31` | `$26 / $5 / $31`，商品不变 | 同左 |

**环境与复跑。** 2026-12-03 于 macOS、Node.js 24.14.0、Playwright 1.57.0 和 Chromium 验证 `cfacdb1` 的原始种子。随附的两轮原始复验均出现上述结果，每轮重新创建内存数据库和浏览器上下文。按[团队运行说明](README.md#手工复现独立课堂实例)启动后逐步复现。此用例尚未加入原团队批测。

## 实测证据

- [两轮原始复验及截图补跑日志](evidence/ps09-07.jsonl)
- [查看实测截图](evidence/ps09-07.jpg)
