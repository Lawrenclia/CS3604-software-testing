# PS09-05 第二次独立完成结账后，订单历史未新增记录

## 测试方法与需求

**需求依据：** [REQ-5.6](../../requirements/requirements.yaml#L1448)。

**白盒选例：** [store.ts](../../backend/src/slices/store.ts) 的订单创建处理器在 `same` 分支清空购物车并返回匹配的既有订单。

## 与基线的区别

[REQ-5.6 基线](../baseline/REQ-5.6.spec.ts) 检查一次购买的订单号和确认页。这里从首单成功后的空购物车发起第二笔购买，两次结账的商品、地址和金额都相同，并在每次结账后核对订单历史。

## 前置条件与复现步骤

使用课程账号 prestashop_checkout_6_7_user@example.com，初始地址簿、购物车为空，账号此前未购买本用例商品。使用提交 `cfacdb1` 的课程种子数据。环境与重置方法见[运行说明](README.md#运行方法)。课程测试密码见[基线 login 函数](../baseline/helpers.ts)。Home 地址填写 Alias 为 Home，First name 为 Store，Last name 为 User，Address 为 1 Commerce Road，Postal code 为 200000，City 为 Shanghai，Country 为 China，Phone 为 13800000020。

仅在独立回环课堂实例中执行两次模拟结账。

1. 登录并创建 Home 地址。在 My account → Order history and details 等待历史加载，记录初始条目数。回到 Men，加入一件 Hummingbird order-complete t-shirt。
2. 从加购弹窗进入购物车，再进入结账。依次确认个人信息、Home、Delivery、Bank wire，勾选 Terms and conditions 后点击 Place order，记下确认页 Order reference。
3. 点击 Continue shopping，确认 Cart 为 0。再次打开订单历史，等待列表加载并记录条目数。重新加入同一商品一件，完成一次新的课堂模拟结账并记下确认页单号。
4. 再次返回订单历史，等列表加载后记录条目数及显示的单号。比较同一轮内两次确认页的单号，并核对第二次结账后是否新增历史条目。

## 预期与实测

**预期：** REQ-5.6 描述结账创建新订单并分配编号。由此推断两次独立结账应分别留下订单记录，历史从 `0 → 1 → 2`；确认页应分别显示各自编号。

**实测：** 两轮 macOS 复验的订单历史均为 `0 → 1 → 1`。第二次未新增记录，同时确认页显示了与第一次相同的编号。

**Windows 团队原记录。** 在 `cfacdb1` 上用 Playwright 1.58.2 和 Chromium 独立跑两轮。第一轮两次确认页均为 `PS-MUWMNE83736`，第二轮两次均为 `PS-MUWMND1P230`。原脚本只核对确认页编号；订单历史由下方 macOS 复验单独记录。

**macOS 补证。** 2026-12-03 在 `81f6929` 上，经 `sh start.sh` 启动独立回环实例并使用原始课堂种子和新内存数据库，跑两轮。每轮均确认首次结账后购物车为空，再重新加入商品并完成第二次模拟结账。

| 观察项 | macOS 第 1 轮 | macOS 第 2 轮 |
| --- | --- | --- |
| 同一轮的两次确认页编号 | 相同 | 相同 |
| 结账前 → 第一次后 → 第二次后的历史条目数 | `0 → 1 → 1` | `0 → 1 → 1` |
| 第二次后订单历史 | 未新增条目，仍显示首次结账后的记录 | 同左 |

独立参考实现未核验。

## 实测证据

- [原团队确认页编号断言](team-09.spec.ts#L52)
- [两轮原始复验及截图补跑日志](evidence/ps09-05.jsonl)
- [查看实测截图](evidence/ps09-05.jpg)
