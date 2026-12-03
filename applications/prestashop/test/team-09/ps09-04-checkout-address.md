# PS09-04 从支付返回地址后，继续会跳过配送步骤

**需求依据**　REQ-5.2、REQ-5.9，见[课程需求](../../requirements/requirements.yaml)。

**白盒设计**　frontend/src/pages/Checkout.tsx 的 continueAddresses 保留 Math.max(step, 3)。当当前步骤为 4，结束地址编辑会重新展开支付。

**新增覆盖**　REQ-5.9.spec.ts 从配送步骤重开地址，检查 Home 仍被选中即结束。这里先到达支付，从支付重开地址，再次点击继续。

## 前置条件

使用课程账号 prestashop_checkout_address_user@example.com，初始地址簿和购物车为空。 使用提交 `cfacdb1` 的课程种子数据。环境与重置方法见[运行说明](README.md#运行方法)。课程测试密码见[基线 login 函数](../baseline/helpers.ts)。Home 地址填写 Alias 为 Home，First name 为 Store，Last name 为 User，Address 为 1 Commerce Road，Postal code 为 200000，City 为 Shanghai，Country 为 China，Phone 为 13800000020。

## 复现步骤

1. 登录后在 My account → Addresses 创建下述 Home 地址。
2. 进入 Men，把一件 Hummingbird checkout-step t-shirt 加入购物车。从弹窗进入购物车，再点击 Proceed to checkout。
3. 在 Personal Information 点击 Continue，选择 Home 并继续。在 Shipping Method 选择 Delivery 并继续，确认进入 Payment。
4. 点击 Edit Addresses，确认 Home 仍被选中，然后点击 Addresses 内的 Continue。检查 Delivery 单选框是否可见。

## 预期与实测

**预期**　完成地址步骤后应激活 Shipping Method，用户可以查看和选择 Delivery。

**实际**　两轮独立运行均复现。Delivery 单选框未显示，界面回到了 Payment。

[查看 PS09-04 自动化断言](team-09.spec.ts#L41)

## 实测证据

- [两轮原始复验及截图补跑日志](evidence/ps09-04.jsonl)
- [查看实测截图](evidence/ps09-04.jpg)
