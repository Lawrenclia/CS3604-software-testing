# 实测证据

2026-12-03 在 macOS 上使用课程原始种子、官方启动脚本和内存数据库进行测试。每份 JSONL 的前两条是原始复验；空行后的第三条来自另一次截图补跑，轮次重新从 1 计数。

截图只展示当时的界面。按键顺序、前后状态和对照结果请结合各用例及日志判断。`ASSERTION_DIFFERENCE` 表示目标实现的实测值与用例断言不同，不表示参考实现已核验。

| 用例 | 断言日志 | 实测截图 |
| --- | --- | --- |
| [PS09-01](../ps09-01-repeat-add.md) | [JSONL](ps09-01.jsonl) | [查看实测截图](ps09-01.jpg) |
| [PS09-02](../ps09-02-search-keyboard.md) | [JSONL](ps09-02.jsonl) | [查看实测截图](ps09-02-keyboard.jpg) |
| [PS09-03](../ps09-03-category-menu.md) | [JSONL](ps09-03.jsonl) | [查看实测截图](ps09-03.jpg) |
| [PS09-04](../ps09-04-checkout-address.md) | [JSONL](ps09-04.jsonl) | [查看实测截图](ps09-04.jpg) |
| [PS09-05](../ps09-05-second-order.md) | [JSONL](ps09-05.jsonl) | [查看实测截图](ps09-05.jpg) |
| [PS09-06](../ps09-c05-quantity-clear-reentry.md) | [JSONL](ps09-06.jsonl) | [查看实测截图](ps09-06.jpg) |
| [PS09-07](../ps09-req-5.4-invoice-address-reset.md) | [JSONL](ps09-07.jsonl) | [查看实测截图](ps09-07.jpg) |
| [PS09-08](../ps09-req-3.9-cart-link-selected-variant.md) | [JSONL](ps09-08.jsonl) | [购物车 L / Black](ps09-08-cart.jpg)；[详情页 M / White](ps09-08-reopened.jpg) |
