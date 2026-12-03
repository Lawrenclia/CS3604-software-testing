# 第九组 · PrestaShop 缺陷测试

组员名单：蒋昊翔、高硕、杜育瑾。

提交 8 条在课程原始种子上复现的用例。每条均有两轮原始复验记录、一次截图补跑记录和可手动执行的复现步骤。预期以课程书面需求为依据，未单独核验参考实现。

## 用例索引（8 条）

| 用例 | 需求 | 实测结果与需求边界 |
| --- | --- | --- |
| [PS09-01 同一规格重复加购](ps09-01-repeat-add.md) | REQ-3.3 | 第二次也提示成功，购物车和商品行仍为 1 件。**范围待确认**：原场景从空车首次加购开始，需确认是否覆盖同一规格的重复加购。 |
| [PS09-02 搜索建议键盘激活](ps09-02-search-keyboard.md) | REQ-1.1、REQ-1.3 | Tab 一度聚焦建议，随后焦点消失，Enter 留在首页。鼠标点击同一建议可打开商品。 |
| [PS09-03 父分类的页头菜单](ps09-03-category-menu.md) | REQ-1.2 | 首页悬停可展开 Men，进入 CLOTHES 后页头不再展开，正文入口仍可用。**范围待确认**：父分类页是否必须继续提供页头下拉。 |
| [PS09-04 配送步骤未重新展开](ps09-04-checkout-address.md) | REQ-5.2、REQ-5.9 | 从支付重开地址再继续会返回支付，配送摘要仍显示 Delivery，但控件未重新展开。**范围待确认**：已完成的配送步骤是否必须重新展开。此条检查下一步骤，PS09-07 检查保存地址后的发票选项。 |
| [PS09-05 第二次结账未新增订单记录](ps09-05-second-order.md) | REQ-5.6 | 两轮历史记录数均为 **0 → 1 → 1**，第二次未新增条目；同轮两次确认页编号相同。 |
| [PS09-06 清空数量后重新键入](ps09-c05-quantity-clear-reentry.md) | REQ-4.4 | 清空 `1` 后键入 `3` 并失焦，实际保存为 `13`，返回购物车后仍为 `13`。 |
| [PS09-07 编辑配送地址后的发票选择](ps09-req-5.4-invoice-address-reset.md) | REQ-5.4、REQ-5.7、REQ-5.9 | 只修改 Home 的配送街道，独立发票选择从 Office 改为 Home。 |
| [PS09-08 从购物车行返回详情重置规格](ps09-req-3.9-cart-link-selected-variant.md) | REQ-3.9 | 购物车 L/Black 商品行的详情打开为 M/White，购物车行仍为 L/Black。**范围待确认**：同流程保持规格是否涵盖此商品链接。 |

## 实测证据与运行覆盖

- [实测证据索引](evidence/README.md)：8 份断言日志，9 张截图。
- **随 PR 提交的 Playwright 批测仅覆盖 PS09-01～05。** 团队在 Windows 使用 Node.js 24.14.0、Playwright 1.58.2 和 Chromium 运行两轮，测试对象为 `cfacdb1`。原脚本只核对 PS09-05 的确认页编号。
- **8 条均可手动复现。** 2026-12-03 在 macOS 上用 Node.js 24.14.0、Playwright 1.57.0 和 Chromium，以 `81f6929` 上的课程原始种子与内存数据库复验。PS09-02 的鼠标和搜索对照、PS09-05 的订单历史，以及 PS09-06～08 的日志来自这次独立验证，未并入随 PR 提交的批测。

## 运行方法

### 原团队批测

需要 Node.js 22.12+ 和 npm。实测使用 Windows、Node.js 24.14.0 和 Playwright 1.58.2。在仓库根目录打开 PowerShell，在干净检出中首次准备依赖并构建应用：

```powershell
Set-Location applications/prestashop
npm.cmd ci --include=dev --include=optional
npm.cmd run build
npm.cmd install --no-save --package-lock=false @playwright/test@1.58.2
npx.cmd playwright install chromium
```

继续在 PrestaShop 目录运行。测试配置会在本机端口 39110 启动应用，进程结束后内存数据库随之释放。第二次执行相同命令即可从初始状态复验。

```powershell
npx.cmd playwright test --config test/team-09/playwright.config.ts --reporter=list
```

单独复现一条时，在命令末尾加 `--grep PS09-01` 等编号。若使用本机已有的 Chromium，可将环境变量 `CHROMIUM_EXECUTABLE` 指向其可执行文件。Windows 原记录报告 `5 failed`，应逐项核对失败的是文档列出的业务断言。只列出用例时追加 `--list`。涉及结账完成时只用该配置启动的本地课堂实例和课程种子。

### 手工复现（独立课堂实例）

在 `applications/prestashop` 完成构建后启动店面。macOS / Linux 可用：

```sh
DATABASE_URL=:memory: sh start.sh --skip-build --host 127.0.0.1 --port 39111
```

Windows PowerShell 可用：

```powershell
$env:DATABASE_URL = ':memory:'
$env:HOST = '127.0.0.1'
$env:PORT = '39111'
node backend/dist/server.js
```

浏览器打开 `http://127.0.0.1:39111/`，按各用例文档的前置条件和步骤执行。独立下一轮时用 Ctrl+C 结束进程、重新启动，并打开新的浏览器会话。PS09-06 至 PS09-08 只需要操作店面 UI，结果以各自文档的预期与实测表为准。
