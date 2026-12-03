# PS09-05 独立完成第二次购买却收到原订单号

**需求依据**　REQ-5.6，见[课程需求](../../requirements/requirements.yaml)。

**白盒设计**　backend/src/slices/store.ts 的订单创建处理器在 same 分支清空购物车并返回匹配的既有订单。

**新增覆盖**　REQ-5.6.spec.ts 检查一次购买的订单号和确认页。这里从首单成功后的空购物车发起第二笔购买，两个订单的商品、地址和金额都相同。

## 前置条件

使用课程账号 prestashop_checkout_6_7_user@example.com，初始地址簿、购物车为空，账号此前未购买本用例商品。 使用提交 `cfacdb1` 的课程种子数据。环境与重置方法见[运行说明](README.md#运行方法)。课程测试密码见[基线 login 函数](../baseline/helpers.ts)。Home 地址填写 Alias 为 Home，First name 为 Store，Last name 为 User，Address 为 1 Commerce Road，Postal code 为 200000，City 为 Shanghai，Country 为 China，Phone 为 13800000020。

## 复现步骤

1. 登录，创建下述 Home 地址。在 Men 中将一件 Hummingbird order-complete t-shirt 加入购物车。
2. 从加购弹窗进入购物车，再进入结账。依次确认个人信息、Home、Delivery、Bank wire，勾选 Terms and conditions 后点击 Place order。记下确认页 Order reference。
3. 点击 Continue shopping，确认 Cart 为 0。重新挑选同一商品一件，按上一步完成一次完整结账。
4. 比较两次确认页显示的 Order reference。

## 预期与实测

**预期**　需求把每次完成结账描述为创建新订单并分配编号。因此，两次独立购买应各有订单号。

**实际**　两轮独立运行均复现。两个确认页显示同一订单号。第一轮两次均为 `PS-MUWMNE83736`，第二轮两次均为 `PS-MUWMND1P230`。判定时只比较同一轮内的两次购买。

[查看 PS09-05 自动化断言](team-09.spec.ts#L52)
