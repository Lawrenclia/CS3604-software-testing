# 第九组 · PrestaShop 缺陷测试

组长为 Lawrenclia（课程分组表）。其余成员名单待补充。

在提交 `cfacdb1` 上用 Chromium 运行两轮。每轮从新的内存数据库开始，每条用例使用独立浏览器上下文。五条用例在两轮中均到达最终断言，观察到相同的预期与实际差异。预期依据来自仓库需求，本次未运行单独的参考系统。

| 用例 | 实际问题 | 对应需求 |
| --- | --- | --- |
| [PS09-01](ps09-01-repeat-add.md) | 同一规格再次加购，数量仍为 1 | REQ-3.3 |
| [PS09-02](ps09-02-search-keyboard.md) | 搜索建议获得键盘焦点后消失 | REQ-1.1、REQ-1.3 |
| [PS09-03](ps09-03-category-menu.md) | 进入 CLOTHES 后，页头无法再展开子分类 | REQ-1.2 |
| [PS09-04](ps09-04-checkout-address.md) | 从支付返回地址后，继续会跳过配送步骤 | REQ-5.2、REQ-5.9 |
| [PS09-05](ps09-05-second-order.md) | 独立完成第二次购买却收到原订单号 | REQ-5.6 |

## 运行方法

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

单独复现一条时，在命令末尾加 `--grep PS09-01` 等编号。若使用本机已有的 Chromium，可将环境变量 `CHROMIUM_EXECUTABLE` 指向其可执行文件。当前实现的预期测试报告为 `5 failed`，应逐项核对失败的是用例文档列出的业务断言。
