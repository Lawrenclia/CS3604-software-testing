# PS09-04 从支付重开地址后继续，配送步骤未重新展开

## 测试方法与需求

**需求依据：** [REQ-5.2](../../requirements/requirements.yaml#L1283)、[REQ-5.9](../../requirements/requirements.yaml#L1573)。

**白盒选例：** [Checkout.tsx](../../frontend/src/pages/Checkout.tsx) 的 `continueAddresses` 使用 `Math.max(step, 3)`。当当前步骤为 4，结束地址编辑会重新展开支付。

## 与基线的区别

[REQ-5.9 基线](../baseline/REQ-5.9.spec.ts) 从配送步骤重开地址，检查 Home 仍被选中即结束。这里先到达支付，从支付重开地址，再次点击继续。

## 前置条件与复现步骤

使用课程账号 prestashop_checkout_address_user@example.com，初始地址簿和购物车为空。使用提交 `cfacdb1` 的课程种子数据。环境与重置方法见[运行说明](README.md#运行方法)。课程测试密码见[基线 login 函数](../baseline/helpers.ts)。Home 地址填写 Alias 为 Home，First name 为 Store，Last name 为 User，Address 为 1 Commerce Road，Postal code 为 200000，City 为 Shanghai，Country 为 China，Phone 为 13800000020。

1. 登录后在 My account → Addresses 创建上述 Home 地址。
2. 进入 Men，把一件 Hummingbird checkout-step t-shirt 加入购物车。从弹窗进入购物车，再点击 Proceed to checkout。
3. 在 Personal Information 点击 Continue，选择 Home 并继续。在 Shipping Method 选择 Delivery 并继续，确认进入 Payment。
4. 点击 Edit Addresses，确认 Home 仍被选中，然后点击 Addresses 内的 Continue。检查 Delivery 单选框是否可见。

## 预期与实测

**预期：** REQ-5.2、REQ-5.9 明确描述完成地址时展开配送。用例检验该规则是否也适用于已完成配送、从支付重开地址的情形；需求没有单独规定这条返回路径。

**实测：** 两轮均直接回到 Payment。配送摘要仍保留 Delivery，但 Shipping Method 没有重新展开，Delivery 单选框不可见。此用例不表示配送数据丢失。

## 实测证据

- [查看 PS09-04 自动化断言](team-09.spec.ts#L41)
- [两轮原始复验及截图补跑日志](evidence/ps09-04.jsonl)
- [查看实测截图](evidence/ps09-04.jpg)
